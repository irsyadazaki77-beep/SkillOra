import type { LessonDeepContent } from "./types.js";

/**
 * Tailored deep content for all 19 new V3 modules across the 16 courses.
 */
export const EXTRA_MODULES_DEEP_V3: Record<string, LessonDeepContent> = {
  bumn_5: {
    deepCoreMarkdown: `### ⚡ Membedah 5 Dimensi Learning Agility & Diagram Reasoning RBB BUMN
Seleksi RBB FHCI BUMN menilai bukan hanya kecerdasan hari ini, melainkan **seberapa cepat Anda belajar saat peta aturan berubah besok**:

| Dimensi Agility | Perilaku Skor Tertinggi | Perilaku Penghambat (Coret!) |
|---|---|---|
| **Mental Agility** | Mengaitkan pola lintas divisi & mempertanyakan asumsi lama berbasis data | Berpikir kaku (*\"Dari dulu memang begitu\"*) |
| **People Agility** | Menjembatani gaya komunikasi generasi senior dan talenta digital muda | Hanya mau bekerja dengan kelompok yang sepaham |
| **Change Agility** | Memimpin eksperimen kecil saat ada tools/AI/ERP baru masuk | Menunda adopsi sampai terpaksa oleh audit |
| **Results Agility** | Tetap mencapai SLA target meski menghadapi skenario krisis mendadak | Berhenti bekerja saat SOP lama belum diperbarui |
| **Self-Awareness** | Mencari umpan balik jujur dan segera mengoreksi titik buta diri | Defensif atau mencari kambing hitam saat ditegur |`,
    caseStudy2026:
      "Pada asesmen Learning Agility & Digital Mindset RBB BUMN 2026 (PLN, BRI, Pertamina, Telkom), kandidat diuji melalui **simulasi peluncuran layanan AI/digital di kantor operasional daerah** di mana sebagian mitra belum terbiasa memakai aplikasi. Kandidat dengan skor puncak menggabungkan **inisiatif uji coba terukur** dengan **pendampingan manusiawi tanpa meninggalkan standar kontrol kualitas**.",
    cheatSheet2026: [
      "**Diagram Reasoning = Eksekusi Operator Berurutan**: Catat simbol transformasi satu per satu (rotasi, cermin, ubah ukuran, balik warna) lalu terapkan berantai dari kiri ke kanan.",
      "**Learning Agility = Curious + Resilient + Coachable**: Pilih opsi yang menunjukkan semangat belajar hal baru, cepat bangkit dari kegagalan, dan kolaboratif.",
      "**Digital Mindset ≠ Asal Pakai Teknologi**: Tetap utamakan keamanan data nasabah/negara dan inklusivitas warga lansia saat melakukan digitalisasi.",
    ],
    commonTraps2026: [
      "**Mengira Adaptif Berarti Meninggalkan Aturan**: Bereksperimen boleh dilakukan dalam sandbox aman, bukan memotong prosedur kepatuhan keuangan/keselamatan kerja.",
      "**Melompat ke Hasil Akhir di Diagram Reasoning**: Menggabungkan dua kotak operator sekaligus di kepala sering terbalik arah rotasi (`90° CW` vs `CCW`).",
    ],
    templateTitle2026: "Kerangka Analisis Skenario Learning Agility & Operator Diagram",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Formula Menjawab Skenario Learning Agility (4 Langkah)
1. Acknowledge  : Akui kebutuhan perubahan / umpan balik tanpa defensif
2. Experiment   : Ambil langkah uji coba kecil (pilot) berbasis data
3. Include      : Libatkan rekan senior/lintas tim dengan panduan praktis
4. Measure      : Pantau hasil SLA/akurasi dan perbaiki iterasi berikutnya

## 2. Catatan Operator Diagram Reasoning
[Input] -> [Op1: +90 CW] -> [Op2: Flip Warna] -> [Op3: +1 Sisi] -> [Output Final]`,
    stepByStepGuide2026: [
      "Kenali 5 dimensi Learning Agility pada setiap soal situasional digital BUMN.",
      "Pada soal Diagram Reasoning, tulis kondisi objek setelah tiap operator daripada menebak langsung di langkah akhir.",
      "Eliminasi opsi yang defensif, menyalahkan sistem/orang lain, atau pasif menunggu instruksi.",
    ],
  },

  cpns_4: {
    deepCoreMarkdown: `### ⏱️ Strategi Pacing 100 Menit CAT BKN & Penguasaan Soal Integritas ASN HOTS
Ujian SKD CAT BKN berisi **110 soal dalam 100 menit**:
- **TWK (30 soal)** · Ambang Batas Umum: **65** (maks 150) → Target aman: **≥ 105** (~22 menit)
- **TIU (35 soal)** · Ambang Batas Umum: **80** (maks 175) → Target aman: **≥ 145** (~35 menit)
- **TKP (45 soal)** · Ambang Batas Umum: **166** (maks 225) → Target aman: **≥ 195** (~33 menit)
- **Buffer Review Akhir**: **10 menit** untuk meninjau soal yang ditandai ragu dan memastikan tidak ada nomor kosong!

#### Hierarki Etika Gratifikasi & Konflik Kepentingan ASN (KPK / UU Tipikor)
ASN dilarang menerima pemberian apa pun yang berhubungan dengan jabatan dan berlawanan dengan kewajiban. Jika barang terlanjur ditinggalkan/dikirim tanpa sempat ditolak, **wajib dilaporkan ke Unit Pengendalian Gratifikasi (UPG) atau KPK paling lambat 30 hari kerja**!`,
    caseStudy2026:
      "Pada seleksi CPNS BKN 2026, ribuan peserta dengan skor total >410 tetap gagal lolos ke SKB karena terjebak terlalu lama di soal deret/analitis TIU sehingga hanya menyisakan **12 menit untuk 25 soal TKP terakhir**, menyebabkan skor TKP jatuh ke 158 (di bawah PG 166). Manajemen timer 3 blok waktu menyelamatkan kelulusan seluruh subtes.",
    cheatSheet2026: [
      "**Urutan Emas Pengerjaan (Sesuai Kekuatan)**: Mayoritas peserta aman memulai dari **TKP (atau TIU saat otak paling segar)** → **TWK** → terakhir **Review 10 menit**; jangan pernah menghabiskan >60 detik pada 1 soal hitungan.",
      "**Tidak Ada Nilai Minus**: Pastikan seluruh 110 nomor terisi penuh minimal 3 menit sebelum waktu habis.",
      "**Batas Lapor Gratifikasi KPK**: **30 hari kerja** sejak tanggal penerimaan.",
    ],
    commonTraps2026: [
      "**TKP 'Kasih ke Panti Asuhan'**: Menerima parsel/uang dari vendor tender lalu menyumbangkannya ke panti asuhan tetap merupakan **pelanggaran integritas/gratifikasi** karena bentuk penerimaan sudah terjadi.",
      "**Melewati Ambang Batas Minimal Tapi Kalah Perankingan**: Passing grade hanyalah syarat masuk; kuota SKB hanya diambil **3× jumlah formasi** teratas!",
    ],
    templateTitle2026: "Checklist Pacing 100 Menit CAT BKN & Aturan Skip-and-Return",
    templateLanguage: "markdown",
    workTemplate2026: `Menit 100 -> 65 (35 mnt): TIU (35 soal) - Skip jika buntu > 45 detik!
Menit  65 -> 42 (23 mnt): TWK (30 soal) - Cek kata kunci Pancasila/Integritas/Bahasa
Menit  42 -> 10 (32 mnt): TKP (45 soal) - Baca kalimat akhir, pilih proaktif+SOP
Menit  10 -> 00 (10 mnt): Review soal tertanda & pastikan 110/110 terisi!`,
    stepByStepGuide2026: [
      "Latih minimal 3 kali simulasi tryout 100 menit penuh dengan disiplin berpindah soal setiap 45 detik jika menemui jalan buntu.",
      "Audit hasil tryout Anda per subtes: prioritaskan menambal subtes terlemah agar jauh di atas passing grade.",
      "Kuasai kasus gratifikasi, benturan kepentingan, dan netralitas ASN untuk menjaga skor TWK > 105.",
    ],
  },

  int_4: {
    deepCoreMarkdown: `### 🤝 Rubrik Penilaian FGD, Case Presentation (Answer-First), & System/Technical Probing
Tahap lanjutan di BUMN MT, FMCG, maupun perusahaan teknologi menilai bagaimana kandidat **berpikir di bawah tekanan kelompok dan ketidakpastian**:

1. **4 Peran Bernilai Tinggi dalam FGD**:
   - **Structuring**: Membuka dengan usulan kerangka diskusi (*"Bagaimana jika kita sepakat definisi masalah dulu, baru kriteria keputusan, lalu pilih opsi?"*).
   - **Timekeeping**: Menjaga kelompok selesai tepat waktu (*"Sisa 8 menit, mari kita kunci rekomendasi dan mitigasi risikonya"*).
   - **Synthesizing**: Menggabungkan ide dua peserta (*"Saya melihat poin A soal efisiensi bisa digabung dengan poin B soal kualitas layanan"*).
   - **Encouraging**: Mengajak peserta yang pendiam memberi masukan.
2. **Pyramid Principle pada Case Presentation**: Awali dengan **Rekomendasi Akhir + Dampak Terukur**, baru jabarkan **3 Pilar Alasan Data** dan **Mitigasi Risiko**.`,
    caseStudy2026:
      "Pada Assessment Center MT & Associate Product/Engineer 2026 di Indonesia, 60% peserta FGD gagal bukan karena kurang pintar, tetapi karena **saling memotong pembicaraan** untuk tampil dominan. Asesor secara eksplisit mencoret peserta agresif dan memberi skor puncak kepada kandidat yang menyatukan gagasan tim menjadi keputusan konkret.",
    cheatSheet2026: [
      "**Berbicara 3–4 Kali Tapi Bermutu > 15 Kali Komentar Dangkal**: Setiap kali bicara di FGD, ajukan kerangka, data baru, atau rangkuman solusi.",
      "**Klarifikasi Sebelum Menjawab Kasus Teknis**: Tanyakan batasan skala, pengguna target, dan prioritas bisnis selama 60 detik pertama sebelum merancang arsitektur/strategi.",
      "**Catat Nama Peserta Lain di FGD**: Memanggil ide rekan dengan namanya (*'Melengkapi poin Mbak Dina tadi...'*) langsung menaikkan skor kolaborasi Anda.",
    ],
    commonTraps2026: [
      "**Dominasi Agresif / Memutus Pembicaraan**: Dianggap tidak mampu bekerja dalam tim lintas fungsi (*toxic teammate signal*).",
      "**Presentasi Kronologis Terlalu Lama**: Menjelaskan metode pengumpulan data 4 menit dan hanya menyisakan 30 detik untuk kesimpulan.",
    ],
    templateTitle2026: "Skrip Intervensi Positif di FGD & Kerangka Answer-First",
    templateLanguage: "markdown",
    workTemplate2026: `## Skrip FGD Bernilai Tinggi
- Membuka Struktur: "Teman-teman, kita punya 20 menit. Supaya terarah, mari bagi 5 menit analisis masalah, 10 menit opsi solusi, dan 5 menit finalisasi risiko."
- Menggabungkan Ide : "Poin Raka fokus di kecepatan dan poin Sari di kepatuhan. Jika kita pakai tahap pilot 2 minggu dulu, keduanya terpenuhi."
- Mengajak Pasif    : "Dari sudut pandang operasional, bagaimana tanggapan Andi terhadap opsi 2?"`,
    stepByStepGuide2026: [
      "Siapkan timer kecil/jam tangan saat FGD dan latih merangkum dua argumen berbeda dalam 2 kalimat padat.",
      "Pada studi kasus bisnis/teknis, selalu mulai dengan 2–3 pertanyaan klarifikasi ruang lingkup.",
      "Terapkan struktur Answer-First (Kesimpulan → 3 Pilar Bukti → Risiko & Next Step) di awal presentasi.",
    ],
  },

  sjt_3: {
    deepCoreMarkdown: `### 🔐 Resolusi Konflik Hybrid, Etika Async ("No Hello"), & Keamanan Informasi (UU PDP)
Kerja modern mengandalkan komunikasi teks asinkron (Slack, Teams, WhatsApp Bisnis, Email) lintas divisi. Tiga prinsip menjaga reputasi dan keamanan tim:

| Situasi Kerja Digital | Praktik Buruk | Standar Profesional Tinggi |
|---|---|---|
| **Konflik di Channel Publik** | Membalas sarkastik / menyalahkan divisi lain di grup | Respons singkat + update faktual di grup, lalu selesaikan akar masalah lewat **1-on-1** |
| **Permintaan Data Sensitif** | Mengirim CSV pelanggan / password lewat chat pribadi | Tolak sopan + arahkan ke akses resmi berbasis role & prinsip **UU PDP / Least Privilege** |
| **Chat Kerja Async** | Mengirim *"Halo"* lalu diam menunggu dibalas | Terapkan **"No Hello"**: salam + konteks lengkap + pertanyaan spesifik + tenggat |`,
    caseStudy2026:
      "Pada simulasi *Digital Workplace SJT* 2026 di perbankan dan startup Indonesia, kebocoran data akibat staf mengirim screenshot database atau membagikan akun admin sementara saat rekan cuti menjadi skenario uji paling sering muncul. Opsi berintegritas tinggi selalu memilih **mekanisme akses teraudit sementara (temporary RBAC)** dan menolak berbagi kredensial.",
    cheatSheet2026: [
      "**Aturan No-Hello Async**: Cantumkan *konteks + permintaan spesifik + alasan/tenggat* dalam satu pesan ringkas agar penerima bisa langsung membantu saat online.",
      "**Never Share Passwords / PII in Chat**: Kredensial pribadi bersifat non-transferable; minta admin sistem memberi izin akses sementara resmi.",
      "**De-eskalasi Publik, Selesaikan Privat**: Jangan pernah memperpanjang perdebatan emosional di forum/channel umum.",
    ],
    commonTraps2026: [
      "**Membantu Rekan dengan Jalan Pintas Keamanan**: Memberi PIN/password sendiri agar rekan cepat bekerja tetap merupakan pelanggaran keamanan serius.",
      "**Silent Treatment Saat Konflik Kerja**: Menghindari komunikasi berhari-hari justru menghentikan ketergantungan kerja lintas tim.",
    ],
    templateTitle2026: "Template Komunikasi Async Jelas & Penolakan Santun Pelanggaran Data",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Template Pesan Async Efektif ("No Hello")
"Pagi [Nama], saya sedang menyiapkan rilis v2.4. Untuk konfigurasi webhook, apakah endpoint produksi sudah memakai secret baru? Butuh konfirmasi sebelum pukul 15.00 WIB hari ini agar deployment on-time. Terima kasih!"

## 2. Template Menolak Berbagi Data Pribadi / Akses Akun Secara Santun
"Halo [Nama], demi kepatuhan kebijakan keamanan data & UU PDP, data kontak pelanggan / akses akun tidak bisa dikirim melalui chat pribadi. Silakan ajukan tiket akses di [Portal TI] agar akses terverifikasi dapat diberikan aman hari ini."`,
    stepByStepGuide2026: [
      "Audit kebiasaan chat kerja Anda: pastikan setiap pesan permintaan langsung memuat konteks, pertanyaan, dan waktu.",
      "Jangan pernah membagikan file PII mentah, `.env`, atau token akun di aplikasi pesan pribadi.",
      "Saat terjadi gesekan nada di chat publik, segera ajak panggilan singkat 5 menit untuk meluruskan konteks dengan empati.",
    ],
  },

  eng_4: {
    deepCoreMarkdown: `### 🌍 Global English Interviews, Active Listening, & Daily Standup Clarity
Perusahaan global dan remote tech team mencari **komunikator yang mudah dipahami, terstruktur, dan aktif menyelaraskan pemahaman**, bukan pelafalan aksen tertentu:

| Situasi Global | Frasa Profesional Standar | Mengapa Efektif |
|---|---|---|
| **Tidak Menangkap Pertanyaan Cepat** | *"Could you please rephrase the last part so I make sure I answer it directly?"* | Menunjukkan ketelitian & rasa percaya diri |
| **Menjelaskan Kelemahan (Weakness)** | *"I used to over-polish minor UI details, so I now enforce time-boxing and a clear checklist."* | Jujur namun fokus pada sistem perbaikan |
| **Meminta Waktu Berpikir (Thinking Time)** | *"That's an insightful question—let me take a moment to structure my answer around two points."* | Mengganti keheningan canggung dengan kontrol alur |
| **Async Daily Standup** | *"Done: auth middleware. Next: unit tests. Blocker: staging DB URL—@Raka could you share after this?"* | Jelas, singkat, actionable |`,
    caseStudy2026:
      "Banyak engineer & analis berbakat Indonesia di 2026 lolos bekerja remote untuk perusahaan Singapura, Australia, dan Eropa justru bukan karena skor grammar sempurna, melainkan karena kemampuan menjalankan **Active Listening** (*'To make sure we're aligned, the two deliverables for Friday are...'*) yang mencegah miskomunikasi lintas zona waktu.",
    cheatSheet2026: [
      "**Clarity > Complex Vocabulary**: Kalimat aktif pendek (`Subject + Verb + Object`) jauh lebih efektif dalam rapat global dibanding kalimat pasif berbelit.",
      "**Summarize Back untuk Validasi**: Di akhir rapat, selalu rangkum keputusan (*'Just to recap, I'll own X by Thursday and Sarah will review Y'*).",
      "**Struktur Behavioral English = STAR**: Latih 3 cerita STAR Anda dalam Bahasa Inggris agar pelafalan istilah teknis Anda lancar dan alami.",
    ],
    commonTraps2026: [
      "**Menjawab Asal Saat Tidak Paham Pertanyaan**: Berpura-pura mengerti pertanyaan wawancara global hampir selalu membuat jawaban melenceng total dari topik.",
      "**Menyampaikan Kelemahan Konyol ('I am a perfectionist' tanpa contoh)**: Pewawancara global menganggapnya klise; berikan kelemahan nyata yang tidak fatal + mitigasi nyata.",
    ],
    templateTitle2026: "Pocket Phrasebook Wawancara & Rapat Remote Bahasa Inggris",
    templateLanguage: "markdown",
    workTemplate2026: `# Clarifying Questions
- "Could you clarify whether we're prioritizing latency or throughput here?"
- "Just to confirm I understood correctly, you're asking about...?"

# Structuring Answers
- "I'd break this down into two main aspects: first..., and second..."
- "In my previous project, the context was..., my responsibility was..., so I implemented..., which resulted in..."

# Closing Alignment in Meetings
- "Let's recap our action items and owners before we wrap up."`,
    stepByStepGuide2026: [
      "Latih Elevator Pitch 60 detik dan 2 cerita STAR Anda dalam Bahasa Inggris dengan kalimat ringkas.",
      "Biasakan merangkum action items di akhir diskusi dengan kalimat aktif + tenggat waktu jelas.",
      "Gunakan frasa klarifikasi sopan segera bila tidak menangkap detail pertanyaan pewawancara.",
    ],
  },

  t5: {
    deepCoreMarkdown: `### ⚡ Production Frontend: TanStack Query, Core Web Vitals, & Behavior Testing
Membangun antarmuka skala produksi di React 19 menuntut lebih dari sekadar tampilan menarik:

1. **Server State via TanStack Query**: Memisahkan *Server State* (data API dengan cache, retry, invalidation) dari *Client UI State* (modal terbuka, tab aktif). Saat mutasi berhasil (\`onSuccess\`), panggil \`queryClient.invalidateQueries({ queryKey: ['courses'] })\` agar seluruh tampilan sinkron otomatis.
2. **Optimasi 3 Metrik Core Web Vitals**:
   - **LCP (Largest Contentful Paint ≤ 2,5 dtk)**: Route-based code splitting (\`React.lazy\`), \`preload\` aset penting, dimensi gambar eksplisit, dan kompresi aset.
   - **INP (Interaction to Next Paint ≤ 200ms)**: Hindari blocking main thread saat klik, gunakan *debouncing* pencarian, dan virtualisasi list super panjang.
   - **CLS (Cumulative Layout Shift ≤ 0,1)**: Selalu sediakan ukuran fixed/skeleton saat gambar atau banner dimuat.
3. **Component Testing Berbasis Perilaku**: Uji melalui \`getByRole\`, \`getByLabelText\`, dan \`userEvent\` agar tes menguji pengalaman nyata pengguna, bukan detail internal.`,
    caseStudy2026:
      "Saat aplikasi storefront dengan puluhan halaman dibangun menjadi satu file bundle 1,5 MB tanpa *route code splitting*, pengguna jaringan 4G harus menunggu >5 detik hanya untuk melihat layar login. Memecah rute per halaman dengan `React.lazy()` + `manualChunks` di Vite 6 memangkas JS awal hingga 65% dan mendongkrak konversi mobile.",
    cheatSheet2026: [
      "**`staleTime` vs `gcTime`**: Atur `staleTime` (mis. `60_000` ms) untuk data yang jarang berubah agar berpindah halaman terasa instan tanpa refetch berlebihan.",
      "**Jangan Import Seluruh Library Berat di Root**: Gunakan dynamic `import()` untuk library berat seperti `canvas-confetti`, editor kode, atau export PDF saat tombolnya diklik.",
      "**Prioritaskan `getByRole` dalam Testing**: Selain tes lebih stabil saat refactor, memaksa tim memakai HTML semantik yang aksesibel (`<button>`, `<dialog>`, `aria-label`).",
    ],
    commonTraps2026: [
      "**Menyimpan Server Data Ganda di `useState` dan Query Cache**: Menyalin hasil `useQuery` ke `useState` memutus reaktivitas invalidasi cache otomatis.",
      "**Merender 1.000 Komponen Kompleks Tanpa Pagination/Virtualization**: Menyebabkan jank berat dan skor INP merah pada perangkat Android kelas menengah.",
    ],
    templateTitle2026: "Pola TanStack Query Mutation + Route Code Splitting React",
    templateLanguage: "tsx",
    workTemplate2026: `import { lazy, Suspense } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CertificateModal = lazy(() => import("./CertificateModal"));

export function useEnrollCourseMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (courseId: string) => apiClient.post(\`/courses/\${courseId}/enroll\`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}`,
    stepByStepGuide2026: [
      "Audit hasil `vite build` untuk melihat chunk >250KB dan pisahkan modul halaman berat memakai `React.lazy()`.",
      "Ganti `useEffect` fetch manual dengan `useQuery` / `useMutation` + invalidasi `queryKey` konsisten.",
      "Tulis integration test komponen untuk alur paling kritis (submit form, error state, tombol disabled saat loading).",
    ],
  },

  node_4: {
    deepCoreMarkdown: `### ⚡ Scaling Backend PostgreSQL: Composite Index, N+1 Elimination, & Cache-Aside
Sebagian besar bottleneck performa API berasal dari query database, bukan kecepatan CPU Node.js:

| Masalah Performa | Gejala pada \`EXPLAIN ANALYZE\` | Solusi Produksi |
|---|---|---|
| **Missing Index** | \`Seq Scan on orders\` berbiaya ribuan ms | Buat **Composite B-Tree Index** \`(equality_cols..., range_or_sort_col)\` |
| **Non-SARGable Filter** | \`WHERE LOWER(email) = $1\` melewati index | Pakai expression index atau normalisasi email lowercase saat insert |
| **N+1 Queries** | 1 query list + 50 query detail di loop \`for\` | Batch fetch via \`inArray(items.orderId, ids)\` atau \`JOIN\` |
| **Hot Read Endpoint** | Katalog statis dibaca 5.000x/detik dari DB | Terapkan pola **Cache-Aside Redis** + TTL + invalidasi saat mutasi |

#### Aturan Emas Composite Index: **Equality → Sort → Range**
Kolom dengan operator \`=\` diletakkan paling kiri, diikuti kolom \`ORDER BY\`, sehingga PostgreSQL membaca hasil yang sudah terurut langsung dari index!`,
    caseStudy2026:
      "Pada endpoint Bursa Talenta & Pipeline Pelamar HRD, menampilkan 50 kandidat beserta daftar sertifikat dan CV mereka memakai loop per kandidat memicu `1 + 50 + 50 = 101` query SQL per load! Mengkonsolidasikannya menjadi **3 query paralel dengan `inArray()`** menurunkan waktu respons dari 920ms menjadi 28ms.",
    cheatSheet2026: [
      "**Batasi `SELECT` Kolom & Gunakan Pagination**: Jangan pernah melakukan `SELECT *` tanpa `LIMIT` pada tabel transaksi atau riwayat pengguna.",
      "**Cache-Aside Wajib Punya Fallback**: Jika Redis sementara tidak terjangkau, aplikasi tetap mengambil data dari PostgreSQL (graceful degradation), bukan ikut down 500.",
      "**Pasang Connection Pool & Statement Timeout**: Lindungi database agar 1 query analitik macet tidak menghabiskan seluruh slot koneksi aplikasi.",
    ],
    commonTraps2026: [
      "**Menambah Index di Semua Kolom**: Setiap index memperlambat operasi `INSERT/UPDATE/DELETE` dan memakan RAM; hanya indeks kolom yang benar-benar masuk klausa `WHERE`/`JOIN`/`ORDER BY`.",
      "**Lupa Invalidasi Cache Saat Update**: Menyebabkan admin sudah menonaktifkan kursus/lowongan tetapi pengguna masih melihat versi lama sampai TTL habis.",
    ],
    templateTitle2026: "Eliminasi N+1 Query dengan Batch Query & Composite Index PostgreSQL",
    templateLanguage: "ts",
    workTemplate2026: `// SQL Index (Equality dulu: user_id, status -> lalu Sort: created_at DESC)
// CREATE INDEX idx_orders_user_status_created ON orders (user_id, status, created_at DESC);

// Batch Fetch Anti N+1 dengan Drizzle ORM
const ordersList = await db.select().from(orders).where(eq(orders.userId, userId)).limit(20);
const orderIds = ordersList.map((o) => o.id);
const itemsList = orderIds.length > 0
  ? await db.select().from(orderItems).where(inArray(orderItems.orderId, orderIds))
  : [];`,
    stepByStepGuide2026: [
      "Periksa setiap endpoint list yang melakukan query tambahan di dalam `.map()` atau loop `for`, lalu ubah menjadi batch `inArray()` atau `JOIN`.",
      "Jalankan `EXPLAIN ANALYZE` pada query tabel >10.000 baris untuk mendeteksi `Seq Scan` yang mahal.",
      "Terapkan Redis Cache + explicit invalidation hanya pada data hot-read seperti katalog publik atau leaderboard.",
    ],
  },

  data_4: {
    deepCoreMarkdown: `### 📊 Pemilihan Grafik Presisi, Analisis Funnel Drop-off, & Cohort Churn
Dashboard eksekutif bukan tempat memamerkan variasi warna grafik, melainkan alat **mempercepat keputusan bisnis** dalam 5 detik:

| Jenis Pertanyaan Bisnis | Grafik Paling Tepat | Hindari |
|---|---|---|
| **Tren Waktu (*Time Series*)** | Line Chart / Area Chart | Pie Chart / Donut |
| **Perbandingan Peringkat Kategori** | Horizontal Bar Chart (terurut) | 3D Bar Chart / Pie dengan >5 iris |
| **Konversi Tahap (*User Journey*)** | Funnel Chart / Waterfall | Radar Chart |
| **Korelasi 2 Variabel Numerik** | Scatter Plot (+ garis tren) | Dual-axis acak tanpa skala jelas |
| **Retensi Pengguna dari Waktu ke Waktu** | Cohort Heatmap Matrix | Rata-rata aktif bulanan tanpa cohort |

#### Membedah Funnel & Churn Secara Actionable
Selalu hitung **Step-to-Step Conversion (%)** AND **Absolute Volume Lost** di tiap tahap. Kadang memperbaiki drop-off 10% pada tahap bervolume 50.000 user memberi dampak pendapatan 4x lebih besar daripada memperbaiki tahap akhir bervolume kecil.`,
    caseStudy2026:
      "Pada analisis funnel aplikasi edukasi & e-commerce Indonesia 2026, grafik sederhana *Horizontal Bar* konversi per kota langsung menyoroti bahwa pengguna luar Jawa mengalami drop-off pembayaran 2x lebih tinggi di langkah pemilihan metode transfer—mendorong penambahan opsi QRIS instan yang menaikkan transaksi selesai +19%.",
    cheatSheet2026: [
      "**Sumbu Y Bar Chart Wajib Mulai dari 0**: Memotong sumbu Y di `80%` membuat selisih tipis tampak seperti lonjakan 5x lipat dan menyesatkan pembaca (*chartjunk/misleading scale*).",
      "**Urutkan Batang Bar Chart**: Kecuali sumbu-nya waktu/umur alami, selalu urutkan Bar Chart dari terbesar ke terkecil agar perbandingan instan.",
      "**Judul Grafik = Insight Utama**: Ganti `'Grafik Penjualan 2026'` menjadi `'Pembayaran QRIS Tumbuh +42% Menyalip Transfer Bank di Q3'`. ",
    ],
    commonTraps2026: [
      "**Memaksa Pie Chart untuk 8–12 Kategori**: Label bertumpuk dan mata pembaca tidak bisa membandingkan sudut 11% vs 13% secara akurat.",
      "**Melihat Metrik Agregat Tanpa Segmentasi**: Total user aktif terlihat naik hanya karena ledakan pendaftar baru, padahal *Cohort Retention Hari ke-14* pengguna bulan lalu anjlok parah.",
    ],
    templateTitle2026: "Query SQL Analisis Funnel Step-by-Step + Template KPI Board",
    templateLanguage: "sql",
    workTemplate2026: `-- Funnel Konversi Harian: Visit -> View Course -> Start Quiz -> Pass Exam
SELECT
  COUNT(DISTINCT CASE WHEN event = 'page_visit' THEN user_id END) AS step1_visit,
  COUNT(DISTINCT CASE WHEN event = 'view_course' THEN user_id END) AS step2_view,
  COUNT(DISTINCT CASE WHEN event = 'quiz_start' THEN user_id END) AS step3_quiz,
  COUNT(DISTINCT CASE WHEN event = 'exam_pass' THEN user_id END) AS step4_pass
FROM user_events
WHERE created_at >= CURRENT_DATE - INTERVAL '30 days';`,
    stepByStepGuide2026: [
      "Tentukan maksimal 3–5 KPI inti pada satu tampilan dashboard agar eksekutif tidak mengalami *information overload*.",
      "Periksa sumbu Y seluruh Bar Chart Anda agar dimulai dari 0 dan gunakan warna aksen hanya untuk menyorot kategori yang perlu tindakan.",
      "Pasangkan metrik Funnel dengan segmentasi perangkat (Mobile vs Desktop) dan metode pembayaran untuk menemukan akar masalah.",
    ],
  },

  uiux_3: {
    deepCoreMarkdown: `### 🧭 Riset Pengguna (JTBD), Information Architecture, & Wireframing Terstruktur
Sebelum menggambar piksel yang indah, desainer produk wajib memvalidasi **masalah apa yang diselesaikan (*User Research*)**, **bagaimana informasi disusun (*IA*)**, dan **bagaimana alur terpendek penyelesaian tugas (*User Flow & Wireframe*)**:

1. **Jobs-to-be-Done (JTBD) Interview**: Gali *trigger* nyata di masa lalu (*"Apa yang membuat Anda akhirnya mencari platform belajar baru minggu lalu?"*), hambatan, dan definisi sukses di mata pengguna.
2. **Information Architecture (IA)**: Susun hierarki halaman (*Sitemap*) dengan **Card Sorting** (meminta user mengelompokkan kartu fitur) dan uji lewat **Tree Testing** (apakah user tahu harus klik menu mana untuk tugas X?).
3. **Low-Fidelity Wireframing**: Gambar tata letak blok konten, hierarki informasi, dan transisi antar layar secara cepat (hitam-putih) untuk diuji sebelum berinvestasi di *High-Fidelity Visual Design*.`,
    caseStudy2026:
      "Saat Telkom/InJourney meredesain portal layanan mitra UMKM di 2026, hasil **Card Sorting dengan 12 pemilik usaha** menunjukkan bahwa pengguna mencari fitur 'Unduh Bukti Bayar' di bawah menu *Transaksi*, bukan di *Pengaturan Akun* seperti dugaan tim internal—mengubah IA berdasarkan data riset memangkas tiket bantuan CS hingga 34%.",
    cheatSheet2026: [
      "**Prinsip 3-Klik Bukan Kaku, Fokus pada 'Zero Ambiguity'**: 4 klik yang jelas dan pasti lebih baik daripada 1 layar penuh 25 tombol yang membuat bingung.",
      "**Happy Path + Sad Path di User Flow**: Gambar aliran ketika sukses DAN ketika gagal validasi, koneksi putus, atau data masih kosong.",
      "**Low-Fidelity Tetap Pakai Teks Konten Nyata (Microcopy)**: Hindari *Lorem Ipsum* di wireframe karena panjang label tombol dan judul sangat memengaruhi tata letak.",
    ],
    commonTraps2026: [
      "**Merancang Menu Mengikuti Struktur Organisasi Kantor (Conway's Law Trap)**: Pengguna tidak peduli divisi mana yang mengurus fitur tersebut; kelompokkan sesuai tujuan tugas pengguna.",
      "**Langsung Buka Color Palette Sebelum Alur Jelas**: Menghabiskan 3 hari memilih gradien pada layar yang ternyata tidak dibutuhkan di user flow.",
    ],
    templateTitle2026: "Template Panduan User Interview JTBD & Peta User Flow",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Skrip Pertanyaan User Interview Bebas Bias (15 Menit)
1. Konteks   : "Ceritakan terakhir kali Anda [melakukan tugas X]."
2. Trigger   : "Apa yang terjadi tepat sebelum Anda memutuskan mencari solusi tersebut?"
3. Friksi    : "Bagian mana yang terasa paling membingungkan atau memakan waktu?"
4. Workaround: "Saat itu, cara alternatif apa yang Anda pakai untuk mengakalinya?"

## 2. Alur User Flow (Happy + Edge Case)
[Masuk Halaman] -> [Pilih Item] -> {Stok Ada?}
   |-- Ya    -> [Form Checkout] -> {Bayar Sukses?} -> [Halaman Sukses]
   |-- Tidak -> [Tampil Empty/Waitlist State + Alternatif]`,
    stepByStepGuide2026: [
      "Susun panduan wawancara berisi pertanyaan terbuka seputar pengalaman nyata masa lalu pengguna.",
      "Petakan struktur menu utama menggunakan Open/Closed Card Sorting sebelum mengunci navigasi aplikasi.",
      "Buat Low-Fidelity Wireframe lengkap dengan copy nyata untuk menguji alur bersama PM dan Engineer.",
    ],
  },

  uiux_4: {
    deepCoreMarkdown: `### 🤝 Design-to-Code Handoff Presisi, Micro-Interactions, & UX Portfolio Case Study
Kualitas implementasi desain sangat bergantung pada seberapa lengkap desainer menyiapkan **spesifikasi perilaku nyata** bagi engineer dan membingkai hasilnya dalam portofolio:

1. **Checklist Handoff Wajib ke Frontend Engineer**:
   - Auto-layout responsif untuk Desktop (1280px+), Tablet (768px), dan Mobile (375px).
   - **6 State UI Lengkap**: *Ideal/Populated, Loading Skeleton, Empty State (+ CTA), Partial Data, Error Inline/Server, & Overflow/Long Text* (\`truncate\` vs \`line-clamp-2\`).
   - Token warna/tipografi Light Mode & Dark Mode yang konsisten.
2. **Micro-Interactions Fungsional**: Animasi ringkas (150–250ms, kurva \`ease-out\`) hanya untuk memberi umpan balik aksi (mis. *toast tersimpan*, *progress upload*, *drawer transisi*) serta menghormati \`prefers-reduced-motion\`.
3. **Anatomi UX Case Study 5 Bab**: *Role & Context → Problem & Research Evidence → Explorations & Trade-offs → Final Solution & Handoff → Measured Impact & Reflection*.`,
    caseStudy2026:
      "Hiring Manager produk digital Indonesia 2026 sering langsung menolak portofolio yang hanya berisi rangkaian UI cantik tanpa cerita keputusan. Sebaliknya, kandidat yang menjelaskan: *'Kami memilih bottom-sheet 2 langkah dibanding modal penuh karena riset mobile menunjukkan 40% user kesulitan menjangkau tombol tutup di atas, dan konversi naik +14%'* hampir selalu mendapat panggilan interview User.",
    cheatSheet2026: [
      "**Selalu Uji Teks Ekstrem di Desain**: Masukkan nama pengguna 45 huruf dan angka harga jutaan ke komponen Figma Anda untuk membuktikan layout tidak pecah.",
      "**Anotasi Perilaku untuk Engineer**: Tulis catatan singkat di samping frame Figma tentang perilaku hover, disabled state, dan urutan fokus keyboard.",
      "**Kaitkan Desain ke Metrik Nyata di Portofolio**: Jelaskan metrik keberhasilan (Task Success Rate, Time on Task, Conversion, atau penurunan komplain CS).",
    ],
    commonTraps2026: [
      "**Desain Hanya Untuk Layar MacBook Pro 1440px**: Ketika dibuka di laptop Windows 1366px atau HP Android 360px, elemen bertumpuk dan horizontal scrollbar muncul.",
      "**Portofolio Tanpa Menjelaskan Alternatif yang Ditolak**: Menunjukkan opsi B dan alasan mengapa opsi itu digugurkan membuktikan kedalaman berpikir produk Anda.",
    ],
    templateTitle2026: "Struktur Case Study Portofolio UX + Checklist Handoff Engineer",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Kerangka UX Case Study (Untuk Portofolio & Interview)
- **Ringkasan 30 Detik** : Peran saya, durasi proyek, masalah utama, hasil dampak (%).
- **Temuan Riset**      : 3 pain points utama didukung kutipan/data funnel.
- **Iterasi & Trade-off**: Mengapa desain V1 diganti menjadi V2 setelah usability test.
- **Hasil & Pelajaran**  : Perubahan metrik terukur + hal yang akan disempurnakan lagi.

## 2. Checklist Handoff Figma -> Engineering
[✓] Breakpoint Mobile (375px) & Desktop (1280px) terpasang Auto-Layout
[✓] State Empty, Loading Skeleton, Error, & Long Text terdokumentasi
[✓] Menggunakan Design Token warna/spasi, bukan hex acak`,
    stepByStepGuide2026: [
      "Tambahkan bingkai Empty, Loading, Error, dan Overflow pada file Figma sebelum menandai desain siap dibangun.",
      "Jadwalkan sesi *Design Walkthrough* 15 menit bersama Frontend Engineer untuk menyepakati perilaku responsif & interaksi.",
      "Tulis ulang 1 proyek desain Anda menjadi Case Study 5-bab yang menonjolkan trade-off dan dampak pengguna.",
    ],
  },

  mkt_3: {
    deepCoreMarkdown: `### ✍️ Copywriting Konversi (PAS/AIDA), Creative Hook 3 Detik, & CRO Landing Page
Ketika biaya trafik makin mahal, menaikkan **Conversion Rate (CVR) Landing Page dari 1,5% menjadi 3,0%** langsung menggandakan omzet dan memotong CPA hingga **50%** tanpa menambah anggaran iklan sepeser pun!

#### 1. Formula Copywriting Efektif
- **PAS (Problem → Agitate → Solution)**: Sentuh masalah spesifik audiens → tunjukkan konsekuensi jika dibiarkan → hadirkan produk sebagai jembatan solusi tercepat.
- **Features Tell, Benefits Sell**: Ubah *"Modul video 1080p + 20 template Excel"* → *"Kuasai XLOOKUP & Pivot Dashboard siap pakai dalam 3 hari agar lolos tes praktik kerja"*.

#### 2. Anatomi *Above-the-Fold* Landing Page Berkonversi Tinggi
1. **Headline Spesifik Hasil** + **Subheadline** (*Untuk siapa & bagaimana cara kerjanya*).
2. **Social Proof Nyata** di dekat CTA (jumlah alumni/ulasan/logo mitra).
3. **Satu Primary CTA Kontras** berorientasi aksi (*"Mulai Simulasi Gratis"*, bukan sekadar *"Submit"*).`,
    caseStudy2026:
      "Pada kampanye akuisisi kelas online & SaaS B2B di Indonesia 2026, eksperimen CRO sederhana—memindahkan testimoni alumni tepat di bawah tombol CTA dan mengganti headline teknis menjadi janji hasil terukur dalam 7 hari—menaikkan *Sign-up CVR* dari 2,1% menjadi 3,6%.",
    cheatSheet2026: [
      "**Aturan 3 Detik Video Hook (Reels/TikTok)**: Gabungkan *(a) Teks besar 5–7 kata di tengah atas*, *(b) Masalah spesifik / fakta mengejutkan*, dan *(c) Gerakan visual di 1 detik pertama*.",
      "**Message Match Iklan ↔ Landing Page**: Headline di Landing Page WAJIB mengulang janji/penawaran yang sama persis dengan teks di iklan agar pengunjung tidak bingung.",
      "**Kurangi Friksi Form**: Setiap kolom formulir tambahan menurunkan rasio pengisian; minta hanya data yang benar-benar diperlukan di langkah awal.",
    ],
    commonTraps2026: [
      "**Teks CTA Generik ('Klik Di Sini' / 'Kirim')**: Tidak menjelaskan nilai yang akan didapat pengguna setelah mengklik tombol.",
      "**Landing Page Lambat Karena Gambar 5 MB**: Setiap keterlambatan 1 detik di jaringan seluler dapat memangkas konversi hingga 7–15%.",
    ],
    templateTitle2026: "Blueprint Copywriting PAS & Struktur Above-the-Fold Landing Page",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Skrip Video Iklan 30 Detik (Hook + PAS + CTA)
[00-03s HOOK]    : (Teks Besar) "Jangan kirim lamaran sebelum cek 3 bagian CV ini!"
[03-10s PROBLEM] : Banyak kandidat punya skill bagus tapi gagal di tahap ATS karena format CV berantakan.
[10-22s SOLUTION]: Di SkillOra CV Builder, sistem langsung mengaudit kecocokan kata kunci lowongan targetmu dalam 10 detik.
[22-30s CTA]     : Klik daftar gratis sekarang dan cek skor ATS CV-mu hari ini!

## 2. Wireframe Copy Above-the-Fold
- Eyebrow : "Platform Persiapan Karier & Sertifikasi #1"
- Headline: "Ubah Skill Terverifikasi Menjadi Tawaran Kerja Lebih Cepat"
- CTA     : [ Cek Skor Kesiapan Kariermu Gratis -> ]`,
    stepByStepGuide2026: [
      "Tulis ulang 3 headline utama Anda menggunakan pendekatan Benefit-First dan uji konsistensi janji antara iklan dan landing page.",
      "Pastikan 1 layar pertama Landing Page memuat Value Proposition, Bukti Sosial, dan 1 tombol CTA kontras.",
      "Uji minimal 3 variasi 3-Second Hook berbeda pada materi iklan yang sama untuk menemukan pemenang CTR tertinggi.",
    ],
  },

  mkt_4: {
    deepCoreMarkdown: `### 🌱 SEO Berbasis Search Intent & Mesin Retensi CRM (WhatsApp / Email)
Bisnis yang sehat memadukan **Akuisisi Organik Evergreen (SEO)** dengan **Retensi Siklus Hidup Pelanggan (CRM)** agar tidak selamanya bergantung pada harga lelang iklan:

#### 1. Pemetaan 4 Jenis *Search Intent* SEO
- **Informational** (*"cara menghitung ROAS breakeven"*) → Artikel panduan komprehensif + kalkulator interaktif + CTA lembut ke produk.
- **Commercial Investigation** (*"perbandingan bootcamp UI/UX terbaik"*) → Halaman studi kasus, ulasan alumni, & tabel perbandingan.
- **Transactional** (*"daftar kelas analisis data bersertifikat"*) → Landing page pendaftaran langsung berkecepatan tinggi.
- **Navigational** (*"login SkillOra"*) → Struktur brand, meta title/description bersih, dan Schema Markup.

#### 2. Alur CRM Lifecycle Otomatis
- **Welcome Flow (Hari 0–3)**: Onboarding cepat agar pengguna mencapai *Aha! Moment* pertama.
- **Educational & Trust Flow (Hari 4–14)**: Tips praktis relevan tanpa hard-selling berlebihan.
- **Win-Back / Restock Trigger**: Pesan personal saat pengguna berhenti aktif 7 hari atau mendekati siklus pembelian ulang.`,
    caseStudy2026:
      "Startup edukasi dan klinik kecantikan di Indonesia 2026 melihat bahwa **artikel SEO panduan lokal berstruktur rapi** + **WhatsApp Business official flow berbasis trigger perilaku** mampu menyumbang 38% total transaksi bulanan dengan margin jauh lebih tebal dibanding iklan cold audience.",
    cheatSheet2026: [
      "**On-Page SEO Cepat**: Gunakan tepat 1 `<h1>`, URL slug pendek deskriptif (`/panduan-roas-breakeven`), meta description mengandung ajakan klik, dan `alt` teks deskriptif pada gambar.",
      "**E-E-A-T Signal**: Cantumkan profil penulis berpengalaman, studi kasus nyata, dan tanggal pembaruan konten agar dipercaya mesin pencari.",
      "**Permission-Based CRM**: Selalu kirim pesan berbasis persetujuan (*opt-in*) dengan segmen relevan untuk menjaga reputasi domain email & nomor WA Bisnis.",
    ],
    commonTraps2026: [
      "**Cannibalization Konten**: Membuat 5 artikel berbeda dengan topik hampir identik membuat halaman Anda saling bersaing di Google.",
      "**Broadcast CRM Tanpa Segmentasi**: Mengirim promo produk pemula ke pelanggan yang baru kemarin membeli produk lanjutan menurunkan kepercayaan brand.",
    ],
    templateTitle2026: "Checklist Audit On-Page SEO & Alur CRM 14 Hari Pelanggan Baru",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Checklist SEO Artikel Evergreen
[✓] Keyword utama di Title Tag (maks ~60 char), H1, URL slug, & 100 kata pertama
[✓] Subheading H2/H3 menjawab pertanyaan turunan pengguna secara tuntas
[✓] Internal link ke 2-3 halaman/kursus terkait + 1 CTA relevan

## 2. Alur CRM Onboarding & Retensi 14 Hari
- Hari 0 (+1 jam) : Selamat datang + tautan 1 langkah aksi pertama tercepat
- Hari 3           : Checklist / template gratis pelengkap agar makin terasa nilainya
- Hari 7           : Studi kasus nyata pengguna lain yang berhasil meraih hasil
- Hari 14          : Penawaran / pengingat lanjutan khusus segmen yang belum selesai`,
    stepByStepGuide2026: [
      "Kelompokkan 10 kata kunci target bisnis Anda berdasarkan Search Intent sebelum menulis konten.",
      "Terapkan checklist On-Page SEO + optimasi kecepatan mobile di seluruh halaman konten utama.",
      "Bangun 1 alur CRM otomatis 3-pesan (Welcome → Value/Edukasi → Action Trigger) bagi pengguna/pelanggan baru.",
    ],
  },

  fin_3: {
    deepCoreMarkdown: `### 📐 Financial Modeling 3-Statement, Budgeting Varians, & Evaluasi Proyek (NPV/IRR)
Financial Model yang andal menghubungkan **asumsi operasional** (*jumlah pelanggan × harga = pendapatan*) secara otomatis ke **Laba Rugi, Neraca, dan Arus Kas** sehingga manajemen bisa mensimulasikan skenario *Base, Bull, dan Bear*:

#### Kriteria Keputusan Investasi (*Capital Budgeting*)
| Metrik | Rumus / Definisi | Kaidah Keputusan | Kelebihan / Batasan |
|---|---|---|---|
| **NPV** (*Net Present Value*) | $\\sum \\frac{CF_t}{(1 + r)^t} - \\text{Investasi Awal}$ | Terima jika **NPV > 0** | Mengukur nilai tambah uang absolut; patokan utama paling akurat |
| **IRR** (*Internal Rate of Return*) | Tingkat diskonto $r$ yang membuat $\\text{NPV} = 0$ | Terima jika **IRR > WACC** | Mudah dipahami sebagai % return, tapi bias bila proyek berbeda skala |
| **Payback Period** | Waktu hingga arus kas kumulatif menutup modal awal | Makin cepat makin likuid | Mengabaikan arus kas *setelah* BEP & sering mengabaikan nilai waktu uang |`,
    caseStudy2026:
      "Pada evaluasi ekspansi gerai ritel & proyek energi terbarukan di Indonesia 2026, tim Corporate Finance menerapkan **Sensitivity Analysis (Tabel 2-Variabel di Excel)** untuk menguji apakah NPV proyek tetap positif jika biaya bahan baku naik +10% sekaligus okupansi turun -15%—melindungi perusahaan dari proyek optimis di atas kertas yang rapuh terhadap guncangan pasar.",
    cheatSheet2026: [
      "**Konvensi Warna Standar Financial Modeling**: **Biru** = Input Hardcode, **Hitam** = Rumus pada sheet yang sama, **Hijau** = Referensi dari sheet lain.",
      "**Balance Sheet Check (`Assets - (Liabilities + Equity) = 0`)**: Wajib ada di baris paling bawah Neraca proyeksi sebagai alarm otomatis jika model tidak seimbang.",
      "**NPV Selalu Mengalahkan IRR Jika Terjadi Konflik**: Untuk proyek *mutually exclusive* dengan ukuran investasi berbeda, pilih proyek ber-**NPV lebih besar**!",
    ],
    commonTraps2026: [
      "**Memasukkan Sunk Cost ke Perhitungan NPV**: Biaya riset tahun lalu yang sudah terlanjur keluar dan tidak dapat ditarik kembali tidak boleh dimasukkan ke arus kas keputusan proyek baru.",
      "**Hardcode Angka Asumsi di Tengah Rumus Panjang**: Menulis `=B12*1.15` di 20 sel menyulitkan simulasi skenario saat tingkat pertumbuhan berubah ke `12%`.",
    ],
    templateTitle2026: "Rumus Excel Financial Modeling & Kalkulasi NPV/IRR Otomatis",
    templateLanguage: "excel",
    workTemplate2026: `# Asumsi terpusat di B3 (WACC = 10%) dan arus kas tahun 0..5 di C10:H10 (C10 bernilai negatif modal awal)
=NPV(B3, D10:H10) + C10

=IRR(C10:H10)

# Balance Sheet Integrity Check (Harus 0 di semua kolom proyeksi)
=ROUND(Total_Assets - (Total_Liabilities + Total_Equity), 2)`,
    stepByStepGuide2026: [
      "Pisahkan seluruh angka asumsi pertumbuhan, margin, dan WACC ke blok Input berwarna biru sebelum menyusun rumus.",
      "Ingat aturan fungsi Excel `=NPV(rate, CF_Tahun1_dst) + Investasi_Tahun0`—jangan memasukkan Arus Kas Tahun 0 ke dalam argumen fungsi `NPV()` Excel!",
      "Tambahkan uji sensitivitas minimal 3 skenario (Pesimis, Dasar, Optimis) sebelum mempresentasikan kelayakan proyek.",
    ],
  },

  fin_4: {
    deepCoreMarkdown: `### 🏛️ Kepatuhan Pajak Usaha Indonesia & Pengendalian Internal Kas
Kesalahan pemotongan dan pelaporan pajak memicu denda sanksi administrasi yang menggerus laba perusahaan. Kenali 4 kewajiban utama korporasi Indonesia:

| Jenis Pajak | Objek Umum | Mekanisme & Tarif Acuan Umum |
|---|---|---|
| **PPN** | Penyerahan Barang/Jasa Kena Pajak oleh PKP | **PPN Terutang = PPN Keluaran − PPN Masukan dapat dikreditkan** |
| **PPh Pasal 21** | Gaji, tunjangan, honorarium pegawai/orang pribadi | Pemotongan oleh pemberi kerja tiap masa gaji sesuai TER / Pasal 17 |
| **PPh Pasal 23** | Jasa teknik, manajemen, konsultan, sewa non-tanah ke Badan | Umumnya **2% dari nilai bruto** jasa + wajib terbit **Bukti Potong Unifikasi** |
| **PPh Badan** | Laba fiskal tahunan perusahaan (*rekonsiliasi fiskal*) | Tarif umum PPh Badan (22%, dengan fasilitas diskon/UMKM sesuai syarat omzet UU HPP) |

#### Rekonsiliasi Fiskal: Laba Komersial vs Laba Fiskal
Tidak semua beban menurut akuntansi (PSAK) diakui sebagai pengurang pajak (*Deductible Expense*)—misalnya sanksi pajak atau kenikmatan tertentu di luar aturan pajak dikoreksi positif agar dasar perhitungan PPh Badan akurat.`,
    caseStudy2026:
      "Dalam implementasi sistem administrasi perpajakan terintegrasi (**Coretax DJP**) di Indonesia 2025–2026, keselarasan antara data faktur pajak elektronik (e-Faktur), Bukti Potong Unifikasi PPh 21/23, dan pembukuan akuntansi diperiksa secara real-time—sehingga staf Finance & Tax yang menguasai rekonsiliasi pembukuan–pajak sangat dicari oleh perusahaan besar.",
    cheatSheet2026: [
      "**PPN Bukan Pendapatan & Bukan Beban**: Bagi PKP, PPN Keluaran adalah utang titipan ke negara, dan PPN Masukan yang bisa dikreditkan adalah piutang/pengurang pajak.",
      "**Bedakan Objek PPh 21 vs PPh 23**: Jasa yang diberikan kepada **Orang Pribadi** dipotong PPh 21; jasa manajemen/teknik/konsultasi kepada **PT/CV/Badan** dipotong PPh 23 (2%).",
      "**Segregation of Duties**: Orang yang menyetujui vendor/pembayaran, orang yang memegang token transfer bank, dan orang yang melakukan rekonsiliasi bank bulanan harus terpisah.",
    ],
    commonTraps2026: [
      "**Menghitung PPh 23 Dari Nilai Termasuk PPN**: Dasar pengenaan pemotongan PPh Pasal 23 adalah **DPP / nilai bruto sebelum PPN**.",
      "**Mengakui Denda Keterlambatan Pajak Sebagai Pengurang PPh Badan**: Dalam koreksi fiskal, sanksi administrasi pajak adalah **Non-Deductible Expense**.",
    ],
    templateTitle2026: "Checklist Penutupan Buku Bulanan & Kepatuhan Pajak Perusahaan (Month-End)",
    templateLanguage: "markdown",
    workTemplate2026: `## Checklist Month-End Closing & Tax Compliance
[ ] 1. Rekonsiliasi Bank & Kas Kecil (Cocokkan mutasi rekening koran vs buku besar)
[ ] 2. Verifikasi Dokumen Pendukung (Invoice, PO, BAST) sebelum akrual beban
[ ] 3. Rekonsiliasi PPN Keluaran vs PPN Masukan & Faktur Pajak Masa berjalan
[ ] 4. Hitung & Potong PPh 21 Karyawan serta PPh 23 Jasa Vendor -> Terbit Bukti Potong
[ ] 5. Review Daftar Umur Piutang (AR Aging > 60 hari) & Utang Jatuh Tempo`,
    stepByStepGuide2026: [
      "Selalu pisahkan pencatatan PPN dari akun pendapatan/beban di jurnal umum akuntansi.",
      "Periksa NPWP vendor sebelum membayar jasa agar tarif pemotongan PPh 23 dan bukti potongnya sah.",
      "Jalankan rekonsiliasi bank dan *AR/AP Aging* secara disiplin setiap akhir bulan sebelum tutup buku.",
    ],
  },

  adm_3: {
    deepCoreMarkdown: `### ⚙️ Otomasi Data dengan Power Query, Data Validation, & Standar Laporan Cetak
Ketika laporan harian membutuhkan langkah berulang (*hapus 3 baris judul atas, pecah kolom kode cabang, ubah teks ke tanggal, gabung 12 file bulanan*), **Power Query** menggantikan kerja manual 1 jam menjadi **1 detik klik Refresh**:

| Kebutuhan Operasional | Fitur Excel Terbaik | Dampak Nyata |
|---|---|---|
| **Gabung Banyak CSV / Bersihkan Kolom Rutin** | **Power Query** (*Data → Get Data*) | Sekali atur langkah, otomatis terulang tiap file baru masuk folder |
| **Cegah Salah Ketik Status/Kategori** | **Data Validation** (*List Dropdown*) | Nol kesalahan ketik pada input tim operasional |
| **Sorot Jatuh Tempo / Stok Menipis Otomatis** | **Conditional Formatting** berbasis rumus | Manajemen langsung melihat item kritis warna merah |
| **Cetak Laporan Multi-Halaman Rapi** | **Print Titles** + *Fit All Columns on 1 Page* | Header kolom berulang otomatis di tiap halaman PDF |`,
    caseStudy2026:
      "Pada bagian Operational Admin perusahaan logistik nasional 2026, admin cabang sebelumnya menghabiskan **4 jam setiap Senin pagi** menyatukan 15 file CSV resi pengiriman dan merapikan format kota secara manual. Dengan menyambungkan **Power Query (From Folder)** + **Pivot Dashboard**, waktu rekap mingguan menyusut menjadi **3 menit tanpa salah satu digit pun**.",
    cheatSheet2026: [
      "**Data Validation Dynamic List**: Arahkan sumber Dropdown ke sebuah kolom di Excel Table (`Ctrl+T`) agar penambahan item baru otomatis muncul di seluruh dropdown.",
      "**Jangan Pernah Merge Cells di Area Data**: `Merge & Center` merusak sort, filter, Pivot Table, dan Power Query! Gunakan *Center Across Selection* jika hanya untuk tampilan judul.",
      "**Selalu Kunci Sheet Formula Saat Dibagikan ke Tim**: Gunakan *Protect Sheet* (izinkan input hanya pada sel input berwarna lembut) agar rumus `XLOOKUP`/`SUMIFS` tidak terhapus oleh rekan.",
    ],
    commonTraps2026: [
      "**Menggunakan `Merge Cells` pada Tabel Input**: Menyebabkan error saat menyortir data dan gagal saat disalin ke rumus.",
      "**Menyimpan Tanggal Sebagai Teks (`'29/11/2026`)**: Pivot Table tidak bisa mengelompokkan per bulan/kuartal bila kolom tanggal masih bertipe teks—ubah tipe ke *Date* di Power Query!",
    ],
    templateTitle2026: "Checklist Kualitas Workbook Excel Siap Serah Terima & Cetak PDF",
    templateLanguage: "markdown",
    workTemplate2026: `[✓] Bebas sel ter-merge di area data tabel (gunakan Ctrl + T Table)
[✓] Kolom status/kategori memakai Data Validation Dropdown dari sheet Referensi
[✓] Conditional Formatting menyorot tanggal jatuh tempo <= 7 hari atau nilai error
[✓] Print Titles (Rows to repeat at top) aktif + Page Break Preview rapi tanpa kolom terpotong`,
    stepByStepGuide2026: [
      "Ubah semua sumber daftar dropdown ke sheet `Ref` tersendiri memakai Excel Table dan Data Validation.",
      "Gunakan Power Query untuk membersihkan format tanggal, spasi, dan menggabungkan file laporan berkala.",
      "Selalu cek *Print Preview (Ctrl + P)* dan aktifkan *Rows to repeat at top* sebelum mengekspor PDF untuk pimpinan.",
    ],
  },

  adm_4: {
    deepCoreMarkdown: `### 🗂️ Tata Kelola Arsip Digital, MoM Actionable, & Otomasi Google Workspace
Di organisasi berkecepatan tinggi, biaya tersembunyi terbesar di bagian administrasi adalah **mencari file hilang** dan **rapat tanpa tindak lanjut**:

1. **Sistem Penamaan & Struktur Arsip Cloud (Zero-Chaos)**:
   - Terapkan standar penamaan universal: \`YYYY-MM-DD_Kategori_PihakTerkait_NomorDokumen_vN\`.
   - Pisahkan folder berdasarkan siklus kerja: \`01_Inbox_Masuk\`, \`02_Proses_Berjalan\`, \`03_Arsip_Final_Terkunci\`.
2. **Menulis Notulen Rapat (MoM) yang Menggerakkan Eksekusi**:
   - Ringkas dalam **3 bagian**: *(a) Keputusan Final*, *(b) Tabel Action Items (Tugas | PIC | Deadline | Status)*, *(c) Isu Terbuka/Parkir*—dikirim maksimal 24 jam setelah rapat selesai.
3. **Kolaborasi Google Sheets Lintas Tim**: Gunakan \`IMPORTRANGE\` untuk menarik data real-time dari sheet cabang dan \`QUERY()\` untuk memfilter ringkasan tanpa mengganggu staf yang sedang menginput.`,
    caseStudy2026:
      "Saat audit ISO dan pelaporan proyek mitra di perusahaan Indonesia 2026, tim administrasi yang menerapkan **konvensi nama file ISO `YYYY-MM-DD_...`** serta sentralisasi **Action Item Tracker di Google Sheets** berhasil memangkas waktu pencarian kontrak vendor dari rata-rata 20 menit menjadi di bawah 15 detik.",
    cheatSheet2026: [
      "**Format Tanggal ISO di Awal Nama File (`YYYY-MM-DD`)**: Menjamin file tersortir otomatis dari terlama ke terbaru tanpa memedulikan kapan file diunduh.",
      "**Hindari Kata 'FINAL_v2_RevisiBanget'**: Gunakan penomoran versi jelas (`v0.1` untuk draf, `v1.0` untuk dokumen sah disetujui).",
      "**Kirim MoM Maksimal Dalam 24 Jam**: Ketika memori peserta masih segar, persentase tugas selesai naik drastis.",
    ],
    commonTraps2026: [
      "**Memberikan Hak Akses 'Anyone with the link can Edit'**: Berisiko menghapus data penting atau membocorkan dokumen rahasia perusahaan; gunakan izin berbasis email spesifik & prinsip *Viewer/Commenter* untuk pihak eksternal.",
      "**Notulen Berbentuk Cerita Panjang Tanpa PIC & Deadline**: Tugas menguap karena tidak ada satu pun yang merasa ditunjuk.",
    ],
    templateTitle2026: "Template Minutes of Meeting (MoM) & Action Items + Rumus Google Sheets",
    templateLanguage: "markdown",
    workTemplate2026: `# NOTULEN RAPAT (MoM)
- **Topik / Proyek**: [Evaluasi Kesiapan Onboarding Mitra Q4]
- **Tanggal & PIC** : 01 Des 2026 | Notulis: [Nama]

## 1. Keputusan Utama yang Disepakati
1. Peluncuran portal mitra dijadwalkan Senin, 8 Desember 2026 pukul 09.00 WIB.

## 2. Daftar Tindak Lanjut (Action Items)
| No | Tugas Konkret | PIC | Tenggat | Status |
|---|---|---|---|---|
| 1 | Kirim paket dokumen kontrak v1.0 ke legal | Dina | 03 Des 2026 | In Progress |
| 2 | Siapkan sheet rekap cabang via IMPORTRANGE | Budi | 04 Des 2026 | Todo |

## Rumus Rekap Cabang di Google Sheets:
\`=QUERY(IMPORTRANGE("URL_SHEET_CABANG", "Data!A1:E500"), "SELECT Col1, SUM(Col4) WHERE Col5 = 'Lunas' GROUP BY Col1", 1)\``,
    stepByStepGuide2026: [
      "Standarkan seluruh nama file proyek berjalan dengan format `YYYY-MM-DD_Kategori_Subjek_v1`.",
      "Gunakan template MoM 2-bagian (Keputusan + Tabel PIC/Deadline) dan bagikan dalam <24 jam setelah rapat berakhir.",
      "Atur izin akses folder cloud berdasarkan peran (Viewer vs Editor) untuk melindungi integritas arsip.",
    ],
  },

  ai_4: {
    deepCoreMarkdown: `### 🤖 Membangun AI Agent Andal: Tool Calling, Workflow Deterministik, & Guardrails
Merancang fitur AI yang benar-benar layak masuk produksi berarti memadukan kemampuan bahasa LLM dengan **kontrol rekayasa perangkat lunak yang ketat**:

1. **Anatomi Function / Tool Calling**:
   - Developer mendefinisikan daftar tool eksplisit lengkap dengan skema JSON parameter (mis. \`lookupCertificate(certCode: string)\`).
   - Model memilih tool & argumen JSON → **Backend Anda memverifikasi izin user dan mengeksekusi fungsi secara deterministik** → Hasil dikembalikan ke model untuk dirangkum dengan akurat.
2. **Workflow Deterministik vs Autonomous Loop**:
   - Gunakan **Workflow berurutan** saat langkahnya sudah pasti (lebih cepat, murah, 100% bisa diprediksi).
   - Gunakan **Agentic Loop** hanya saat jumlah langkah bergantung pada input dinamis, DAN **wajib batasi \`maxSteps\` (mis. max 5 langkah), timeout, serta budget token**.`,
    caseStudy2026:
      "Dalam asisten karier & HRD platform Indonesia 2026, alih-alih membiarkan LLM menebak kecocokan kandidat dari ingatan, arsitektur modern menggunakan **Tool Calling ke query PostgreSQL nyata** (`getVerifiedLabs()`, `getCandidateCertificates()`) sehingga setiap rekomendasi karier dan skor keahlian selalu berdasar bukti terverifikasi di database.",
    cheatSheet2026: [
      "**Prinsip Minimalisasi Privilege pada Tool**: Agen asisten siswa tidak boleh pernah diberi tool untuk mengakses/menghapus data user lain.",
      "**Selalu Validasi Argumen Tool di Server**: Anggap argumen JSON yang dihasilkan LLM seperti input user dari browser—wajib disanitasi dan dicek otorisasinya sebelum menyentuh DB.",
      "**Catat Telemetry Per Tool Call**: Simpan durasi, status sukses/gagal, dan token terpakai agar mudah mengoptimalkan biaya dan reliabilitas agen.",
    ],
    commonTraps2026: [
      "**Memberikan 25 Tool Sekaligus ke 1 Agen**: Kebingungan memilih tool memicu halusinasi argumen; pecah menjadi sub-agen atau workflow spesifik berisi 3–6 tool tajam.",
      "**Tanpa `maxSteps` & Circuit Breaker**: Tool eksternal yang melempar error dapat membuat agen mengulang panggilan tanpa batas.",
    ],
    templateTitle2026: "Pola Deklarasi Tool Aman + Guarded Execution Loop (TypeScript)",
    templateLanguage: "ts",
    workTemplate2026: `const MAX_AGENT_STEPS = 4;

async function runGuardedTool(userId: string, toolName: string, args: Record<string, unknown>) {
  if (toolName === "getMyCertificates") {
    // Selalu gunakan userId terautentikasi dari server, bukan dari argumen LLM!
    return db.select().from(certificates).where(eq(certificates.userId, Number(userId)));
  }
  throw new Error(\`Tool '\${toolName}' tidak diizinkan.\`);
}

// Guardrail loop: paksa berhenti jika melewati MAX_AGENT_STEPS atau timeout`,
    stepByStepGuide2026: [
      "Audit kebutuhan produk Anda: gunakan workflow deterministik dulu sebelum memilih autonomous multi-step agent.",
      "Tulis deskripsi fungsi & parameter `responseSchema` yang sangat jelas agar LLM jarang salah format argumen.",
      "Kunci identitas pengguna (`req.userId`) dari token autentikasi server—jangan pernah mempercayakan ID pengguna dari parameter yang diisi LLM.",
    ],
  },

  pm_4: {
    deepCoreMarkdown: `### 💎 Strategi Monetisasi Produk, Leading vs Lagging Indicators, & Stakeholder Alignment
Menjadi Product Manager yang dipercaya jajaran eksekutif berarti mampu menghubungkan **pengalaman pengguna** dengan **keberlanjutan ekonomi produk** serta menyelaraskan prioritas lintas divisi:

1. **Value Metric & Model Monetisasi**:
   - Pilih model harga sesuai momen pengguna merasakan nilai (*Free for Learners + B2B Recruiter/Sponsor*, *Freemium Usage-Tiered*, atau *Enterprise Seat*).
   - Jangan menutup gerbang fitur aktivasi utama (*Aha! Moment*) di balik paywall sejak detik pertama jika mengandalkan pertumbuhan organik.
2. **Leading vs Lagging Indicators**:
   - **Leading** (mis. *Activation Rate H+1*, *Lab Completion Rate*, *Invitation Response Rate*): bergerak cepat sehingga tim bisa bereksperimen tiap sprint.
   - **Lagging** (mis. *MRR, Churn Bulanan, Hired Rate*): mencerminkan hasil kumulatif beberapa minggu/bulan kemudian.
3. **Stakeholder Management Tanpa Gesekan**: Selalu bawa **bukti data + 2 opsi trade-off** (dampak scope/waktu) ketika menerima permintaan mendadak lintas divisi.`,
    caseStudy2026:
      "Banyak platform karier dan SaaS Indonesia 2026 berhasil tumbuh 3x lebih cepat setelah mengadopsi strategi **B2B2C**: membebaskan 100% akses belajar dan sertifikasi bagi talenta muda (menumbuhkan basis talenta terverifikasi besar), lalu memonetisasi paket **Talent Pipeline & Employer Branding ke Perusahaan Mitra HRD**.",
    cheatSheet2026: [
      "**Jangan Bilang 'Tidak' Tanpa Data & Alternatif**: Gunakan kalimat: *'Untuk merilis fitur A minggu ini, kapasitas tim mengharuskan kita menunda inisiatif B sebesar 1 sprint. Mana yang dampaknya lebih krusial kuartal ini?'*",
      "**Komunikasikan Outcome, Bukan Sekadar Daftar Tiket Selesai**: Di *Sprint Review*, tunjukkan pergerakan metrik dan rekaman demo nyata bagi pengguna.",
      "**Willingness-to-Pay Test Sebelum Bangun Paket Harga Baru**: Uji minat harga lewat wawancara dan *fake-door / waitlist landing page* sebelum membangun sistem billing kompleks.",
    ],
    commonTraps2026: [
      "**Menurunkan Harga Terus-Menerus Tanpa Memperbaiki Persepsi Nilai**: Diskon permanen melatih pelanggan menunda beli dan menghancurkan margin.",
      "**Hanya Memantau Lagging Indicator (Pendapatan Akhir Bulan)**: Terlambat 30–60 hari untuk menyelamatkan penurunan kualitas onboarding hari ini.",
    ],
    templateTitle2026: "Template Stakeholder Trade-Off Memo & Dashboard Leading/Lagging KPI",
    templateLanguage: "markdown",
    workTemplate2026: `## Memo Penyelarasan Prioritas Stakeholder
- **Permintaan Masuk** : Tambah integrasi ekspor X dari Tim Sales
- **Dampak Kapasitas** : Membutuhkan 1,5 minggu dari 1 Frontend + 1 Backend Engineer
- **Opsi Trade-Off**   :
  - Opsi A (Rekomendasi): Selesaikan perbaikan stabilitas onboarding (Q3 NSM) dulu, ekspor X masuk Sprint berikutnya.
  - Opsi B: Dahulukan ekspor X sekarang, rilis modul analitik HRD bergeser +2 minggu.

## Peta Indikator Produk
- Leading Indicator : % User baru menyelesaikan Kuis/Lab pertama dalam 24 jam
- Lagging Indicator : Net Retention 60 Hari & Jumlah Kandidat Direkrut Mitra`,
    stepByStepGuide2026: [
      "Petakan masing-masing 2 Leading Indicator dan 2 Lagging Indicator untuk area produk yang Anda kelola.",
      "Evaluasi posisi monetisasi produk Anda: pastikan nilai inti pertama terasa mulus sebelum penawaran berbayar/B2B muncul.",
      "Gunakan memo trade-off 2-opsi setiap kali ada perubahan prioritas mendadak dari manajemen atau divisi bisnis.",
    ],
  },

  dev_4: {
    deepCoreMarkdown: `### 🚀 CI/CD Pipeline Otomatis, Manajemen Secrets, & Zero-Downtime Deployment
Tujuan utama **DevOps modern** adalah membuat deployment menjadi aktivitas rutin yang **membosankan, cepat, dan aman dilakukan berkali-kali dalam sehari**:

| Tahap Pipeline CI/CD | Pemeriksaan Otomatis | Manfaat Kunci |
|---|---|---|
| **1. Deterministic Install** | \`npm ci\` (mengikuti lockfile persis) | Build konsisten di laptop maupun runner CI |
| **2. Static Quality Gate** | \`tsc --noEmit\` (lint/typecheck) + secret scanner | Menangkap error tipe & bocoran API key dalam <15 detik |
| **3. Automated Test Gate** | \`vitest run\` (unit + integration supertest) | Memastikan logika bisnis & auth tidak mengalami regresi |
| **4. Production Build & Deploy** | Build Docker / bundle → Canary/Rolling rollout + health check | Zero downtime; rollback instan jika health check gagal |

#### 3 Aturan Mutlak Manajemen Secrets
1. Jangan pernah menaruh secrets di kode sumber atau Docker image layer.
2. Pisahkan kredensial **Development, Staging, dan Production** sepenuhnya.
3. Rotasi secret segera begitu terdeteksi pernah tersimpan di riwayat Git.`,
    caseStudy2026:
      "Tim engineering skala produksi di Indonesia 2026 menerapkan **Branch Protection + Required Status Checks di GitHub Actions** (`lint → test → build`). Tidak ada kode yang bisa di-merge ke `main` apabila salah satu test keamanan atau transaksi database gagal—menghilangkan insiden Friday deployment crash yang dulu sering terjadi saat deploy manual.",
    cheatSheet2026: [
      "**Selalu Pakai `npm ci` di CI, Bukan `npm install`**: `npm ci` gagal jika `package-lock.json` tidak sinkron dan membersihkan `node_modules` dari sisa build kotor.",
      "**Pin SHA / Versi Action Pihak Ketiga**: Di GitHub Actions gunakan versi mayor/commit tepercaya (`actions/checkout@v4`) dan izin `GITHUB_TOKEN` seminimal mungkin.",
      "**Siapkan Skrip Rollback Cepat**: Deployment modern harus bisa kembali ke revisi stabil sebelumnya dalam <2 menit saat alert 5xx menyala.",
    ],
    commonTraps2026: [
      "**Menambahkan `.env` ke `.gitignore` Setelah Terlanjur Pernah Ter-Push**: Riwayat commit lama tetap menyimpan nilai secret secara permanen; Anda **WAJIB me-revoke & mengganti secret** di provider.",
      "**Database Migration yang Merusak Backward-Compatibility**: Menghapus kolom lama di saat versi aplikasi lama masih berjalan selama rolling deploy menyebabkan error 500; terapkan pola *Expand-and-Contract*.",
    ],
    templateTitle2026: "Workflow GitHub Actions CI Quality Gate (Lint + Test + Build)",
    templateLanguage: "yaml",
    workTemplate2026: `name: Production CI Gate
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build`,
    stepByStepGuide2026: [
      "Aktifkan workflow CI minimal berisi `npm ci → lint → test → build` pada setiap Pull Request menuju `main`.",
      "Pastikan secret produksi hanya disimpan di Environment Secret Manager / Cloud Run Secrets, bukan file repositori.",
      "Terapkan strategi migrasi skema database idempoten (`ADD COLUMN IF NOT EXISTS`) agar rolling update berjalan tanpa downtime.",
    ],
  },
};
