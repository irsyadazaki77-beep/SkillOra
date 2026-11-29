import { describe, it, expect } from "vitest";
import { defaultCourses } from "../data/coursesData.js";
import { NEW_INDUSTRY_COURSES, COURSE_ENRICHMENTS } from "../data/trainingExpansionData.js";
import {
  CURRICULUM_2026_MARKER,
  CURRICULUM_2026_V2_MARKER,
  buildEnriched2026Markdown,
} from "../data/curriculum2026Upgrade.js";
import { LESSON_DEEP_CONTENT } from "../data/lessons/index.js";

describe("Full Curriculum Deep Material Coverage (16 Courses / 47 Lessons)", () => {
  const allCourses: any[] = [...defaultCourses, ...NEW_INDUSTRY_COURSES];

  it("has unique lesson IDs across all 16 courses with no duplicate overwrites", () => {
    const seen = new Set<string>();
    let totalLessons = 0;

    for (const c of allCourses) {
      const extra = COURSE_ENRICHMENTS[c.id]?.extraLessons || [];
      const combined = [...c.lessons, ...extra];
      for (const l of combined) {
        expect(seen.has(l.id), `Duplicate lessonId found: ${l.id} in ${c.id}`).toBe(false);
        seen.add(l.id);
        totalLessons++;
      }
    }

    expect(allCourses).toHaveLength(16);
    expect(totalLessons).toBe(47);
  });

  it("provides dedicated lesson-specific deep content for every single lesson without repetitive course boilerplate", () => {
    for (const c of allCourses) {
      const extra = COURSE_ENRICHMENTS[c.id]?.extraLessons || [];
      const combined = [...c.lessons, ...extra];
      const caseStudiesInCourse = new Set<string>();

      combined.forEach((l: any, idx: number) => {
        const deep = LESSON_DEEP_CONTENT[l.id];
        expect(deep, `Missing LESSON_DEEP_CONTENT for [${l.id}] ${l.title}`).toBeDefined();
        expect(deep.deepCoreMarkdown.length).toBeGreaterThan(400);
        expect(deep.cheatSheet2026.length).toBeGreaterThanOrEqual(3);
        expect(deep.commonTraps2026.length).toBeGreaterThanOrEqual(2);
        expect(deep.workTemplate2026.length).toBeGreaterThan(80);
        expect(deep.stepByStepGuide2026.length).toBeGreaterThanOrEqual(3);

        // Ensure lessons inside the same course each have their own distinct case study
        expect(
          caseStudiesInCourse.has(deep.caseStudy2026),
          `Duplicate caseStudy2026 inside course ${c.id} on lesson ${l.id}`
        ).toBe(false);
        caseStudiesInCourse.add(deep.caseStudy2026);

        const baseMd =
          typeof l.contentMarkdown === "string" && l.contentMarkdown.trim()
            ? l.contentMarkdown
            : Array.isArray(l.contentBlocks)
              ? l.contentBlocks.map((b: any) => b.content).join("\n\n")
              : l.notes || "";

        const enriched = buildEnriched2026Markdown(c.id, l.title, baseMd, idx, l.id);
        expect(enriched.length).toBeGreaterThan(2200);
        expect(enriched).toContain(CURRICULUM_2026_MARKER);
        expect(enriched).toContain(CURRICULUM_2026_V2_MARKER);
        expect(enriched).toContain("### Cheat Sheet, Rumus Cepat & Jebakan Soal Umum");
        expect(enriched).toContain("### Template Kerja Siap Pakai & Panduan Praktik");
        expect(enriched).toContain("```");
      });
    }
  });
});
