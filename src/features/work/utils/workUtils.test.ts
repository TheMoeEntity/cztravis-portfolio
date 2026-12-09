import { describe, expect, it } from "vitest";

import type { ProjectCard } from "@/features/work/types";
import {
  disciplineFilters,
  filterByDiscipline,
  parseDiscipline,
  projectToGridItem,
  selectedWorkItems,
  sideProjectItems,
  workTabs,
} from "@/features/work/utils/workUtils";

function project(overrides: Partial<ProjectCard> = {}): ProjectCard {
  return {
    _id: "p1",
    title: "Night market",
    slug: "night-market",
    discipline: "poster",
    year: 2026,
    cover: null,
    ...overrides,
  } as ProjectCard;
}

describe("projectToGridItem", () => {
  it("links the project and captions it with the singular discipline", () => {
    expect(projectToGridItem(project())).toMatchObject({
      key: "p1",
      href: "/work/projects/night-market",
      placeholderLabel: "Poster",
      caption: ["Night market", "Poster", "2026"],
    });
  });
});

describe("selectedWorkItems", () => {
  it("prefers Travis's picks and skips picks of deleted projects", () => {
    const items = selectedWorkItems([project({ _id: "pick" }), null], [project({ _id: "new" })]);
    expect(items.map((i) => i.key)).toEqual(["pick"]);
  });

  it("falls back to the latest projects, then to Figma's five placeholders", () => {
    expect(selectedWorkItems(null, [project({ _id: "new" })]).map((i) => i.key)).toEqual(["new"]);
    const placeholders = selectedWorkItems(null, []);
    expect(placeholders).toHaveLength(5);
    expect(placeholders[0]?.caption).toEqual(["[Project title]", "Motion", "[Year]"]);
  });
});

describe("parseDiscipline", () => {
  it("accepts a known discipline", () => {
    expect(parseDiscipline("motion")).toBe("motion");
  });

  it.each([[undefined], ["Motion"], ["video"], [["motion", "poster"]]])(
    "treats %j as no filter",
    (value) => {
      expect(parseDiscipline(value)).toBeNull();
    },
  );
});

describe("filterByDiscipline", () => {
  const items = sideProjectItems([
    project({ _id: "a", discipline: "poster" }),
    project({ _id: "b", discipline: "motion" }),
  ]);

  it("keeps only the chosen discipline", () => {
    expect(filterByDiscipline(items, "motion").map((i) => i.key)).toEqual(["b"]);
  });

  it("keeps everything without a filter", () => {
    expect(filterByDiscipline(items, null)).toHaveLength(2);
  });

  it("filters the placeholders too, so an empty site still answers the filter", () => {
    expect(filterByDiscipline(sideProjectItems([]), "identity")).toHaveLength(1);
  });
});

describe("disciplineFilters", () => {
  it("marks exactly the active option and builds shareable links", () => {
    const filters = disciplineFilters("motion");
    expect(filters.filter((f) => f.isActive).map((f) => f.label)).toEqual(["Motion"]);
    expect(filters[0]).toEqual({ label: "All", href: "/work/projects", isActive: false });
    expect(filters[2]?.href).toBe("/work/projects?type=motion");
  });
});

describe("workTabs", () => {
  it("counts both kinds under All and marks the active tab", () => {
    const tabs = workTabs({ active: "brandWork", brandCount: 3, projectCount: 4 });
    expect(tabs.map((t) => [t.label, t.count, t.isActive])).toEqual([
      ["All", 7, false],
      ["Brand work", 3, true],
      ["Side projects", 4, false],
    ]);
  });
});
