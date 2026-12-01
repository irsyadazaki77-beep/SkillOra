/**
 * Supplemental HOTS quiz questions for existing lessons that previously had only 1–2 questions,
 * guaranteeing EVERY SINGLE ONE of all 66 lessons across 16 courses has >= 3 high-signal questions
 * (which also enables >= 2 inline knowledge checks and richer flashcards automatically).
 */
export const LESSON_EXTRA_QUESTIONS: Record<
  string,
  Array<{
    id: string;
    text: string;
    options: string[];
    answerIndex: number;
    explanation: string;
    competencyTag: string;
  }>
> = {
  int_3: [
    {
      id: "int_3_q3",
      text: "Kapan waktu paling ideal mengirim email ucapan terima kasih (Thank-You Note) pasca wawancara kerja HR atau User?",
      options: [
        "Dalam 24 jam setelah wawancara dengan merangkum 1 poin diskusi relevan dan menegaskan kembali minat pada peran tersebut",
        "Dua minggu kemudian setelah batas pengumuman lewat",
        "Lima menit sebelum wawancara dimulai",
        "Tidak perlu mengirim follow-up karena dianggap mengganggu",
      ],
      answerIndex: 0,
      explanation: "Thank-you email singkat dalam 24 jam menunjukkan profesionalisme komunikasi dan menjaga kesan positif di benak panel pewawancara.",
      competencyTag: "Follow-Up & Etika",
    },
  ],
  sjt_2: [
    {
      id: "sjt_2_q3",
      text: "Dalam Matriks Eisenhower, tugas seperti 'menyusun dokumentasi SOP tim dan mengotomatisasi laporan mingguan' termasuk ke dalam kuadran mana?",
      options: [
        "Kuadran 2 (Penting tetapi Tidak Mendesak) — wajib dijadwalkan blok waktu rutin agar mencegah krisis berulang",
        "Kuadran 1 (Mendesak dan Penting)",
        "Kuadran 4 (Tidak Mendesak dan Tidak Penting) — sebaiknya dihapus",
        "Kuadran 3 (Mendesak tetapi Tidak Penting)",
      ],
      answerIndex: 0,
      explanation: "Investasi pada Kuadran 2 (dokumentasi, otomasi, peningkatan skill) adalah pembeda profesional berkinerja tinggi karena mencegah banyak masalah berubah menjadi krisis Q1.",
      competencyTag: "Manajemen Prioritas",
    },
  ],
  eng_2: [
    {
      id: "eng_2_q3",
      text: "Choose the grammatically correct closing sentence for a formal business email:",
      options: [
        "\"I look forward to hearing from you soon.\"",
        "\"I look forward to hear from you soon.\"",
        "\"I am looking forward hear from you.\"",
        "\"Thank you before for your reply.\"",
      ],
      answerIndex: 0,
      explanation: "Frasa 'look forward to' menggunakan preposisi 'to', sehingga wajib diikuti Gerund (V-ing: 'hearing') atau kata benda.",
      competencyTag: "Workplace Grammar",
    },
  ],
  eng_3: [
    {
      id: "eng_3_q3",
      text: "Which slide title follows best-practice executive data storytelling?",
      options: [
        "\"Mobile Checkout Conversion Rose 22% After Reducing Form Fields\"",
        "\"Checkout Data Q3\"",
        "\"Chart 4\"",
        "\"Misc Analytics Updates\"",
      ],
      answerIndex: 0,
      explanation: "Judul slide berbasis kesimpulan (Action Title) membuat eksekutif langsung memahami pesan utama dalam 3 detik bahkan sebelum membaca detail grafik.",
      competencyTag: "Business Presentation",
    },
  ],
  t2: [
    {
      id: "t2_q3",
      text: "Mengapa penulisan class dinamis seperti `bg-${color}-600` berbahaya saat membangun produksi dengan Tailwind CSS?",
      options: [
        "Scanner statis Tailwind tidak dapat mendeteksi nama class utuh sehingga CSS untuk warna tersebut tidak dibundel ke file produksi",
        "Browser tidak mendukung tanda hubung pada nama class",
        "Tailwind hanya mendukung maksimal 2 warna per proyek",
        "Membuat TypeScript otomatis berubah menjadi JavaScript",
      ],
      answerIndex: 0,
      explanation: "Tailwind memindai string class lengkap saat build time. Selalu petakan varian ke string class utuh melalui objek kamus (`Record<Variant, string>`).",
      competencyTag: "Tailwind CSS",
    },
  ],
  t4: [
    {
      id: "t4_q3",
      text: "Apa manfaat utama menonaktifkan tombol submit menggunakan state `isSubmitting` (dan meresetnya di blok `finally`) saat mengirim form ke API?",
      options: [
        "Mencegah double-submit transaksi/lamaran saat koneksi lambat dan menjamin tombol kembali aktif walau request gagal",
        "Membuat API backend tidak memerlukan validasi lagi",
        "Menghapus seluruh isi input sebelum request selesai",
        "Mempercepat kecepatan internet pengguna secara otomatis",
      ],
      answerIndex: 0,
      explanation: "Kombinasi `disabled={isSubmitting}` dan `finally { setIsSubmitting(false) }` menjaga UX responsif sekaligus mencegah request duplikat.",
      competencyTag: "Form Handling",
    },
  ],
  g1: [
    {
      id: "g1_q3",
      text: "Ketika klien mengirim payload JSON yang tidak lengkap ke endpoint `POST /api/v1/orders`, kode status HTTP RESTful yang paling tepat adalah...",
      options: [
        "400 Bad Request dengan pesan validasi terstruktur",
        "200 OK dengan field `error` tersembunyi",
        "500 Internal Server Error agar terlihat serius",
        "301 Moved Permanently",
      ],
      answerIndex: 0,
      explanation: "Kesalahan input dari sisi klien (client error) wajib mengembalikan HTTP 400/422 agar klien dan sistem monitoring dapat membedakannya dari crash server (500).",
      competencyTag: "RESTful API Design",
    },
  ],
  g2: [
    {
      id: "g2_q3",
      text: "Apa risiko fatal menggunakan `jwt.decode(token)` tanpa `jwt.verify(token, secret)` pada middleware autentikasi?",
      options: [
        "Tanda tangan kriptografis tidak diperiksa sehingga penyerang bisa memalsukan payload `{ role: 'admin' }` dengan mudah",
        "Token akan otomatis terhapus dari browser pengguna",
        "Server membutuhkan RAM 10 kali lebih besar",
        "Endpoint tidak bisa mengembalikan format JSON",
      ],
      answerIndex: 0,
      explanation: "Payload JWT hanyalah Base64URL biasa. Hanya `jwt.verify()` (atau Firebase `verifyIdToken()`) yang menjamin keaslian dan masa berlaku token.",
      competencyTag: "JWT & Security",
    },
  ],
  node_3: [
    {
      id: "node_3_q3",
      text: "Apa yang wajib diperiksa oleh endpoint `/api/health` (readiness probe) di server produksi Node.js?",
      options: [
        "Konektivitas dependensi kritis seperti ping ringan ke PostgreSQL (`SELECT 1`), dan mengembalikan 503 jika gagal",
        "Menampilkan seluruh isi file `.env` agar mudah dicek DevOps",
        "Selalu mengembalikan `200 OK` statis walau database sedang mati",
        "Menghapus seluruh tabel cache setiap kali dipanggil",
      ],
      answerIndex: 0,
      explanation: "Readiness probe yang memverifikasi koneksi database mencegah load balancer mengarahkan trafik ke instance yang tidak sehat.",
      competencyTag: "Observability & SRE",
    },
  ],
  data_2: [
    {
      id: "data_2_q3",
      text: "Mengapa menulis `WHERE YEAR(created_at) = 2026` di SQL sering menyebabkan performa query jauh lebih lambat dibanding `WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'`?",
      options: [
        "Membungkus kolom terindeks dengan fungsi membuat database tidak bisa memanfaatkan B-Tree Index (non-SARGable) sehingga memaksa Full Table Scan",
        "Fungsi `YEAR()` tidak mendukung tahun 2026",
        "Operator `>=` tidak bekerja pada tipe data timestamp",
        "Query rentang tanggal selalu mengembalikan hasil duplikat",
      ],
      answerIndex: 0,
      explanation: "Menjaga kolom tetap murni di sisi kiri operator (SARGable predicate) memungkinkan optimizer database melakukan Index Range Scan super cepat.",
      competencyTag: "SQL Optimization",
    },
  ],
  data_3: [
    {
      id: "data_3_q2",
      text: "Pada sebuah A/B Test dengan pembagian target 50/50, laporan hari pertama menunjukkan Group A mendapat 54.000 user dan Group B 46.000 user. Temuan ini disebut...",
      options: [
        "Sample Ratio Mismatch (SRM) — menandakan ada bug assignment/tracking sehingga hasil eksperimen tidak valid sebelum diperbaiki",
        "Statistical Power sempurna sehingga tes bisa langsung dihentikan",
        "Bukti bahwa Group A pasti lebih disukai pengguna",
        "Efek normal yang tidak perlu diselidiki",
      ],
      answerIndex: 0,
      explanation: "SRM adalah indikator bias sistematis pada pembagian trafik eksperimen. Keputusan bisnis tidak boleh diambil dari eksperimen yang gagal SRM check.",
      competencyTag: "A/B Testing",
    },
    {
      id: "data_3_q3",
      text: "Sebuah eksperimen diskon besar menaikkan Conversion Rate +18% (p < 0,01), tetapi Guardrail Metric menunjukkan Gross Margin turun -25% menjadi negatif. Keputusan terbaik adalah...",
      options: [
        "Tidak langsung merilis (Hold/Iterate): evaluasi ulang skema diskon karena melanggar Guardrail profitabilitas bisnis",
        "Langsung merilis 100% karena Primary Metric naik signifikan secara statistik",
        "Menghapus Guardrail Metric dari laporan agar hasil terlihat sukses",
        "Mengubah nilai alpha menjadi 0,50",
      ],
      answerIndex: 0,
      explanation: "Guardrail Metrics ada untuk melindungi kesehatan jangka panjang bisnis (margin, latensi, retensi). Kenaikan metrik primer yang merusak guardrail bukan kemenangan nyata.",
      competencyTag: "Data Storytelling",
    },
  ],
  u1: [
    {
      id: "u1_q3",
      text: "Menurut Hukum Fitts (Fitts's Law) pada antarmuka mobile, bagaimana penempatan dan ukuran tombol CTA utama yang paling ergonomis?",
      options: [
        "Ukuran area sentuh minimal 44×44px dan ditempatkan di area jangkauan ibu jari (thumb zone) bagian bawah layar",
        "Ukuran 16×16px di pojok kiri atas layar agar hemat ruang",
        "Menyembunyikan tombol CTA di dalam menu hamburger 3 tingkat",
        "Membuat 5 tombol CTA berukuran identik berdempetan tanpa jarak",
      ],
      answerIndex: 0,
      explanation: "Target yang lebih besar dan lebih dekat dengan posisi alami ibu jari mengurangi waktu tempuh dan tingkat salah klik secara signifikan.",
      competencyTag: "UI/UX Principles",
    },
  ],
  uiux_2: [
    {
      id: "uiux_2_q3",
      text: "Mengapa indikator error pada form sebaiknya tidak hanya berupa perubahan warna border menjadi merah saja?",
      options: [
        "Pengguna dengan buta warna (color blindness) sulit membedakan warna saja; wajib didampingi ikon dan pesan teks error yang jelas (WCAG AA)",
        "Browser mobile tidak mendukung border berwarna merah",
        "Teks error memperlambat kecepatan rendering GPU",
        "Warna merah hanya boleh digunakan untuk tombol checkout",
      ],
      answerIndex: 0,
      explanation: "Prinsip WCAG 1.4.1 (Use of Color) mensyaratkan informasi penting tidak boleh disampaikan hanya lewat warna semata.",
      competencyTag: "Accessibility WCAG",
    },
  ],
  dm1: [
    {
      id: "dm1_q3",
      text: "Kampanye iklan Anda mencatat CTR sangat tinggi (3,4%) dan CPC murah, tetapi Conversion Rate (CVR) di website sangat rendah (0,2%). Titik perbaikan paling prioritas adalah...",
      options: [
        "Mengaudit kecepatan, relevansi penawaran, bukti sosial, dan kemudahan checkout pada Landing Page (bukan mengganti seluruh materi iklan)",
        "Menambah anggaran iklan 3x lipat agar klik makin banyak",
        "Menghapus tombol beli di Landing Page",
        "Mempersempit target iklan hanya ke 1 kecamatan",
      ],
      answerIndex: 0,
      explanation: "CTR tinggi membuktikan iklan berhasil menarik minat; CVR rendah menandakan friksi atau ketidaksesuaian ekspektasi terjadi setelah pengguna tiba di Landing Page.",
      competencyTag: "Funnel Diagnostics",
    },
  ],
  mkt_2: [
    {
      id: "mkt_2_q3",
      text: "Produk Anda dijual Rp200.000 dengan total HPP + biaya admin platform + kemasan sebesar Rp120.000 (Gross Margin 40%). Berapakah ROAS Breakeven minimal agar iklan tidak rugi?",
      options: [
        "2,5x (dihitung dari 1 / 0,40)",
        "1,5x",
        "4,0x",
        "1,0x",
      ],
      answerIndex: 0,
      explanation: "ROAS Breakeven = 1 / Gross Margin = 1 / 0,40 = 2,5x. Jika ROAS di bawah 2,5x, biaya iklan melebihi laba kotor per pesanan.",
      competencyTag: "Unit Economics",
    },
  ],
  fa1: [
    {
      id: "fa1_q2",
      text: "Perusahaan menerima pembayaran uang muka Rp60 juta dari klien untuk proyek perangkat lunak yang baru akan dikerjakan bulan depan. Pencatatan yang tepat sesuai prinsip akrual adalah...",
      options: [
        "Debit Kas Rp60 juta; Kredit Pendapatan Diterima di Muka / Unearned Revenue (Liabilitas) Rp60 juta",
        "Debit Kas Rp60 juta; Kredit Pendapatan Jasa Rp60 juta langsung saat itu juga",
        "Debit Piutang Rp60 juta; Kredit Modal Rp60 juta",
        "Tidak dicatat sampai proyek selesai tahun depan",
      ],
      answerIndex: 0,
      explanation: "Berdasarkan prinsip akrual (PSAK 72 / IFRS 15), pendapatan baru diakui ketika kewajiban pelaksanaan jasa telah dipenuhi; uang muka adalah liabilitas.",
      competencyTag: "Akuntansi Akrual",
    },
    {
      id: "fa1_q3",
      text: "Perusahaan membeli mesin produksi secara tunai senilai Rp300 juta. Bagaimana dampak langsung transaksi ini terhadap Persamaan Dasar Akuntansi pada tanggal pembelian?",
      options: [
        "Total Aset tetap (Kas turun Rp300 juta, Aset Tetap naik Rp300 juta); Liabilitas dan Ekuitas tidak berubah",
        "Total Aset turun Rp300 juta dan Laba Bersih langsung turun Rp300 juta",
        "Liabilitas naik Rp300 juta",
        "Ekuitas naik Rp300 juta",
      ],
      answerIndex: 0,
      explanation: "Pembelian aset tetap tunai hanyalah pertukaran antar pos Aset (Kas → Aset Tetap). Bebannya diakui bertahap melalui penyusutan (depresiasi) selama umur manfaat.",
      competencyTag: "Persamaan Akuntansi",
    },
  ],
  fin_2: [
    {
      id: "fin_2_q3",
      text: "Apa arti kondisi ketika Laba Bersih perusahaan tumbuh +30% selama 3 kuartal berturut-turut, namun Arus Kas Operasi (CFO) selalu negatif dan piutang membengkak?",
      options: [
        "Sinyal peringatan (red flag) kualitas laba rendah dan risiko krisis likuiditas akibat penjualan kredit sulit tertagih",
        "Perusahaan sangat sehat dan memiliki kas berlebih",
        "Depresiasi aset perusahaan terlalu kecil",
        "Perusahaan tidak perlu memantau piutang usaha",
      ],
      answerIndex: 0,
      explanation: "Laba akrual tanpa konversi menjadi arus kas operasi (CFO) berisiko membuat perusahaan gagal membayar utang jangka pendek dan gaji karyawan.",
      competencyTag: "Cash Flow & Likuiditas",
    },
  ],
  adm1: [
    {
      id: "adm1_q2",
      text: "Saat menyalin rumus `=VLOOKUP(A2, Master!A2:D500, 3, FALSE)` ke baris bawah, hasil mulai error `#N/A` karena rentang tabel ikut bergeser menjadi `A3:D501`. Cara memperbaikinya adalah...",
      options: [
        "Mengunci rentang tabel dengan referensi absolut (`Master!$A$2:$D$500`) menggunakan tombol F4",
        "Mengubah `FALSE` menjadi `TRUE`",
        "Mengetik ulang rumus secara manual di setiap baris",
        "Menghapus nama sheet `Master!` dari rumus",
      ],
      answerIndex: 0,
      explanation: "Tanda `$` (Absolute Reference) menjaga koordinat tabel referensi tetap terkunci saat rumus disalin ke ratusan baris di bawahnya.",
      competencyTag: "Excel Lookup",
    },
    {
      id: "adm1_q3",
      text: "Mengapa `XLOOKUP` lebih unggul dan aman dibandingkan `VLOOKUP` klasik pada Microsoft Excel modern?",
      options: [
        "Bisa mencari ke kiri maupun kanan, default Exact Match, punya parameter pesan error bawaan, dan tidak rusak saat kolom baru disisipkan",
        "Hanya bisa bekerja pada angka bulat positif",
        "Wajib mengurutkan tabel referensi dari A ke Z terlebih dahulu",
        "Tidak memerlukan sel kunci pencarian",
      ],
      answerIndex: 0,
      explanation: "`XLOOKUP` menghilangkan seluruh keterbatasan klasik `VLOOKUP` (arah kanan saja, indeks kolom rapuh, dan default approximate match yang berbahaya).",
      competencyTag: "Excel Lookup",
    },
  ],
  adm_2: [
    {
      id: "adm_2_q3",
      text: "Apa keuntungan utama mengubah rentang data mentah menjadi Excel Table (`Ctrl + T`) sebelum membuat Pivot Table?",
      options: [
        "Saat baris transaksi bulan baru ditambahkan di bawah tabel, Pivot Table langsung mencakup data baru cukup dengan klik Refresh",
        "File Excel otomatis terkirim ke email atasan",
        "Seluruh angka di tabel otomatis dibulatkan ke jutaan terdekat",
        "Menghapus kebutuhan menyaring data kosong",
      ],
      answerIndex: 0,
      explanation: "Excel Table memperluas rentang sumber data secara dinamis (Dynamic Range), menghemat waktu update laporan rutin dan mencegah baris baru tertinggal.",
      competencyTag: "Pivot & Table",
    },
  ],
  ai_3: [
    {
      id: "ai_3_q3",
      text: "Sebelum mengirim transkrip keluhan nasabah yang berisi NIK dan nomor rekening ke API LLM eksternal untuk diringkas, langkah wajib kepatuhan UU PDP adalah...",
      options: [
        "Menjalankan PII Redaction/Masking otomatis untuk mengganti NIK, nomor rekening, dan nomor HP dengan placeholder anonim",
        "Mengubah ukuran huruf menjadi huruf kecil semua",
        "Mengirimkan data lengkap lalu meminta LLM berjanji melupakannya",
        "Menyimpan transkrip di repositori GitHub publik",
      ],
      answerIndex: 0,
      explanation: "PII Redaction di sisi server sebelum request dikirim ke LLM mencegah kebocoran data pribadi dan menjaga kepatuhan terhadap UU PDP.",
      competencyTag: "Data Privacy & AI Governance",
    },
  ],
  pm_2: [
    {
      id: "pm_2_q3",
      text: "Mengapa bagian 'Non-Goals / Out of Scope' sangat penting dicantumkan secara eksplisit di dalam PRD modern?",
      options: [
        "Menyamakan batas ruang lingkup fase saat ini agar mencegah scope creep dan menjaga tanggal rilis MVP tetap realistis",
        "Untuk memanjangkan jumlah halaman dokumen PRD",
        "Agar tim Engineering tidak perlu menulis test",
        "Menunjukkan fitur yang pasti tidak akan pernah dibuat selamanya",
      ],
      answerIndex: 0,
      explanation: "Menegaskan apa yang belum dikerjakan di fase 1 mencegah penambahan permintaan mendadak di tengah sprint dan menyelaraskan ekspektasi stakeholder.",
      competencyTag: "PRD Writing",
    },
  ],
  pm_3: [
    {
      id: "pm_3_q3",
      text: "Mengapa tim produk dilarang menggenjot anggaran akuisisi iklan besar-besaran ketika kurva Retensi D30 produk terus menukik mendekati 0%?",
      options: [
        "Terjadi fenomena 'leaky bucket': pengguna baru yang mahal dibeli terus pergi sehingga CAC terbuang sia-sia sebelum masalah nilai inti produk diperbaiki",
        "Karena iklan tidak bisa ditayangkan jika retensi di bawah 10%",
        "Retensi tidak berpengaruh terhadap LTV pelanggan",
        "Pengguna baru tidak membutuhkan proses onboarding",
      ],
      answerIndex: 0,
      explanation: "Retensi adalah fondasi pertumbuhan. Memperbaiki Activation dan Retensi terlebih dahulu melipatgandakan ROI setiap rupiah akuisisi di masa depan.",
      competencyTag: "Growth & Retention",
    },
  ],
  dev_2: [
    {
      id: "dev_2_q3",
      text: "Bagaimana cara paling andal mencegah kerentanan SQL Injection pada aplikasi backend Node.js / PostgreSQL?",
      options: [
        "Selalu menggunakan Parameterized Query / ORM query builder (seperti Drizzle/Prisma) dan tidak pernah menyambung input user langsung ke string SQL",
        "Hanya memblokir kata `'DROP'` dengan `string.replace()`",
        "Menyembunyikan nama tabel di frontend React",
        "Mengubah metode HTTP dari GET menjadi POST saja",
      ],
      answerIndex: 0,
      explanation: "Parameterized query memisahkan struktur perintah SQL dari data parameter sehingga input pengguna tidak pernah dieksekusi sebagai kode SQL.",
      competencyTag: "OWASP Security",
    },
  ],
  dev_3: [
    {
      id: "dev_3_q3",
      text: "Sebuah layanan menetapkan SLO ketersediaan 99,9% per 30 hari (43.200 menit). Berapa menit jatah Error Budget downtime bulanan yang masih ditoleransi?",
      options: [
        "43,2 menit (0,1% × 43.200 menit)",
        "432 menit",
        "4,32 menit",
        "0 menit (harus 100% tanpa celah)",
      ],
      answerIndex: 0,
      explanation: "Error Budget = (100% - 99,9%) × 43.200 menit = 0,001 × 43.200 = 43,2 menit per 30 hari.",
      competencyTag: "SRE & Error Budget",
    },
  ],
  cpns_3: [
    {
      id: "cpns_3_q3",
      text: "Pada aspek TKP TIK (SPBE), instansi Anda meluncurkan aplikasi pelaporan kinerja baru, namun seorang rekan senior kesulitan mengoperasikannya. Pilihan berskor 5 adalah...",
      options: [
        "Menggunakan aplikasi baru secara disiplin sekaligus meluangkan waktu membimbing rekan senior secara sabar agar seluruh unit beralih lancar",
        "Mengerjakan seluruh laporan milik rekan senior diam-diam setiap bulan agar cepat selesai",
        "Mengusulkan kembali ke cara manual berbasis kertas demi kenyamanan senior",
        "Membiarkan rekan senior belajar sendiri karena sudah ada buku manual PDF",
      ],
      answerIndex: 0,
      explanation: "Skor 5 pada TKP TIK selalu memadukan adopsi teknologi secara aktif dengan sikap kolaboratif memberdayakan rekan kerja (bukan mengambil alih tugasnya terus-menerus).",
      competencyTag: "TKP TIK & SPBE",
    },
  ],
};
