import type { LessonDeepContent } from "./types.js";
import { APTITUDE_CAREER_LESSONS } from "./aptitudeCareerLessons.js";
import { TECH_ENGINEERING_LESSONS } from "./techEngineeringLessons.js";
import { BUSINESS_PRODUCT_AI_LESSONS } from "./businessProductAiLessons.js";
import { EXTRA_MODULES_DEEP_V3 } from "./extraModulesDeepV3.js";
import { COURSE_EXTRA_MODULES_V3 } from "./extraModulesV3.js";
import { LESSON_EXTRA_QUESTIONS } from "./lessonQuestionUpgrades.js";

export type { LessonDeepContent };
export { COURSE_EXTRA_MODULES_V3, LESSON_EXTRA_QUESTIONS };

export const LESSON_DEEP_CONTENT: Record<string, LessonDeepContent> = {
  ...APTITUDE_CAREER_LESSONS,
  ...TECH_ENGINEERING_LESSONS,
  ...BUSINESS_PRODUCT_AI_LESSONS,
  ...EXTRA_MODULES_DEEP_V3,
};
