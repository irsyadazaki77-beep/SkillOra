import {
  Users,
  ShoppingBag,
  Briefcase,
  TrendingUp,
  MessageSquare,
  BookOpen,
  Award,
  Brain,
  FileText,
  Mic,
  HeartHandshake,
  Layers,
  Terminal,
  Zap,
  Trophy,
  Compass,
  Calendar,
  GraduationCap,
  HelpCircle,
  UserCircle,
} from "lucide-react";

export type FeatureGroupId = "belajar" | "karier" | "komunitas" | "akun";

export interface FeatureMenuItem {
  id: string;
  group: FeatureGroupId;
  title: string;
  description: string;
  icon: typeof BookOpen;
  kicker: string;
  actionLabel: string;
}

export const featureGroups: Array<{
  id: FeatureGroupId;
  step: string;
  title: string;
  subtitle: string;
}> = [
  {
    id: "belajar",
    step: "Tahap 1",
    title: "Belajar & Praktik",
    subtitle: "Mulai dari kursus terstruktur, praktik lab, latihan soal, hingga proyek sertifikasi.",
  },
  {
    id: "karier",
    step: "Tahap 2",
    title: "Persiapan & Bursa Karier",
    subtitle: "Susun CV ATS, latih psikotes dan wawancara AI, lalu lamar lowongan mitra.",
  },
  {
    id: "komunitas",
    step: "Tahap 3",
    title: "Komunitas & Mentoring",
    subtitle: "Diskusi bersama pelajar, kerjakan proyek tim, ikuti webinar, dan konsultasi mentor.",
  },
  {
    id: "akun",
    step: "Tahap 4",
    title: "Progres, Hadiah & Bantuan",
    subtitle: "Pantau analitik belajar, tukar koin Gems, atur profil, atau baca panduan FAQ.",
  },
];

