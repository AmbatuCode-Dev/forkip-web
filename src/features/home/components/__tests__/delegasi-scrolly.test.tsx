import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  type RenderResult,
  renderWithProviders,
} from "@/testing/test-utils";
import type { FacultyRecord } from "@/types";
import { DelegasiScrolly } from "../delegasi-scrolly";

const faculties: readonly FacultyRecord[] = [
  { code: "FIP", name: "Fakultas Ilmu Pendidikan", color: "#84BC24", order: 1 },
  {
    code: "FBS",
    name: "Fakultas Bahasa dan Seni",
    color: "#00A898",
    order: 2,
  },
  {
    code: "FMIPA",
    name: "Fakultas Matematika dan Ilmu Pengetahuan Alam",
    color: "#7A1A7A",
    order: 3,
  },
  {
    code: "FISH",
    name: "Fakultas Ilmu Sosial dan Hukum",
    color: "#D40D12",
    order: 4,
  },
  { code: "FT", name: "Fakultas Teknik", color: "#005088", order: 5 },
  { code: "FPsi", name: "Fakultas Psikologi", color: "#00A4E4", order: 6 },
  {
    code: "FEB",
    name: "Fakultas Ekonomi dan Bisnis",
    color: "#B25A14",
    order: 7,
  },
  {
    code: "FIKK",
    name: "Fakultas Ilmu Keolahragaan dan Kesehatan",
    color: "#0F766E",
    order: 8,
    outline: true,
  },
];

type ScrollTriggerVars = {
  start: string;
  end: () => string;
  pin: Element;
  onRefresh: (self: { start: number; end: number }) => void;
  onUpdate: (self: { progress: number }) => void;
};

const engine = vi.hoisted(() => ({
  motion: true,
  contexts: [] as Array<{ revert: ReturnType<typeof vi.fn> }>,
  timelines: [] as Array<{
    vars: Record<string, unknown>;
    to: ReturnType<typeof vi.fn>;
  }>,
  medias: [] as Array<{
    add: ReturnType<typeof vi.fn>;
    revert: ReturnType<typeof vi.fn>;
  }>,
  cleanups: [] as Array<() => void>,
}));

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    matchMedia: vi.fn(() => {
      const media = {
        add: vi.fn((_query: string, callback: () => () => void) => {
          if (engine.motion) {
            const cleanup = callback();
            if (typeof cleanup === "function") {
              engine.cleanups.push(cleanup);
            }
          }
        }),
        revert: vi.fn(() => {
          for (const cleanup of engine.cleanups) {
            cleanup();
          }
          engine.cleanups.length = 0;
        }),
      };
      engine.medias.push(media);
      return media;
    }),
    context: vi.fn((callback: () => void) => {
      const context = { revert: vi.fn() };
      engine.contexts.push(context);
      callback();
      return context;
    }),
    set: vi.fn(),
    timeline: vi.fn((vars: Record<string, unknown>) => {
      const timeline = { to: vi.fn() };
      timeline.to.mockReturnValue(timeline);
      engine.timelines.push({ vars, to: timeline.to });
      return timeline;
    }),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { update: vi.fn() },
}));

function triggerVars(): ScrollTriggerVars {
  const trigger = engine.timelines[0].vars.scrollTrigger as
    | ScrollTriggerVars
    | undefined;
  if (!trigger) {
    throw new Error("expected a ScrollTrigger in the timeline config");
  }
  return trigger;
}

function stubSvgGeometry() {
  Object.defineProperty(SVGElement.prototype, "getBBox", {
    configurable: true,
    value: () => ({ x: 100, y: 100, width: 50, height: 50 }),
  });
  Object.defineProperty(SVGElement.prototype, "getTotalLength", {
    configurable: true,
    value: () => 100,
  });
}

