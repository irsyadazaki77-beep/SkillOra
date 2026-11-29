import { describe, it, expect, vi, beforeEach } from "vitest";
import express from "express";
import request from "supertest";
import jobRoutes from "../routes/jobRoutes.js";
import forumRoutes from "../routes/forumRoutes.js";
import { userContextMiddleware } from "../middlewares/authMiddleware.js";
import { adminAuth } from "../../lib/firebase-admin.js";
import { UserRepository } from "../repositories/UserRepository.js";
import { CareerRepository } from "../repositories/CareerRepository.js";
import { ForumService } from "../services/forumService.js";
import { JobService } from "../services/jobService.js";
import { db } from "../../db/index.js";

vi.mock("../../lib/firebase-admin.js", () => ({
  adminAuth: {
    verifyIdToken: vi.fn(),
  },
}));

vi.mock("../../db/index.js", () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    transaction: vi.fn(),
    query: {
      forumPosts: { findFirst: vi.fn(), findMany: vi.fn() },
    },
  },
}));

vi.mock("../db/seedData.js", () => ({
  ensureSeeded: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("../repositories/UserRepository.js", () => ({
  UserRepository: {
    getOrCreateUser: vi.fn(),
    getFullProfile: vi.fn(),
    updateUserRow: vi.fn(),
  },
}));

vi.mock("../repositories/CareerRepository.js", () => ({
  CareerRepository: {
    getCandidatePipeline: vi.fn(),
    respondToInvitation: vi.fn(),
    inviteTalent: vi.fn(),
    getOrCreateRecruiterCompany: vi.fn(),
  },
}));

describe("Candidate Pipeline, HRD Invitations & Persistent Forum Moderation Tests", () => {
  const testApp = express();
  testApp.use(express.json());
  testApp.use("/api/v1", userContextMiddleware, jobRoutes, forumRoutes);

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValue({
      id: 1,
      uid: "user-dev-default",
      role: "Guest",
      accountRole: "student",
    } as any);
  });

  it("returns candidate applications & HRD invitations on GET /api/v1/jobs/my-pipeline", async () => {
    vi.mocked(adminAuth!.verifyIdToken).mockResolvedValueOnce({
      uid: "uid-cand-15",
      email: "cand@skillora.app",
      name: "Dina",
    } as any);
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 15,
      uid: "uid-cand-15",
      role: "Pelajar Siap Kerja",
      accountRole: "student",
    } as any);
    vi.mocked(CareerRepository.getCandidatePipeline).mockResolvedValueOnce({
      applications: [
        {
          applicationId: 101,
          jobId: "job-fe-1",
          jobTitle: "Frontend Developer",
          companyName: "Tokopedia",
          companyLogo: "🛍️",
          location: "Jakarta",
          salary: "Rp 12 Juta",
          status: "Interview",
          hrNotes: "Lolos portofolio React",
          interviewAt: "2026-12-02T03:00:00.000Z",
          coverNote: null,
          appliedAt: "2026-11-28T00:00:00.000Z",
          updatedAt: "2026-11-29T00:00:00.000Z",
        },
      ],
      invitations: [
        {
          id: 55,
          companyName: "GoTo Tech",
          jobTitle: "Junior React Engineer",
          message: "Tertarik dengan sertifikat SkillOra Anda.",
          status: "sent",
          recruiterName: "HRD GoTo",
          createdAt: "2026-11-29T01:00:00.000Z",
        },
      ],
    });

    const res = await request(testApp)
      .get("/api/v1/jobs/my-pipeline")
      .set("Authorization", "Bearer valid-cand-token");

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.applications).toHaveLength(1);
    expect(res.body.data.invitations[0].companyName).toBe("GoTo Tech");
  });

  it("blocks guest token on POST /api/v1/jobs/invitations/:id/respond and enforces status validation", async () => {
    const guestRes = await request(testApp)
      .post("/api/v1/jobs/invitations/55/respond")
      .set("Authorization", "Bearer guest-demo-token")
      .send({ status: "accepted" });
    expect(guestRes.status).toBe(403);

    vi.mocked(adminAuth!.verifyIdToken).mockResolvedValueOnce({
      uid: "uid-cand-15",
      email: "cand@skillora.app",
      name: "Dina",
    } as any);
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 15,
      uid: "uid-cand-15",
      role: "Pelajar Siap Kerja",
      accountRole: "student",
    } as any);

    const invalidRes = await request(testApp)
      .post("/api/v1/jobs/invitations/55/respond")
      .set("Authorization", "Bearer valid-cand-token")
      .send({ status: "invalid_decision" });
    expect(invalidRes.status).toBe(400);
  });

  it("forwards uid and companyId in JobService.inviteTalent", async () => {
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 88,
      uid: "rec-uid-88",
      name: "HRD Partner",
      companyId: 12,
    } as any);
    vi.mocked(CareerRepository.getOrCreateRecruiterCompany).mockResolvedValueOnce({
      id: 12,
      name: "PT Nusantara Digital",
    } as any);
    vi.mocked(CareerRepository.inviteTalent).mockResolvedValueOnce({
      invitationId: 9,
      candidateName: "Budi",
      companyName: "PT Nusantara Digital",
      jobTitle: "Fullstack Engineer",
      status: "sent",
    });

    await JobService.inviteTalent("rec-uid-88", {
      candidateId: 21,
      jobTitle: "Fullstack Engineer",
      message: "Kami ingin mengundang Anda wawancara minggu ini.",
    });

    expect(CareerRepository.inviteTalent).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 88,
        uid: "rec-uid-88",
        companyId: 12,
      }),
      21,
      expect.objectContaining({
        companyName: "PT Nusantara Digital",
      })
    );
  });

  it("forbids non-author student from solving another user's post on POST /forum/:id/solve", async () => {
    vi.mocked(adminAuth!.verifyIdToken).mockResolvedValueOnce({
      uid: "uid-student-22",
      email: "s22@skillora.app",
      name: "Siti",
    } as any);
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 22,
      uid: "uid-student-22",
      role: "Pelajar Siap Kerja",
      accountRole: "student",
    } as any);
    vi.mocked(db.query.forumPosts.findFirst).mockResolvedValueOnce({
      id: 4,
      postId: "fp_other",
      authorUserId: 999,
      isSolved: false,
    } as any);

    const res = await request(testApp)
      .post("/api/v1/forum/fp_other/solve")
      .set("Authorization", "Bearer valid-student-token");

    expect(res.status).toBe(403);
    expect(res.body.error?.code).toBe("FORBIDDEN");
  });

  it("blocks students from moderating posts and allows mentor to delete reported post", async () => {
    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 22,
      uid: "uid-student-22",
      role: "Pelajar Siap Kerja",
      accountRole: "student",
    } as any);
    vi.mocked(db.query.forumPosts.findFirst).mockResolvedValueOnce({
      id: 5,
      postId: "fp_spam",
      isReported: true,
    } as any);

    await expect(
      ForumService.moderatePost("uid-student-22", "fp_spam", "delete")
    ).rejects.toThrow("Akses ditolak");

    vi.mocked(UserRepository.getOrCreateUser).mockResolvedValueOnce({
      id: 30,
      uid: "uid-mentor-30",
      role: "Mentor & Dosen Industri",
      accountRole: "mentor",
    } as any);
    vi.mocked(db.query.forumPosts.findFirst).mockResolvedValueOnce({
      id: 5,
      postId: "fp_spam",
      isReported: true,
    } as any);
    vi.mocked(db.delete).mockReturnValueOnce({ where: vi.fn().mockResolvedValue(undefined) } as any);
    vi.mocked(db.query.forumPosts.findMany).mockResolvedValueOnce([]);

    const postsAfter = await ForumService.moderatePost("uid-mentor-30", "fp_spam", "delete");
    expect(db.delete).toHaveBeenCalledTimes(1);
    expect(postsAfter).toEqual([]);
  });
});