export const features: FeatureMenuItem[] = [
  // 1. Belajar & Praktik
  {
    id: "belajar/katalog",
    group: "belajar",
    title: "Katalog Kursus & Jalur Karier",
    description:
      "Pilih kursus pemrograman, data, desain produk, hingga persiapan BUMN/CPNS lengkap dengan silabus terpandu.",
    icon: BookOpen,
    kicker: "Kurikulum gratis",
    actionLabel: "Buka katalog",
  },
  {
    id: "belajar/lms",
    group: "belajar",
    title: "Ruang LMS Fokus",
    description:
      "Workspace tenang untuk membaca modul, menonton video materi, menyimpan catatan cloud, dan bertanya per bab.",
    icon: Layers,
    kicker: "Mode fokus",
    actionLabel: "Masuk ruang LMS",
  },
  {
    id: "lab",
    group: "belajar",
    title: "Lab Praktik Kode & Studi Kasus",
    description:
      "Kerjakan tantangan JavaScript, SQL, analitik data, dan kasus BUMN dengan uji otomatis serta rubrik AI.",
    icon: Terminal,
    kicker: "Hands-on lab",
    actionLabel: "Buka lab praktik",
  },
  {
    id: "belajar/latihan",
    group: "belajar",
    title: "Latihan & Bank Soal",
    description:
      "Asah pemahaman lewat latihan per topik, ulangi soal yang pernah salah, dan pelajari dek flashcard.",
    icon: Zap,
    kicker: "Bank soal",
    actionLabel: "Mulai latihan",
  },
  {
    id: "arena",
    group: "belajar",
    title: "Arena Battle, Tryout & Liga",
    description:
      "Ikuti tryout berbatas waktu, duel kuis langsung bersama pengguna lain, dan panjat klasemen divisi mingguan.",
    icon: Trophy,
    kicker: "Kompetitif",
    actionLabel: "Masuk arena",
  },
  {
    id: "belajar/proyek",
    group: "belajar",
    title: "Proyek Akhir & Sertifikat QR",
    description:
      "Kumpulkan proyek portofolio untuk dinilai mentor/AI dan terbitkan sertifikat digital terverifikasi publik.",
    icon: Award,
    kicker: "Sertifikasi",
    actionLabel: "Kelola sertifikat",
  },

  // 2. Persiapan & Bursa Karier
  {
    id: "karier",
    group: "karier",
    title: "Bursa Kerja & Portofolio Publik",
    description:
      "Cocokkan skill dan sertifikat dengan lowongan mitra, pantau status lamaran HRD, dan aktifkan tautan portofolio.",
    icon: Briefcase,
    kicker: "Lowongan & portofolio",
    actionLabel: "Lihat lowongan",
  },
  {
    id: "karier/cv-ats",
    group: "karier",
    title: "CV ATS Builder & Audit AI",
    description:
      "Susun CV rapi berstandar rekrutmen (ATS), impor sertifikat Skillora dalam 1 klik, dan cek kecocokan kata kunci.",
    icon: FileText,
    kicker: "Dokumen karier",
    actionLabel: "Susun CV ATS",
  },
  {
    id: "karier/simulasi",
    group: "karier",
    title: "Simulasi TKD BUMN, Kraepelin & STAR",
    description:
      "Latihan lengkap soal TKD & AKHLAK 20 nomor, tes ketelitian Kraepelin, studi kasus kerja, dan latihan STAR.",
    icon: Compass,
    kicker: "Persiapan seleksi",
    actionLabel: "Mulai simulasi",
  },
  {
    id: "karier/asesmen-adaptif",
    group: "karier",
    title: "Asesmen Kompetensi Adaptif",
    description:
      "Ukur kemampuan dengan soal berjenjang level 1–5 yang otomatis menyesuaikan tingkat kesulitan jawaban Anda.",
    icon: Brain,
    kicker: "Tes adaptif",
    actionLabel: "Mulai asesmen",
  },
  {
    id: "karier/mock-interview",
    group: "karier",
    title: "Simulasi Wawancara Suara AI",
    description:
      "Berlatih menjawab pertanyaan HRD dan teknis lewat suara atau teks lengkap dengan transkrip dan skor rubrik.",
    icon: Mic,
    kicker: "Latihan wawancara",
    actionLabel: "Buka studio interview",
  },
  {
    id: "karier/beasiswa",
    group: "karier",
    title: "Pusat Info Beasiswa",
    description:
      "Telusuri daftar beasiswa S1/S2/S3 dan pelatihan resmi lengkap dengan syarat pendaftaran dan tautan langsung.",
    icon: GraduationCap,
    kicker: "Pendanaan studi",
    actionLabel: "Cari beasiswa",
  },

  // 3. Komunitas & Mentoring
  {
    id: "komunitas",
    group: "komunitas",
    title: "Forum Diskusi Pelajar",
    description:
      "Ajukan pertanyaan materi, diskusikan error kode, dan berbagi pengalaman seleksi kerja bersama sesama pelajar.",
    icon: MessageSquare,
    kicker: "Tanya jawab",
    actionLabel: "Buka forum",
  },
  {
    id: "komunitas/kolaborasi",
    group: "komunitas",
    title: "Ruang Kolaborasi Tim",
    description:
      "Kerjakan proyek portofolio bareng tim menggunakan papan tugas Kanban dan ruang obrolan tim secara real-time.",
    icon: Users,
    kicker: "Proyek kelompok",
    actionLabel: "Masuk ruang tim",
  },
  {
    id: "komunitas/event",
    group: "komunitas",
    title: "Event & Webinar Gratis",
    description:
      "Ikuti sesi live coding, bedah portofolio, dan talkshow HRD bersama praktisi industri tanpa biaya pendaftaran.",
    icon: Calendar,
    kicker: "Agenda live",
    actionLabel: "Lihat jadwal event",
  },
  {
    id: "karier/mentoring",
    group: "komunitas",
    title: "Mentoring 1-on-1 Gratis",
    description:
      "Pesan jadwal konsultasi karier, ulasan kode, atau bimbingan belajar langsung bersama mentor praktisi.",
    icon: GraduationCap,
    kicker: "Bimbingan personal",
    actionLabel: "Pilih mentor",
  },

  // 4. Progres, Hadiah & Bantuan
  {
    id: "profil/analitik",
    group: "akun",
    title: "Analitik & Peringkat Belajar",
    description:
      "Pantau grafik XP mingguan, posisi peringkat belajar, dan klaim pencapaian yang sudah terbuka.",
    icon: TrendingUp,
    kicker: "Statistik progres",
    actionLabel: "Lihat analitik",
  },
  {
    id: "profil/toko",
    group: "akun",
    title: "Toko Hadiah Gems",
    description:
      "Tukar koin Gems dari aktivitas belajar dengan pelindung streak (Streak Freeze), avatar, dan bonus XP.",
    icon: ShoppingBag,
    kicker: "Hadiah belajar",
    actionLabel: "Buka toko Gems",
  },
  {
    id: "profil",
    group: "akun",
    title: "Profil & Pengaturan Akun",
    description:
      "Perbarui biodata, daftar keahlian, target karier, peran akun, preferensi notifikasi, dan tampilan tema.",
    icon: UserCircle,
    kicker: "Pengaturan",
    actionLabel: "Atur profil",
  },
  {
    id: "faq",
    group: "akun",
    title: "Pusat Bantuan & FAQ",
    description:
      "Temukan jawaban cepat seputar cara belajar, klaim sertifikat, sistem XP/Gems, dan dukungan teknis.",
    icon: HelpCircle,
    kicker: "Panduan",
    actionLabel: "Buka bantuan",
  },
  {
    id: "pusat-upgrade",
    group: "akun",
    title: "Program Beasiswa & Mitra HRD",
    description:
      "Seluruh kelas inti gratis bagi pelajar. Halaman ini berisi informasi dukungan beasiswa dan kemitraan HRD.",
    icon: HeartHandshake,
    kicker: "Kemitraan",
    actionLabel: "Lihat program",
  },
];
