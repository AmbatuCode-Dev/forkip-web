import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  BeritaNewsSection,
  beritaPageHref,
  beritaPageStaticParams,
  getBeritaPosts,
  parseBeritaPage,
} from "@/features/berita";
import { renderWithProviders, screen } from "@/testing/test-utils";
import type { NewsPostContent } from "@/types";

afterEach(cleanup);

let posts: readonly NewsPostContent[] = [];

beforeAll(async () => {
  posts = await getBeritaPosts();
});

/** The pagination bar states "Halaman X dari Y" (visible + sr-only copy). */
function expectCurrentPage(page: number, totalPages: number) {
  expect(
    screen.getAllByText(new RegExp(`Halaman ${page} dari ${totalPages}`)),
  ).toHaveLength(2);
}

describe("BeritaNewsSection", () => {
  it("renders page 1 posts", () => {
    renderWithProviders(<BeritaNewsSection page={1} posts={posts} />);

    expect(
      screen.getByRole("heading", { name: "Explore KIPK 2026" }),
    ).toBeInTheDocument();
    expectCurrentPage(1, 2);
  });

  it("renders page 2 posts", () => {
    renderWithProviders(<BeritaNewsSection page={2} posts={posts} />);

    expect(
      screen.getByRole("heading", { name: "Verifikasi KIPK SNBP" }),
    ).toBeInTheDocument();
    expectCurrentPage(2, 2);
  });
});

describe("berita static pagination", () => {
  it("links page 1 to /berita and later pages to /berita/halaman/N", () => {
    expect(beritaPageHref(1)).toBe("/berita");
    expect(beritaPageHref(2)).toBe("/berita/halaman/2");
  });

  it("generates static params for every page after the first", () => {
    expect(beritaPageStaticParams(posts)).toEqual([{ halaman: "2" }]);
  });

  it("parses only canonical page numbers from 2 to the last page", () => {
    expect(parseBeritaPage("2", posts)).toBe(2);
    for (const raw of ["1", "0", "02", "3", "99", "abc", "-1", "2.5"]) {
      expect(parseBeritaPage(raw, posts)).toBeNull();
    }
  });
});
