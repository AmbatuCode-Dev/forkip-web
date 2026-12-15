import { expect, type Page, test } from "@playwright/test";

/**
 * Delegasi elements that must sit fully inside the viewport while the
 * stage is pinned, below the sticky header. `core` violations cover the
 * title block and logo (valid mid-reveal, while later scraps are still
 * travelling in from off-screen); `all` also covers every desktop scrap.
 */
async function delegasiViewportViolations(page: Page) {
  return page.evaluate(() => {
    const violations: string[] = [];
    const headerBottom =
      document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const check = (label: string, el: Element | null) => {
      if (!el) {
        violations.push(`${label}: missing`);
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.top < headerBottom - 1) {
        violations.push(
          `${label}: top ${r.top} < header bottom ${headerBottom}`,
        );
      }
      if (r.bottom > vh + 1) {
        violations.push(`${label}: bottom ${r.bottom} > viewport ${vh}`);
      }
      if (r.left < -1) {
        violations.push(`${label}: left ${r.left} < 0`);
      }
      if (r.right > vw + 1) {
        violations.push(`${label}: right ${r.right} > viewport ${vw}`);
      }
    };
    check("title", document.querySelector('[data-testid="delegasi-title"]'));
    check("logo", document.querySelector('[data-testid="delegasi-logo"]'));
    const core = [...violations];
    const scraps = document.querySelectorAll("[data-scrap-anchor]");
    scraps.forEach((el) => {
      check(el.getAttribute("data-scrap-anchor") ?? "scrap", el);
    });
    return { core, all: violations, scrapCount: scraps.length };
  });
}

