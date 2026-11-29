import { Router } from "express";
import { db } from "../../db/index.js";
import { certificates, courses } from "../../db/schema.js";
import { eq, or, ilike } from "drizzle-orm";
import { CareerExpansionService } from "../services/careerExpansionService.js";

const router = Router();

router.get("/public/certificates/:id", async (req, res) => {
  try {
    const rawParam = String(req.params.id || "").trim();
    if (!rawParam) {
      return res.status(400).json({ success: false, error: "ID atau kode sertifikat wajib diisi." });
    }
    const cert = await db.query.certificates.findFirst({
      where: or(
        eq(certificates.certificateId, rawParam),
        ilike(certificates.verificationCode, rawParam)
      ),
    });

    if (!cert) {
      return res.status(404).json({ success: false, error: "Sertifikat tidak ditemukan." });
    }

    if (cert.status === 'revoked') {
      return res.status(403).json({ success: false, error: "Sertifikat telah dicabut (revoked).", status: 'revoked' });
    }

    const dbCourse = db.query?.courses?.findFirst
      ? await db.query.courses.findFirst({
          where: eq(courses.courseId, cert.courseId),
        })
      : null;

    res.json({
      success: true,
      certificate: {
        certificateId: cert.certificateId,
        courseId: cert.courseId,
        courseTitle: dbCourse?.title || cert.courseId,
        partner: dbCourse?.partner || "Skillora Academy",
        certificateType: cert.certificateType,
        pathSlug: cert.pathSlug,
        recipientName: cert.recipientName,
        issuedAt: cert.issuedAt,
        score: cert.score,
        status: cert.status,
        verificationCode: cert.verificationCode,
      },
    });
  } catch (error) {
    console.error("Error verifying certificate:", error);
    res.status(500).json({ success: false, error: "Terjadi kesalahan server saat memverifikasi sertifikat." });
  }
});

router.get("/public/portfolio/:slug", async (req, res) => {
  try {
    const portfolio = await CareerExpansionService.getPublicPortfolio(req.params.slug);
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        error: { message: "Portofolio tidak ditemukan atau disetel privat oleh pemiliknya." },
      });
    }
    return res.json({ success: true, data: portfolio });
  } catch (error) {
    console.error("Error fetching public portfolio:", error);
    return res.status(500).json({
      success: false,
      error: { message: "Terjadi kesalahan server saat memuat portofolio." },
    });
  }
});

export default router;
