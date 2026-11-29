export interface LessonDeepContent {
  /** Deep conceptual explanation, formulas, examples, and tables tailored strictly to this lesson */
  deepCoreMarkdown: string;
  /** Indonesian industry / selection case study specific to this exact lesson topic */
  caseStudy2026: string;
  /** High-impact tactical cheat sheet bullets specific to this lesson */
  cheatSheet2026: string[];
  /** Common exam or production traps specific to this lesson */
  commonTraps2026: string[];
  /** Title of the ready-to-use template or worked reference */
  templateTitle2026: string;
  /** Code fence language (markdown, ts, sql, python, dockerfile, yaml, etc.) */
  templateLanguage: string;
  /** Ready-to-use practical template, formula sheet, or production code snippet */
  workTemplate2026: string;
  /** 3 concrete step-by-step practice actions for this lesson */
  stepByStepGuide2026: string[];
}
