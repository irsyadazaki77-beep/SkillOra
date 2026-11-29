import type { LessonDeepContent } from "./types.js";
import { APTITUDE_CAREER_LESSONS } from "./aptitudeCareerLessons.js";
import { TECH_ENGINEERING_LESSONS } from "./techEngineeringLessons.js";
import { BUSINESS_PRODUCT_AI_LESSONS } from "./businessProductAiLessons.js";

export type { LessonDeepContent };

export const LESSON_DEEP_CONTENT: Record<string, LessonDeepContent> = {
  ...APTITUDE_CAREER_LESSONS,
  ...TECH_ENGINEERING_LESSONS,
  ...BUSINESS_PRODUCT_AI_LESSONS,
};
