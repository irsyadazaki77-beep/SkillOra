export type LeagueTier = "bronze" | "silver" | "gold" | "platinum" | "grandmaster";

export const ALLOWED_TASK_STATUSES = ["todo", "in-progress", "review", "done"] as const;
export type CollabTaskStatus = (typeof ALLOWED_TASK_STATUSES)[number];

/**
 * Returns the calendar date (YYYY-MM-DD) in Asia/Jakarta (WIB) timezone.
 */
export function getJakartaDateStr(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/**
 * Computes remaining calendar days in Asia/Jakarta until the next Monday reset (1..7).
 */
export function getDaysUntilMondayReset(now: Date = new Date()): number {
  const wibStr = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
  }).format(now);
  const map: Record<string, number> = {
    Mon: 7,
    Tue: 6,
    Wed: 5,
    Thu: 4,
    Fri: 3,
    Sat: 2,
    Sun: 1,
  };
  return map[wibStr] ?? 3;
}

/**
 * Resolves the gamification league tier consistently from weekly XP.
 */
export function computeLeagueTier(weeklyXp: number): LeagueTier {
  const xp = Number(weeklyXp) || 0;
  if (xp >= 1800) return "grandmaster";
  if (xp >= 1100) return "platinum";
  if (xp >= 600) return "gold";
  if (xp >= 250) return "silver";
  return "bronze";
}

/**
 * Computes cumulative level from total XP without ever regressing below currentLevel.
 */
export function computeLevelFromXp(xp: number, currentLevel = 1): number {
  const safeXp = Math.max(0, Number(xp) || 0);
  return Math.max(Math.max(1, Number(currentLevel) || 1), Math.floor(safeXp / 500) + 1);
}

/**
 * Normalizes a heterogeneous skills array (strings or { name, level } objects) into clean skill names.
 */
export function extractSkillNames(rawSkills: unknown): string[] {
  if (!Array.isArray(rawSkills)) return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of rawSkills) {
    let name = "";
    if (typeof item === "string") {
      name = item.trim();
    } else if (item && typeof item === "object" && typeof (item as { name?: unknown }).name === "string") {
      name = (item as { name: string }).name.trim();
    }
    if (!name || name === "[object Object]") continue;
    const key = name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(name);
    }
  }

  return result;
}

/**
 * Merges new skill labels into an existing user skills array (normalized to string[]) case-insensitively.
 */
export function mergeSkillEntries(existingRaw: unknown, additions: string[], maxCount = 24): string[] {
  const base = extractSkillNames(existingRaw);
  const seen = new Set(base.map((s) => s.toLowerCase()));

  for (const rawAdd of additions) {
    const clean = typeof rawAdd === "string" ? rawAdd.trim() : "";
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      base.push(clean);
    }
    if (base.length >= maxCount) break;
  }

  return base.slice(0, maxCount);
}

/**
 * Sanitizes single-line or short user-provided text fields against control characters.
 */
export function sanitizePlainText(input: unknown, maxLength = 250): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}
