import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  computeLeagueTier,
  computeLevelFromXp,
  extractSkillNames,
  getDaysUntilMondayReset,
  getJakartaDateStr,
  mergeSkillEntries,
  sanitizePlainText,
} from "../utils/helpers.js";
import { ForumService } from "../services/forumService.js";
import { UserService } from "../services/userService.js";
import { PeerReviewService } from "../services/peerReviewService.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { NotificationRepository } from "../repositories/NotificationRepository.js";
import { db } from "../../db/index.js";

vi.mock("../../db/index.js", () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    transaction: vi.fn(),
  },
}));

vi.mock("../repositories/UserRepository.js", () => ({
  UserRepository: {
    getOrCreateUser: vi.fn(),
    getFullProfile: vi.fn(),
    updateUserRow: vi.fn(),
  },
}));

vi.mock("../repositories/NotificationRepository.js", () => ({
  NotificationRepository: {
    addNotification: vi.fn(),
  },
}));

describe("Major Full-Stack Audit Regression Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("normalizes and merges heterogeneous skills arrays without [object Object]", () => {
    const raw = ["React", { name: "TypeScript", level: "Mahir" }, { name: "react", level: "Dasar" }, {}];
    expect(extractSkillNames(raw)).toEqual(["React", "TypeScript"]);

    const merged = mergeSkillEntries(raw, ["typescript", "PostgreSQL", "Docker"], 24);
    expect(extractSkillNames(merged)).toEqual(["React", "TypeScript", "PostgreSQL", "Docker"]);
  });

  it("computes level monotonically, league tiers, and Jakarta reset countdown cleanly", () => {
    expect(computeLevelFromXp(1200, 1)).toBe(3);
    expect(computeLevelFromXp(100, 4)).toBe(4);
    expect(computeLeagueTier(0)).toBe("bronze");
    expect(computeLeagueTier(300)).toBe("silver");
    expect(computeLeagueTier(750)).toBe("gold");
    expect(computeLeagueTier(1200)).toBe("platinum");
    expect(computeLeagueTier(1900)).toBe("grandmaster");

    const days = getDaysUntilMondayReset();
    expect(days).toBeGreaterThanOrEqual(1);
    expect(days).toBeLessThanOrEqual(7);
    expect(getJakartaDateStr(new Date("2026-11-28T18:00:00Z"))).toBe("2026-11-29");
    expect(sanitizePlainText("  Hello\u0000World\n! ", 20)).toBe("Hello World !");
  });

  it("rejects invalid Kanban task statuses in ForumService.updateTaskStatus", async () => {
    await expect(
      ForumService.updateTaskStatus("user-1", "room-1", "task-1", "invalid_status")
    ).rejects.toThrow("Status tugas tidak valid");
  });

  it("validates & sanitizes UserService.updateSettings including portfolioHeadline", async () => {
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValue({
      id: 7,
      uid: "user-7",
      email: "user@skillora.app",
      name: "Budi",
    } as any);
    vi.mocked(UserRepository.getFullProfile).mockResolvedValue({
      id: 7,
      uid: "user-7",
      portfolioHeadline: "Frontend Engineer",
    } as any);

    await expect(
      UserService.updateSettings("user-7", { email: "bukan-email" })
    ).rejects.toThrow("Format email tidak valid");

    await expect(
      UserService.updateSettings("user-7", { name: "A" })
    ).rejects.toThrow("Nama lengkap minimal 2 karakter");

    const updated = await UserService.updateSettings("user-7", {
      name: "  Budi Santoso  ",
      portfolioHeadline: "Frontend Engineer\u0007 React",
    });

    expect(UserRepository.updateUserRow).toHaveBeenCalledWith(
      7,
      expect.objectContaining({
        name: "Budi Santoso",
        portfolioHeadline: "Frontend Engineer React",
      })
    );
    expect(updated.portfolioHeadline).toBe("Frontend Engineer");
  });

  it("enforces multiple-of-10 bounds & atomic ledger in UserService.convertGemsToXp", async () => {
    await expect(UserService.convertGemsToXp("u1", 15)).rejects.toThrow("kelipatan 10");
    await expect(UserService.convertGemsToXp("u1", 600)).rejects.toThrow("kelipatan 10");

    const updateSetMock = vi.fn().mockReturnValue({ where: vi.fn().mockResolvedValue(undefined) });
    const insertValuesMock = vi.fn().mockResolvedValue(undefined);
    vi.mocked(db.transaction).mockImplementationOnce(async (cb: any) => {
      const tx = {
        select: () => ({
          from: () => ({
            where: () => ({
              for: async () => [{ id: 10, uid: "u1", gems: 50, xp: 450, weeklyXp: 100, level: 1 }],
            }),
          }),
        }),
        update: () => ({ set: updateSetMock }),
        insert: () => ({ values: insertValuesMock }),
      };
      return cb(tx);
    });
    vi.mocked(UserRepository.getFullProfile).mockResolvedValueOnce({
      id: 10,
      uid: "u1",
      gems: 20,
      xp: 540,
      level: 2,
    } as any);

    const res = await UserService.convertGemsToXp("u1", 30);
    expect(res.xpGained).toBe(90);
    expect(updateSetMock).toHaveBeenCalledWith(
      expect.objectContaining({
        gems: 20,
        xp: 540,
        weeklyXp: 190,
        level: 2,
      })
    );
    expect(insertValuesMock).toHaveBeenCalledWith(
      expect.objectContaining({
        currency: "gems",
        delta: -30,
        balanceAfter: 20,
      })
    );
  });

  it("blocks duplicate daily spin in UserService.spinWheel within same Jakarta day", async () => {
    vi.mocked(db.transaction).mockImplementationOnce(async (cb: any) => {
      let selectCount = 0;
      const tx = {
        select: () => ({
          from: () => ({
            where: () => {
              selectCount += 1;
              if (selectCount === 1) {
                return { for: async () => [{ id: 11, uid: "u11", gems: 50, xp: 100, weeklyXp: 0, level: 1 }] };
              }
              return { limit: async () => [{ id: 999 }] };
            },
          }),
        }),
      };
      return cb(tx);
    });

    await expect(UserService.spinWheel("u11")).rejects.toThrow("sudah diputar");
  });

  it("recalculates user level & leagueTier inside transaction in PeerReviewService.submitReview", async () => {
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 5,
      uid: "reviewer-5",
      xp: 480,
      weeklyXp: 200,
      level: 1,
    } as any);
    vi.mocked(db.select).mockReturnValueOnce({
      from: () => ({
        where: async () => [{ id: 88, userId: 99, courseId: "react-tokopedia" }],
      }),
    } as any);

    const updateSetMock = vi.fn().mockReturnValue({ where: vi.fn().mockResolvedValue(undefined) });
    const insertValuesMock = vi.fn().mockResolvedValue(undefined);
    vi.mocked(db.transaction).mockImplementationOnce(async (cb: any) => {
      let selectStep = 0;
      const tx = {
        select: () => ({
          from: () => ({
            where: () => {
              selectStep += 1;
              if (selectStep === 1) {
                return {
                  for: async () => [{ id: 5, uid: "reviewer-5", xp: 480, weeklyXp: 200, level: 1 }],
                };
              }
              if (selectStep === 2) {
                return Promise.resolve([]);
              }
              return Promise.resolve([{ total: 1 }]);
            },
          }),
        }),
        insert: () => ({ values: insertValuesMock }),
        update: () => ({ set: updateSetMock }),
      };
      return cb(tx);
    });
    vi.mocked(UserRepository.getFullProfile).mockResolvedValueOnce({
      id: 5,
      xp: 555,
      level: 2,
    } as any);

    const res = await PeerReviewService.submitReview("reviewer-5", {
      submissionId: 88,
      score: 90,
      feedback: "Struktur komponen sangat rapi dan mudah dipelihara dengan baik.",
    });

    expect(res.earnedXp).toBe(75);
    expect(updateSetMock).toHaveBeenCalledWith(
      expect.objectContaining({
        xp: 555,
        weeklyXp: 275,
        level: 2,
        leagueTier: "silver",
      })
    );
  });
});
