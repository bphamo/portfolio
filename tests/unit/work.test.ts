import { describe, expect, it } from "vitest";
import { config } from "@/config";
import { caseStudies, dateSpan, getCaseStudy, getNextCaseStudy, placeOf, projectsUsing, roles } from "@/lib/work";

describe("content", () => {
  it("gives every project page a unique, URL-safe slug", () => {
    const slugs = caseStudies.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("backs every capability with a project page that exists", () => {
    for (const { evidence } of config.capabilities) {
      expect(evidence.length).toBeGreaterThan(0);
      for (const slug of evidence) expect(getCaseStudy(slug), slug).toBeDefined();
    }
  });

  it("only shows projects with a result in the intro", () => {
    for (const slug of config.hero.proof) expect(getCaseStudy(slug)?.project.metrics, slug).toBeDefined();
  });

  it("only lists tech that a project used, or that is marked as also in use", () => {
    for (const tech of [...config.coreStack, ...config.stackGroups.flatMap(({ items }) => items)]) {
      const alsoUsed = config.alsoUse.includes(tech);
      expect(projectsUsing(tech).length > 0, tech).toBe(!alsoUsed);
    }
  });

  it("only shows metrics whose figure appears in that project's bullets", () => {
    for (const project of roles.flatMap((role) => role.projects ?? [])) {
      const stated = project.bullets.join(" ").toLowerCase().match(/\d[\d,]*(\.\d+)?|[a-z]+/g);
      for (const { value } of project.metrics ?? []) {
        // A figure is a number, or a word such as "Millions".
        const figure = value.match(/\d[\d,]*(\.\d+)?/)?.[0] ?? value.toLowerCase();
        expect(stated, `${project.title}: ${value}`).toContain(figure);
      }
    }
  });
});

describe("roles", () => {
  it("puts side projects after employment", () => {
    const personal = roles.map((role) => Boolean(role.isPersonalProject));
    expect(personal).toEqual([...personal].sort());
    expect(roles).toHaveLength(config.projects.length);
  });
});

describe("placeOf", () => {
  const role = { ...roles[0], company: "Long Company Name", shortName: "Short" };

  it("names the client before the employer", () => {
    expect(placeOf({ ...role, clients: "a client" })).toBe("For a client, through Short");
  });

  it("names the employer when there was no client", () => {
    expect(placeOf({ ...role, clients: undefined })).toBe("Long Company Name");
  });
});

describe("getNextCaseStudy", () => {
  it("wraps from the last project to the first", () => {
    expect(getNextCaseStudy(caseStudies[0].slug)).toBe(caseStudies[1]);
    expect(getNextCaseStudy(caseStudies.at(-1)!.slug)).toBe(caseStudies[0]);
  });
});

describe("dateSpan", () => {
  it.each([
    ["Mar 2024", "Present", "Mar 2024 – now"],
    ["Jan 2023", "Mar 2024", "Jan 2023 – Mar 2024"],
    ["Sep 2022", "Dec 2022", "Sep–Dec 2022"],
    ["2019", "2026", "2019–2026"],
    ["2024", "Present", "2024–now"],
    ["May 2022", "May 2022", "May 2022"],
  ])("formats %s to %s as %s", (startDate, endDate, expected) => {
    expect(dateSpan({ startDate, endDate })).toBe(expected);
  });
});
