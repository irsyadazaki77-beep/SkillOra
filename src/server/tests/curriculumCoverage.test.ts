import { describe, it, expect } from "vitest";
import { defaultCourses } from "../data/coursesData.js";
import {
  NEW_INDUSTRY_COURSES,
  COURSE_ENRICHMENTS,
  buildEnrichedLessonAssets,
} from "../data/trainingExpansionData.js";
import {
  CURRICULUM_2026_MARKER,
  CURRICULUM_2026_V2_MARKER,
  CURRICULUM_2026_V3_MARKER,
  buildEnriched2026Markdown,
} from "../data/curriculum2026Upgrade.js";
import {
  LESSON_DEEP_CONTENT,
  COURSE_EXTRA_MODULES_V3,
  LESSON_EXTRA_QUESTIONS,
} from "../data/lessons/index.js";

describe("Full Curriculum Deep Material Coverage (16 Courses / 66 Lessons)", () => {
  const allCourses: any[] = [...defaultCourses, ...NEW_INDUSTRY_COURSES];

  it("has unique lesson IDs across all 16 courses with 3-5 modules per course and 66 total lessons", () => {
    const seen = new Set<string>();
    let totalLessons = 0;

    for (const c of allCourses) {
      const extra = COURSE_ENRICHMENTS[c.id]?.extraLessons || [];
      const extraV3 = COURSE_EXTRA_MODULES_V3[c.id] || [];
      const combined = [...c.lessons, ...extra, ...extraV3];

      expect(combined.length, `Course ${c.id} should have 3-5 modules`).toBeGreaterThanOrEqual(3);
      expect(combined.length, `Course ${c.id} should have 3-5 modules`).toBeLessThanOrEqual(5);

      for (const l of combined) {
        expect(seen.has(l.id), `Duplicate lessonId found: ${l.id} in ${c.id}`).toBe(false);
        seen.add(l.id);
        totalLessons++;
      }
    }

    expect(allCourses).toHaveLength(16);
    expect(totalLessons).toBe(66);
  });

  it("provides dedicated deep content, >=3 HOTS questions, >=2 inline checks, and >=3 flashcards for every lesson", () => {
    for (const c of allCourses) {
      const extra = COURSE_ENRICHMENTS[c.id]?.extraLessons || [];
      const extraV3 = COURSE_EXTRA_MODULES_V3[c.id] || [];
      const combined = [...c.lessons, ...extra, ...extraV3];
      const caseStudiesInCourse = new Set<string>();
      const skills: string[] = Array.isArray(c.skills) ? c.skills : [];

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

        const baseQuestions: any[] = Array.isArray(l.questions) ? l.questions : [];
        const extraQuestions: any[] = Array.isArray(LESSON_EXTRA_QUESTIONS[l.id])
          ? LESSON_EXTRA_QUESTIONS[l.id]
          : [];
        const seenQuestionIds = new Set(baseQuestions.map((q: any) => q.id));
        const mergedQuestions = [
          ...baseQuestions,
          ...extraQuestions.filter((q: any) => {
            if (!q?.id || seenQuestionIds.has(q.id)) return false;
            seenQuestionIds.add(q.id);
            return true;
          }),
        ];

        expect(
          mergedQuestions.length,
          `Lesson [${l.id}] ${l.title} must have >=3 HOTS questions`
        ).toBeGreaterThanOrEqual(3);

        for (const q of mergedQuestions) {
          expect(q.options?.length).toBeGreaterThanOrEqual(4);
          expect(q.explanation?.length).toBeGreaterThan(20);
        }

        const { inlineChecks, flashcards } = buildEnrichedLessonAssets(
          c.id,
          skills,
          { ...l, questions: mergedQuestions },
          idx
        );
        expect(
          inlineChecks.length,
          `Lesson [${l.id}] must have >=2 inline checks`
        ).toBeGreaterThanOrEqual(2);
        expect(
          flashcards.length,
          `Lesson [${l.id}] must have >=3 flashcards`
        ).toBeGreaterThanOrEqual(3);

        const baseMd =
          typeof l.contentMarkdown === "string" && l.contentMarkdown.trim()
            ? l.contentMarkdown
            : Array.isArray(l.contentBlocks)
              ? l.contentBlocks.map((b: any) => b.content).join("\n\n")
              : l.notes || "";

        const enriched = buildEnriched2026Markdown(c.id, l.title, baseMd, idx, l.id);
        expect(enriched.length).toBeGreaterThan(2200);
        expect(enriched).toContain(CURRICULUM_2026_MARKER);
        expect(enriched).toContain(CURRICULUM_2026_V3_MARKER);
        expect(CURRICULUM_2026_V2_MARKER).toBe("<!-- skillora-curriculum-v2 -->");
        expect(enriched).toContain("### Cheat Sheet, Rumus Cepat & Jebakan Soal Umum");
        expect(enriched).toContain("### Template Kerja Siap Pakai & Panduan Praktik");
        expect(enriched).toContain("```");
      });
    }
  });
});