beforeEach(() => {
  engine.motion = true;
  engine.contexts.length = 0;
  engine.timelines.length = 0;
  engine.medias.length = 0;
  engine.cleanups.length = 0;
  vi.clearAllMocks();
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({ matches: engine.motion, media: query })),
  );
  stubSvgGeometry();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("DelegasiScrolly", () => {
  it("keeps the static complete logo when reduced motion is preferred", () => {
    engine.motion = false;

    const view: RenderResult = renderWithProviders(
      <DelegasiScrolly faculties={faculties} />,
    );
    const root = view.getByTestId("delegasi-scrolly");

    expect(view.getByTestId("delegasi-logo")).toHaveAttribute(
      "data-state",
      "complete",
    );
    expect(root).not.toHaveAttribute("data-scroll-end");
    expect(engine.contexts).toHaveLength(0);
    expect(engine.timelines).toHaveLength(0);
    expect(root.querySelectorAll('[data-active="true"]')).toHaveLength(0);
    expect(
      view.getAllByText("Fakultas Ilmu Pendidikan").length,
    ).toBeGreaterThan(0);

    view.unmount();
    expect(engine.medias[0].revert).toHaveBeenCalled();
  });

  it("pops the pin, publishes its measurements and starts in building state", () => {
    const view = renderWithProviders(<DelegasiScrolly faculties={faculties} />);
    const root = view.getByTestId("delegasi-scrolly");

    expect(gsap.registerPlugin).toHaveBeenCalledWith(ScrollTrigger);
    expect(view.getByTestId("delegasi-logo")).toHaveAttribute(
      "data-state",
      "building",
    );
    expect(engine.contexts).toHaveLength(1);
    expect(engine.timelines).toHaveLength(1);

    const trigger = triggerVars();
    expect(trigger.end()).toBe(`+=${window.innerHeight * 3.5}`);
    // Pinned 72px below the viewport top: the sticky header reserves the
    // first 72px, so the stage starts underneath it instead of under it.
    expect(trigger.start).toBe("top 72px");
    expect(trigger.pin).toBe(root.firstElementChild);

    act(() => trigger.onRefresh({ start: 120, end: 1560 }));
    expect(root).toHaveAttribute("data-scroll-start", "120");
    expect(root).toHaveAttribute("data-scroll-end", "1560");
  });

  it("tracks a mid-reveal faculty and the completed state", () => {
    const view = renderWithProviders(<DelegasiScrolly faculties={faculties} />);
    const root = view.getByTestId("delegasi-scrolly");
    const logo = view.getByTestId("delegasi-logo");
    const trigger = triggerVars();

    act(() => trigger.onUpdate({ progress: 0.6 }));
    expect(logo).toHaveAttribute("data-state", "building");
    expect(root.querySelector('[data-faculty-code="FMIPA"]')).toHaveAttribute(
      "data-active",
      "true",
    );

    act(() => trigger.onUpdate({ progress: 1 }));
    expect(logo).toHaveAttribute("data-state", "complete");
    expect(root.querySelector('[data-faculty-code="FBS"]')).toHaveAttribute(
      "data-active",
      "true",
    );
  });

  it("restores the complete state and reverts GSAP when motion is switched off", () => {
    const view = renderWithProviders(<DelegasiScrolly faculties={faculties} />);
    const root = view.getByTestId("delegasi-scrolly");
    const logo = view.getByTestId("delegasi-logo");

    expect(logo).toHaveAttribute("data-state", "building");

    // gsap.matchMedia calls the callback's cleanup on a runtime preference
    // change; simulate that path directly for a deterministic assertion.
    act(() => {
      const [cleanup] = engine.cleanups;
      engine.cleanups.length = 0;
      cleanup();
    });

    expect(engine.contexts[0].revert).toHaveBeenCalled();
    expect(root.querySelector("[data-logo-trace]")).toBeNull();
    expect(logo).toHaveAttribute("data-state", "complete");
    expect(root).not.toHaveAttribute("data-scroll-end");
    expect(root.querySelectorAll('[data-active="true"]')).toHaveLength(0);

    view.unmount();
    expect(engine.medias[0].revert).toHaveBeenCalled();
  });

  it("skips the pin and unclips the stage when the content overflows the available height", () => {
    // Layout that cannot fit: the grid bottom sits far below the title
    // while the viewport offers only 300px minus the 72px header.
    const rect = (top: number, bottom: number, width = 100): DOMRect =>
      ({
        x: 0,
        y: top,
        top,
        bottom,
        left: 0,
        right: width,
        width,
        height: bottom - top,
        toJSON: () => ({}),
      }) as DOMRect;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        if (this.getAttribute?.("data-testid") === "delegasi-title") {
          return rect(0, 20);
        }
        if (this.querySelector?.("[data-scrap-anchor]")) {
          return rect(0, 1000, 800);
        }
        return rect(0, 0);
      },
    );
    const realHeight = window.innerHeight;
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 300,
    });

    const view = renderWithProviders(<DelegasiScrolly faculties={faculties} />);
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: realHeight,
    });
    vi.restoreAllMocks();

    const root = view.getByTestId("delegasi-scrolly");
    expect(view.getByTestId("delegasi-logo")).toHaveAttribute(
      "data-state",
      "complete",
    );
    expect(engine.contexts).toHaveLength(0);
    expect(engine.timelines).toHaveLength(0);
    expect(root).not.toHaveAttribute("data-scroll-end");
    // Unpinned fallback: the stage grows to its content instead of
    // keeping the fixed available height with clipped overflow.
    expect(root.firstElementChild).toHaveClass("lg:h-auto");
    expect(root.firstElementChild).toHaveClass("lg:overflow-visible");
  });

  it("stays in the static fallback without matchMedia (jsdom)", () => {
    vi.stubGlobal("matchMedia", undefined);

    const view = renderWithProviders(<DelegasiScrolly faculties={faculties} />);

    expect(engine.medias).toHaveLength(0);
    expect(view.getByTestId("delegasi-logo")).toHaveAttribute(
      "data-state",
      "complete",
    );
  });
});