test.describe("Beranda", () => {
  test("loads with header, hero H1, and footer visible", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Forum",
    );
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "KIPK UNJ",
    );

    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
    await expect(
      header.getByRole("link", { name: "Pertanyaan & Pengaduan" }),
    ).toBeVisible();

    const footer = page.getByRole("contentinfo");
    await expect(footer).toBeVisible();
    await expect(
      footer.getByText("© 2026 Forum KIP-K Universitas Negeri Jakarta"),
    ).toBeVisible();
  });

  for (const viewport of [
    { name: "mobile", width: 375, height: 812 },
    { name: "desktop", width: 1280, height: 800 },
  ]) {
    test(`shows the Telegram bot button in the hero and footer (${viewport.name})`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");

      const label = "Tanya Bot KIP-K di Telegram (prototipe)";
      const hero = page
        .locator("#home-hero")
        .getByRole("link", { name: label });
      const footer = page
        .getByRole("contentinfo")
        .getByRole("link", { name: label });

      for (const bot of [hero, footer]) {
        await bot.scrollIntoViewIfNeeded();
        await expect(bot).toBeVisible();
        await expect(bot).toHaveAttribute(
          "href",
          "https://t.me/TanyaKipkUnj_bot",
        );
        await expect(bot).toHaveAttribute("target", "_blank");
        await expect(bot).toHaveAttribute("rel", "noopener noreferrer");
        // The label wraps instead of overflowing the viewport.
        const box = await bot.boundingBox();
        expect(box).not.toBeNull();
        expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(
          viewport.width,
        );
      }
    });
  }

  test("shows the footer privacy notice on every page", async ({ page }) => {
    const notice =
      "Website ini menyajikan informasi Forum KIP-Kuliah UNJ dan tidak mengumpulkan atau menyimpan data pribadi pengunjung. Beberapa halaman tertaut ke Google Form untuk pendaftaran atau pengumpulan tanggapan yang bersifat sukarela dan tunduk pada kebijakan privasi Google. Percakapan di bot mengikuti pemberitahuan privasi yang ditampilkan bot.";

    for (const route of [
      "/",
      "/pengumuman",
      "/program-unggulan",
      "/pertanyaan-pengaduan",
      "/berita",
      "/berita?halaman=2",
      "/berita/explore-kipk-2026",
      "/penyewaan",
      "/donat-dan-hibah",
      "/program-kerja",
      "/non-program-kerja",
      "/rekrutmen",
      "/pengunduran-diri",
      "/halaman-yang-tidak-ada",
    ]) {
      await page.goto(route);
      await expect(
        page.getByRole("contentinfo").getByText(notice, { exact: true }),
        route,
      ).toBeAttached();
    }
  });

  test("shows the hero photo", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("img", { name: /mahasiswa.*UNJ/ }),
    ).toBeVisible();
  });

  test("renders the Fungsi dan Tujuan section with the video", async ({
    page,
  }) => {
    await page.goto("/");

    const heading = page.getByRole("heading", { name: "Fungsi dan Tujuan" });
    await expect(heading).toBeVisible();

    const items = page.getByTestId("fungsi-section").getByRole("listitem");
    await expect(items).toHaveCount(4);

    await expect(page.getByTitle("Video Forum KIPK UNJ")).toBeVisible();
  });

  test("respects prefers-reduced-motion on the Fungsi section", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Fungsi dan Tujuan" }),
    ).toBeVisible();
    await expect(
      page.getByTestId("fungsi-section").getByRole("listitem"),
    ).toHaveCount(4);
    // With reduced motion the whole section is instantly usable.
    await expect(page.getByTitle("Video Forum KIPK UNJ")).toBeVisible();
  });

  test("builds the Delegasi logo and tracks the active faculty", async ({
    page,
  }) => {
    await page.goto("/");

    const scrolly = page.getByTestId("delegasi-scrolly");
    const logo = page.getByTestId("delegasi-logo");

    // These attributes come from ScrollTrigger's own refresh, so they only
    // exist once the pin is installed. Measuring offsetHeight before that
    // point yields the unpinned (1×vh) layout and every scroll lands wrong.
    await expect(scrolly).toHaveAttribute("data-scroll-end", /\d/);
    await expect(page.locator(".pin-spacer")).toHaveCount(1);

    const { start, end } = await scrolly.evaluate((el) => {
      const node = el as HTMLElement;
      return {
        start: Number(node.dataset.scrollStart),
        end: Number(node.dataset.scrollEnd),
      };
    });
    expect(end).toBeGreaterThan(start);

    const scrollTo = (fraction: number) =>
      page.evaluate(
        ({ start, end, part }) =>
          window.scrollTo(0, start + (end - start) * part),
        { start, end, part: fraction },
      );

    await scrollTo(0.5);
    await expect(page.getByTestId("delegasi-title")).toBeVisible();

    // Assert a real mid-reveal, not the SSR "complete" value: level 2 is
    // wiping in, level 4 is still hidden, a faculty rail is highlighted and
    // the logo reports that it is still building. The exact scroll fraction
    // moves when the timeline is tuned, so scan a short band of the pin
    // instead of depending on a single magic value.
    await expect
      .poll(async () => {
        for (const fraction of [0.5, 0.55, 0.6]) {
          await scrollTo(fraction);
          const mid = await page.evaluate(() => {
            const root = document.querySelector(
              '[data-testid="delegasi-scrolly"]',
            );
            const opacity = (group: string) => {
              const el = root?.querySelector(`[data-logo-group="${group}"]`);
              return el ? Number(getComputedStyle(el).opacity) : -1;
            };
            const highlighted =
              root?.querySelectorAll('[data-active="true"]').length ?? 0;
            const state = root
              ?.querySelector('[data-testid="delegasi-logo"]')
              ?.getAttribute("data-state");
            return (
              opacity("level-2") > 0 &&
              opacity("level-2") < 1 &&
              opacity("level-4") === 0 &&
              highlighted > 0 &&
              state === "building"
            );
          });
          if (mid) return true;
        }
        return false;
      })
      .toBe(true);

    // Mid-reveal the title block and logo already sit fully inside the
    // viewport below the sticky header (later scraps are still travelling
    // in from off-screen, so they are only checked at the pin's end).
    await expect
      .poll(async () => (await delegasiViewportViolations(page)).core)
      .toEqual([]);

    // At the end of the pin every scrap has slid in: the title block, all
    // eight faculty scraps (including the bottom FIP/FISH rows) and the
    // logo must all be inside the viewport while still pinned.
    await scrollTo(1);
    await expect
      .poll(
        async () => {
          const { all, scrapCount } = await delegasiViewportViolations(page);
          return scrapCount === 8 ? all : [`scraps:${scrapCount}`];
        },
        { timeout: 10_000 },
      )
      .toEqual([]);

    await scrollTo(1.02);
    await expect(logo).toHaveAttribute("data-state", "complete");

    await expect
      .poll(async () => {
        await scrollTo(0.45);
        const mid = await page
          .locator('[data-active="true"]')
          .first()
          .getAttribute("data-faculty-code");
        await scrollTo(1.02);
        const endCode = await page
          .locator('[data-active="true"]')
          .first()
          .getAttribute("data-faculty-code");
        return mid !== null && endCode !== null && mid !== endCode;
      })
      .toBe(true);
  });

  test("keeps the Delegasi stage inside the viewport on a short desktop viewport", async ({
    page,
  }) => {
    // 1024x600 CSS px: the narrowest lg width at a height below the
    // stage's natural (uncompacted) floor. The compact sizing must make
    // the whole composition fit below the 72px sticky header, pinned.
    await page.setViewportSize({ width: 1024, height: 600 });
    await page.goto("/");

    const scrolly = page.getByTestId("delegasi-scrolly");
    await expect(scrolly).toHaveAttribute("data-scroll-end", /\d/);
    await expect(page.locator(".pin-spacer")).toHaveCount(1);

    const { start, end } = await scrolly.evaluate((el) => {
      const node = el as HTMLElement;
      return {
        start: Number(node.dataset.scrollStart),
        end: Number(node.dataset.scrollEnd),
      };
    });
    expect(end).toBeGreaterThan(start);

    const scrollTo = (fraction: number) =>
      page.evaluate(
        ({ start, end, part }) =>
          window.scrollTo(0, start + (end - start) * part),
        { start, end, part: fraction },
      );

    await scrollTo(0.5);
    await expect(page.getByTestId("delegasi-title")).toBeVisible();
    await expect
      .poll(async () => (await delegasiViewportViolations(page)).core)
      .toEqual([]);

    await scrollTo(1);
    await expect
      .poll(
        async () => {
          const { all, scrapCount } = await delegasiViewportViolations(page);
          return scrapCount === 8 ? all : [`scraps:${scrapCount}`];
        },
        { timeout: 10_000 },
      )
      .toEqual([]);
  });

  test("renders the main sections in order", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 2, name: "Fungsi dan Tujuan" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Visi dan Misi" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Layanan Forkip UNJ" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Mengenal Divisi FORKIP UNJ",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Berita Forkip UNJ" }),
    ).toBeVisible();
  });

  test("wheel scrolling moves the page content", async ({ page }) => {
    await page.goto("/");

    // Lenis marks the root element while the smooth-scroll engine is active.
    await expect(page.locator("html")).toHaveClass(/lenis/);

    await page.mouse.move(640, 400);
    await page.mouse.wheel(0, 1500);

    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(0);
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });

    test("native scrolling still works without the smooth-scroll engine", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page.locator("html")).not.toHaveClass(/lenis/);

      await page.mouse.move(640, 400);
      await page.mouse.wheel(0, 800);

      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBeGreaterThan(0);
    });
  });

  test("resets scroll on navigation and restores it on back", async ({
    page,
  }) => {
    await page.goto("/");

    await page.mouse.move(640, 400);
    await page.mouse.wheel(0, 1800);
    // Let Lenis settle before recording the origin, otherwise the recorded
    // value lags the wheel target and cannot be compared with restoration.
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(1500);
    const before = await page.evaluate(() => window.scrollY);

    await page
      .getByRole("banner")
      .getByRole("link", { name: "Pertanyaan & Pengaduan" })
      .click();

    await expect(page).toHaveURL(/\/pertanyaan-pengaduan$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    await page.goBack();

    await expect(page).toHaveURL("/");
    await expect
      .poll(
        () =>
          page.evaluate(
            (expected) =>
              Math.abs(window.scrollY - expected) < window.innerHeight,
            before,
          ),
        { timeout: 10_000 },
      )
      .toBe(true);
  });

  test("renders the 404 page and navigates back to beranda", async ({
    page,
  }) => {
    await page.goto("/non-existent-route");

    await expect(
      page.getByRole("heading", { name: "Halaman Tidak Ditemukan" }),
    ).toBeVisible();

    const backLink = page.getByRole("link", { name: "Kembali ke Beranda" });
    await expect(backLink).toBeVisible();
    await backLink.click();

    await expect(page).toHaveURL("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "KIPK UNJ",
    );
  });
});
