export interface ExtraLessonV3 {
  id: string;
  title: string;
  xp: number;
  estimatedMinutes: number;
  contentMarkdown: string;
  questions: Array<{
    id: string;
    text: string;
    options: string[];
    answerIndex: number;
    explanation: string;
    competencyTag: string;
    hint?: string;
  }>;
}

/**
 * 19 High-Value V3 Curriculum Modules added across courses
 * so every course in SkillOra has 3–5 deep, industry-relevant modules (66 total lessons).
 */
export const COURSE_EXTRA_MODULES_V3: Record<string, ExtraLessonV3[]> = {
  "tkd-bumn-akhlak": [
    {
      id: "bumn_5",
      title: "Learning Agility, Digital Mindset, & Diagram Reasoning RBB BUMN",
      xp: 160,
      estimatedMinutes: 22,
      contentMarkdown: `### ⚡ Subtes Penentu RBB FHCI: Learning Agility & Digital Mindset
Pada Rekrutmen Bersama BUMN (RBB FHCI) terbaru, penguasaan TKD dan AKHLAK dilengkapi dengan penilaian **Learning Agility** — kemampuan belajar cepat dari pengalaman baru, beradaptasi terhadap disrupsi digital, dan tetap tenang menghadapi ambiguitas operasional.

Lima dimensi utama Learning Agility yang diukur meliputi **Mental Agility** (berpikir kritis lintas sudut pandang), **People Agility** (kolaborasi inklusif lintas generasi), **Change Agility** (antusias bereksperimen saat SOP diperbarui), **Results Agility** (menuntaskan target di situasi serba baru), dan **Self-Awareness** (terbuka pada umpan balik konstruktif).`,
      questions: [
        {
          id: "bumn_5_q1",
          text: "Perusahaan BUMN tempat Anda bekerja meluncurkan sistem ERP berbasis cloud baru menggantikan pencatatan manual. Beberapa rekan senior mengeluhkan transisi ini. Sikap yang paling mencerminkan Change & People Agility adalah...",
          options: [
            "Mempelajari modul ERP lebih dulu, membuat panduan ringkas bergambar, dan mendampingi rekan senior secara bertahap",
            "Tetap memakai spreadsheet manual pribadi sambil menunggu sistem benar-benar stabil 6 bulan lagi",
            "Melaporkan rekan senior yang lambat beradaptasi langsung ke divisi SDM agar diberi sanksi",
            "Fokus menyelesaikan tugas sendiri di ERP tanpa ikut campur kendala rekan lain",
          ],
          answerIndex: 0,
          explanation: "Kombinasi antusiasme mengadopsi teknologi (Change Agility + Adaptif) dengan empati membantu rekan tim (People Agility + Harmonis/Kolaboratif) adalah standar skor tertinggi RBB BUMN.",
          competencyTag: "Learning Agility 2026",
        },
        {
          id: "bumn_5_q2",
          text: "Dalam soal Diagram Reasoning, sebuah kotak operator [⊕] berarti 'putar 90° searah jarum jam' dan [⇄] berarti 'tukar warna hitam-putih'. Jika segitiga hitam menghadap Utara melewati [⊕] → [⇄] → [⊕], hasil akhirnya adalah...",
          options: [
            "Segitiga putih menghadap Selatan",
            "Segitiga hitam menghadap Selatan",
            "Segitiga putih menghadap Timur",
            "Segitiga putih menghadap Barat",
          ],
          answerIndex: 0,
          explanation: "Utara + 90° CW = Timur; tukar warna hitam→putih; Timur + 90° CW = Selatan. Hasil akhir: segitiga putih menghadap Selatan.",
          competencyTag: "Diagram Reasoning",
        },
        {
          id: "bumn_5_q3",
          text: "Saat presentasi evaluasi kuartalan, atasan mengkritik metode analisis Anda karena ada asumsi pasar yang meleset. Respons berdimensi Self-Awareness tertinggi adalah...",
          options: [
            "Mencatat poin koreksi, memvalidasi ulang data sumber, dan menyampaikan revisi analisis beserta pelajaran yang didapat",
            "Membela diri dengan menjelaskan bahwa data dari tim lain yang menyebabkan kesalahan",
            "Langsung diam dan menghindari mengajukan ide analisis pada rapat berikutnya",
            "Mengabaikan kritik karena total angka penjualan cabang tetap tercapai",
          ],
          answerIndex: 0,
          explanation: "Self-Awareness dalam Learning Agility ditunjukkan melalui sikap tidak defensif, menerima umpan balik berbasis fakta, dan cepat memperbaiki metode kerja.",
          competencyTag: "Learning Agility 2026",
        },
      ],
    },
  ],

  "cpns-skd-kedinasan": [
    {
      id: "cpns_4",
      title: "Manajemen Waktu 100 Menit CAT BKN, Passing Grade, & Integritas HOTS",
      xp: 160,
      estimatedMinutes: 20,
      contentMarkdown: `### ⏱️ Strategi Taktis Menembus Passing Grade & Perankingan 3x Formasi SKD
Lolos SKD CPNS membutuhkan dua syarat sekaligus: **melampaui nilai ambang batas (Passing Grade) pada KETIGA subtes** (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166 untuk jalur umum) **DAN masuk peringkat 3× jumlah formasi** agar berhak maju ke SKB.

Dengan 110 soal dalam 100 menit (~54 detik/soal), peserta wajib memiliki disiplin alokasi waktu dan aturan *skip-and-return* agar soal hitungan TIU yang rumit tidak menyandera 15 soal TKP terakhir yang bernilai hingga 75 poin.`,
      questions: [
        {
          id: "cpns_4_q1",
          text: "Seorang peserta SKD CPNS jalur umum meraih skor TWK 115, TIU 150, dan TKP 164 (Total 429). Bagaimana status kelulusannya menurut aturan ambang batas CAT BKN?",
          options: [
            "Tidak lulus SKD karena skor TKP (164) berada di bawah nilai ambang batas minimal 166",
            "Lulus otomatis karena total skor 429 sangat tinggi di atas rata-rata nasional",
            "Lulus bersyarat dengan kompensasi surplus nilai TIU dialihkan ke TKP",
            "Tetap masuk SKB selama berada di peringkat 3 besar formasi",
          ],
          answerIndex: 0,
          explanation: "Setiap subtes SKD memiliki passing grade terpisah yang tidak saling menutupi. Gagal di satu subtes saja langsung menggugurkan kelulusan SKD.",
          competencyTag: "Manajemen Waktu CAT",
        },
        {
          id: "cpns_4_q2",
          text: "Anda seorang ASN pengelola pengadaan barang. Vendor pemenang tender mengantarkan parsel bernilai Rp3 juta ke rumah Anda menjelang hari raya dengan alasan 'silaturahmi pribadi'. Tindakan berintegritas sesuai UU Tipikor & aturan KPK adalah...",
          options: [
            "Menolak secara santun dan tegas, atau bila sudah terlanjur ditinggalkan segera melaporkannya ke UPG/KPK dalam 30 hari kerja",
            "Menerimanya lalu membagikannya kepada staf kebersihan kantor agar tidak dinikmati sendiri",
            "Menerima selama tidak ada permintaan mengubah spesifikasi kontrak proyek",
            "Menyimpannya di gudang kantor tanpa perlu melapor agar tidak menyinggung vendor",
          ],
          answerIndex: 0,
          explanation: "Pemberian dari rekanan/vendor yang berhubungan dengan jabatan merupakan gratifikasi terlarang. Wajib ditolak atau dilaporkan ke UPG/KPK maksimal 30 hari kerja.",
          competencyTag: "TWK Integritas",
        },
        {
          id: "cpns_4_q3",
          text: "Strategi paling efektif ketika menemui soal hitungan TIU yang belum ketemu polanya setelah 45 detik di ruang ujian CAT BKN adalah...",
          options: [
            "Tandai/jawab estimasi terbaik lalu lanjut ke soal berikutnya, dan kembali pada 10 menit sesi review akhir",
            "Tetap bertahan hingga 4 menit sampai ketemu karena sayang meninggalkan 5 poin",
            "Mengosongkan jawaban lalu langsung menutup sesi ujian lebih cepat",
            "Mengubah urutan jawaban TKP sebelumnya secara acak",
          ],
          answerIndex: 0,
          explanation: "CAT BKN tidak menerapkan sistem pengurangan nilai untuk jawaban salah. Mengamankan poin dari soal yang lebih cepat terlebih dahulu memaksimalkan total skor dalam 100 menit.",
          competencyTag: "Manajemen Waktu CAT",
        },
      ],
    },
  ],

  "interview-hr-user": [
    {
      id: "int_4",
      title: "Focus Group Discussion (FGD), Case Study Presentation, & Technical Interview",
      xp: 150,
      estimatedMinutes: 20,
      contentMarkdown: `### 🤝 Menaklukkan Tahap FGD, Studi Kasus Bisnis, & Technical Interview
Banyak kandidat kuat di wawancara 1-on-1 gugur pada tahap **Focus Group Discussion (FGD)** karena salah mengira FGD adalah ajang debat untuk mendominasi suara. Asesor justru menilai **kualitas sintesis, struktur berpikir, kemampuan mendengarkan aktif, dan peran kolaboratif** dalam mengantar kelompok menuju keputusan bersama tepat waktu.`,
      questions: [
        {
          id: "int_4_q1",
          text: "Di tengah sesi FGD berdurasi 25 menit, dua peserta lain terus berdebat sengit mengenai satu detail kecil sehingga waktu hampir habis tanpa keputusan. Peran paling bernilai tinggi di mata asesor adalah...",
          options: [
            "Mengambil peran mediator/timekeeper: merangkum titik temu kedua pihak, mengingatkan sisa waktu, dan mengajak kelompok voting kriteria prioritas",
            "Berbicara lebih keras untuk memotong keduanya dan memaksakan ide sendiri",
            "Diam saja hingga akhir sesi agar terlihat sopan dan tidak memicu konflik",
            "Menyalahkan kedua peserta tersebut secara terbuka di depan asesor",
          ],
          answerIndex: 0,
          explanation: "Asesor FGD memberi poin tertinggi kepada kandidat yang menjaga struktur diskusi, merangkum gagasan lintas peserta, dan mengantar tim mencapai konsensus tepat waktu.",
          competencyTag: "FGD & Leadership",
        },
        {
          id: "int_4_q2",
          text: "Pada sesi Technical / Case Interview, pewawancara memberi soal terbuka: 'Rancang fitur notifikasi real-time untuk 1 juta pengguna'. Langkah pertama yang paling profesional adalah...",
          options: [
            "Mengajukan 2–3 pertanyaan klarifikasi (kebutuhan skala, latensi target, kanal notifikasi) sebelum menggambar arsitektur",
            "Langsung menulis kode detail tanpa memastikan ruang lingkup masalah",
            "Menyebutkan semua nama teknologi populer secara acak agar terdengar canggih",
            "Meminta pewawancara memilihkan jawaban dari daftar",
          ],
          answerIndex: 0,
          explanation: "Klarifikasi ruang lingkup dan batasan (requirements gathering) menunjukkan kematangan rekayasa dan mencegah membangun solusi yang meleset dari kebutuhan bisnis.",
          competencyTag: "Case & Technical Interview",
        },
        {
          id: "int_4_q3",
          text: "Struktur pembuka terbaik saat mempresentasikan hasil Case Study selama 5 menit di depan panel User adalah...",
          options: [
            "Executive Summary / Rekomendasi Utama di awal (Answer-First), diikuti 3 bukti data pendukung dan rencana mitigasi risiko",
            "Membaca ulang seluruh teks soal studi kasus selama 3 menit pertama",
            "Menyembunyikan rekomendasi hingga detik terakhir agar terasa menegangkan",
            "Menampilkan 20 slide padat teks tanpa ringkasan angka",
          ],
          answerIndex: 0,
          explanation: "Pendekatan Answer-First (Pyramid Principle) membantu panel menangkap keputusan bisnis Anda sejak 30 detik pertama lalu menilai ketajaman argumennya.",
          competencyTag: "Case & Technical Interview",
        },
      ],
    },
  ],

  "sjt-work-ethics": [
    {
      id: "sjt_3",
      title: "Resolusi Konflik Lintas Tim, Etika Komunikasi Digital, & Keamanan Informasi",
      xp: 140,
      estimatedMinutes: 18,
      contentMarkdown: `### 🔐 Resolusi Konflik Lintas Divisi & Etika Kerja Hybrid
Di lingkungan kerja hybrid 2026, kesalahpahaman paling sering dipicu oleh **komunikasi teks tanpa konteks emosi**, **tumpang tindih target antar divisi** (mis. Tim Sales ingin rilis cepat vs Tim Engineering menjaga stabilitas), serta kelalaian keamanan informasi seperti berbagi akses akun di chat publik.`,
      questions: [
        {
          id: "sjt_3_q1",
          text: "Tim Marketing mengirim pesan bernada kesal di channel Slack publik karena fitur promo terlambat 1 hari dari rencana. Respons profesional terbaik adalah...",
          options: [
            "Menanggapi singkat secara tenang di channel publik dengan update estimasi terbaru, lalu mengajak PIC Marketing diskusi 1-on-1 untuk menyelaraskan mitigasi",
            "Membalas dengan nada defensif di channel publik bahwa tim Marketing yang sering mengubah brief mendadak",
            "Mengabaikan pesan tersebut sampai fitur selesai dirilis",
            "Keluar dari channel grup agar fokus bekerja tanpa gangguan",
          ],
          answerIndex: 0,
          explanation: "Menjaga ketenangan di ruang publik, memberi kejelasan fakta (ETA), dan menyelesaikan akar miskomunikasi secara 1-on-1 mencegah eskalasi konflik yang merusak budaya tim.",
          competencyTag: "Resolusi Konflik",
        },
        {
          id: "sjt_3_q2",
          text: "Rekan dari divisi lain meminta Anda mengirimkan file Excel berisi data nomor HP & email 10.000 pelanggan lewat grup WhatsApp pribadi untuk keperluan survei cepat. Tindakan yang paling tepat adalah...",
          options: [
            "Menolak pengiriman lewat WhatsApp pribadi, menjelaskan kebijakan privasi data (UU PDP), dan mengarahkan permintaan melalui sistem/izin resmi yang diaudit",
            "Mengirimkannya dengan syarat rekan berjanji menghapus file setelah selesai",
            "Mengirimkan separuh data saja sebagai jalan tengah",
            "Mengirimkan password akun database Anda agar rekan bisa menarik data sendiri",
          ],
          answerIndex: 0,
          explanation: "Data pribadi pelanggan (PII) tidak boleh keluar ke kanal pribadi tak terenkripsi/tak diaudit. Kepatuhan keamanan informasi & UU PDP bersifat mutlak.",
          competencyTag: "Keamanan Informasi",
        },
        {
          id: "sjt_3_q3",
          text: "Dalam kerja tim remote/hybrid, kebiasaan komunikasi asinkron (async) yang paling meningkatkan produktivitas tim adalah...",
          options: [
            "Menulis pesan lengkap berisi konteks, pertanyaan spesifik, dan tenggat waktu dalam satu pesan terstruktur",
            "Hanya mengirim pesan 'Halo bro' lalu menunggu 2 jam sampai rekan membalas baru menyampaikan maksud",
            "Menjadwalkan rapat video 1 jam untuk setiap pertanyaan kecil yang bisa dijawab 2 kalimat",
            "Menghubungi rekan lewat telepon pribadi pukul 23.00 untuk hal non-darurat",
          ],
          answerIndex: 0,
          explanation: "Komunikasi async yang baik (prinsip 'No Hello') menghargai waktu fokus rekan tim dan mempercepat pengambilan keputusan tanpa menunggu bolak-balik.",
          competencyTag: "Etika Kerja Digital",
        },
      ],
    },
  ],

  "english-for-jobs": [
    {
      id: "eng_4",
      title: "Job Interview in English, Active Listening, & Rapat Tim Global",
      xp: 150,
      estimatedMinutes: 18,
      contentMarkdown: `### 🌍 Communicating Confidently in English Interviews & Global Standups
Bekerja di perusahaan multinasional atau tim remote lintas negara tidak menuntut aksen penutur asli (*native accent*), melainkan **kejelasan struktur jawaban (*clarity*), *active listening*, dan kemampuan mengonfirmasi pemahaman** saat berdiskusi dengan kolega internasional.`,
      questions: [
        {
          id: "eng_4_q1",
          text: "When an international interviewer speaks too fast and you miss part of the question, the most professional response is...",
          options: [
            "\"Could you please rephrase or repeat the last part of the question to make sure I address it accurately?\"",
            "\"What? Speak slower please.\"",
            "Guess the question and answer something unrelated",
            "Stay silent for 30 seconds hoping they move on",
          ],
          answerIndex: 0,
          explanation: "Meminta klarifikasi secara sopan ('Could you please rephrase/repeat...') menunjukkan kepercayaan diri dan kebiasaan komunikasi profesional yang baik.",
          competencyTag: "English Interview",
        },
        {
          id: "eng_4_q2",
          text: "Which response best answers 'What is your greatest weakness?' in a professional English interview?",
          options: [
            "\"I used to spend too much time perfecting minor UI details, so I now use time-boxing and clear checklists to ship on schedule.\"",
            "\"I have no weaknesses at all; I am always perfect.\"",
            "\"I am often late and struggle to meet deadlines.\"",
            "\"I work too hard and care too much.\"",
          ],
          answerIndex: 0,
          explanation: "Jawaban terbaik menyebutkan kelemahan nyata yang tidak fatal bagi inti peran, lalu menekankan sistem perbaikan konkret yang sudah diterapkan.",
          competencyTag: "English Interview",
        },
        {
          id: "eng_4_q3",
          text: "In a global daily standup meeting, what is the clearest way to flag a blocker?",
          options: [
            "\"Yesterday I finished the auth API. Today I'm integrating tests, and I'm blocked on staging DB credentials—could @Alex help unblock this after standup?\"",
            "\"Everything is fine, maybe there is a small issue somewhere, not sure.\"",
            "\"I couldn't do anything because nobody gave me access.\"",
            "Explain every single line of code written over the past 10 minutes",
          ],
          answerIndex: 0,
          explanation: "Update standup efektif mengikuti format ringkas: Done → Next → Blocker + PIC spesifik.",
          competencyTag: "Global Collaboration",
        },
      ],
    },
  ],

  "react-tokopedia": [
    {
      id: "t5",
      title: "Async Data Fetching (TanStack Query), Core Web Vitals, & Testing Komponen",
      xp: 170,
      estimatedMinutes: 25,
      contentMarkdown: `### ⚡ Production Frontend: Server State, Optimasi LCP/INP, & Automated Testing
Di aplikasi React produksi berskala besar, mengelola data API memakai \`useEffect\` + \`useState\` manual cepat memicu duplikasi request, cache kedaluwarsa, dan loading berkedip. **TanStack Query (React Query)** menyelesaikan *server-state management* lewat caching berbasis \`queryKey\`, deduplikasi otomatis, *stale-while-revalidate*, dan *optimistic updates*.

Selain itu, engineer frontend profesional wajib menjaga performa **Core Web Vitals** (LCP < 2,5 dtk, INP < 200ms, CLS < 0,1) menggunakan *code-splitting* (\`React.lazy\`), optimasi gambar, dan verifikasi perilaku komponen via **Vitest / React Testing Library**.`,
      questions: [
        {
          id: "t5_q1",
          text: "Mengapa TanStack Query (React Query) lebih direkomendasikan daripada `useEffect` + `fetch` manual untuk mengambil data dari REST API?",
          options: [
            "Menyediakan caching otomatis berbasis queryKey, deduplikasi request paralel, background refetch, dan invalidasi cache yang konsisten",
            "Menggantikan kebutuhan backend database sepenuhnya",
            "Menghapus semua kebutuhan validasi TypeScript di frontend",
            "Memaksa seluruh data dimuat ulang setiap kali mouse bergerak",
          ],
          answerIndex: 0,
          explanation: "TanStack Query dirancang khusus untuk server state: menghilangkan boilerplate loading/error manual, mencegah race condition, dan menjaga sinkronisasi cache otomatis.",
          competencyTag: "React Server State",
        },
        {
          id: "t5_q2",
          text: "Untuk menurunkan ukuran bundle JavaScript awal (Initial JS) dan mempercepat LCP pada aplikasi React dengan 30 halaman, teknik paling tepat adalah...",
          options: [
            "Route-level code splitting dengan React.lazy() + Suspense sehingga kode halaman lain hanya diunduh saat dikunjungi",
            "Menggabungkan seluruh library grafik dan editor ke dalam satu file index.js raksasa",
            "Menghapus atribut width/height pada gambar agar browser menebak ukurannya",
            "Mematikan kompresi gzip/brotli di server produksi",
          ],
          answerIndex: 0,
          explanation: "Code splitting memecah bundle per rute sehingga browser hanya mem-parse JavaScript yang benar-benar dibutuhkan di layar awal.",
          competencyTag: "Core Web Vitals",
        },
        {
          id: "t5_q3",
          text: "Prinsip utama menulis unit/integration test komponen UI dengan React Testing Library adalah...",
          options: [
            "Menguji perilaku dari sudut pandang pengguna (teks, role aksesibilitas, klik, hasil di layar), bukan detail implementasi internal state",
            "Memeriksa nama variabel internal `useState` satu per satu",
            "Membuat snapshot HTML ribuan baris tanpa memeriksa interaksi tombol",
            "Hanya menguji CSS warna background tanpa menguji alur form",
          ],
          answerIndex: 0,
          explanation: "Pengujian berbasis perilaku pengguna (`getByRole`, `getByLabelText`, `userEvent`) tahan terhadap refactoring internal dan menjamin fitur tetap bekerja.",
          competencyTag: "Frontend Testing",
        },
      ],
    },
  ],

  "node-goto": [
    {
      id: "node_4",
      title: "Optimasi PostgreSQL Indexing, Caching Redis, & Rate Limiting Skala Tinggi",
      xp: 170,
      estimatedMinutes: 25,
      contentMarkdown: `### ⚡ Scaling Backend API: B-Tree Indexing, Cache-Aside Redis, & Proteksi Trafik
Ketika tabel PostgreSQL tumbuh dari 1.000 baris menjadi 10 juta baris, query tanpa indeks akan memicu **Full Sequential Scan** yang melumpuhkan CPU database. Memahami **Composite B-Tree Index**, pola **Cache-Aside dengan TTL & invalidasi**, serta **Distributed Rate Limiting** adalah keterampilan pembeda antara Junior dan Mid/Senior Backend Engineer.`,
      questions: [
        {
          id: "node_4_q1",
          text: "Sebuah query sering menjalankan `WHERE user_id = $1 AND status = 'paid' ORDER BY created_at DESC`. Indeks PostgreSQL yang paling optimal untuk query ini adalah...",
          options: [
            "Composite B-Tree Index pada `(user_id, status, created_at DESC)` mengikuti aturan kolom kesamaan (=) dulu baru urutan (ORDER BY)",
            "Membuat indeks terpisah pada kolom `notes` yang bertipe TEXT panjang",
            "Menghapus Primary Key agar penulisan lebih cepat",
            "Menambahkan 15 indeks pada seluruh kolom tabel termasuk kolom yang jarang di-query",
          ],
          answerIndex: 0,
          explanation: "Aturan Equality-First pada Composite B-Tree Index memungkinkan PostgreSQL langsung melompat ke irisan `(user_id, status)` yang sudah terurut berdasarkan `created_at DESC` tanpa sorting ulang.",
          competencyTag: "PostgreSQL Indexing",
        },
        {
          id: "node_4_q2",
          text: "Dalam pola Cache-Aside menggunakan Redis untuk katalog produk/kursus, apa yang wajib dilakukan ketika admin memperbarui harga produk di database?",
          options: [
            "Melakukan cache invalidation (menghapus/memperbarui key Redis terkait) dan selalu memasang TTL sebagai jaring pengaman",
            "Membiarkan cache Redis hidup selamanya tanpa TTL agar hemat query DB",
            "Menyimpan data hanya di Redis tanpa menulis ke PostgreSQL",
            "Me-restart seluruh server Node.js setiap kali ada perubahan data",
          ],
          answerIndex: 0,
          explanation: "Invalidasi eksplisit pada mutasi + TTL mencegah pengguna melihat data kedaluwarsa (stale data) sambil tetap melindungi database dari lonjakan baca.",
          competencyTag: "Caching Architecture",
        },
        {
          id: "node_4_q3",
          text: "Apa penyebab utama masalah 'N+1 Query' pada API daftar pesanan beserta item-nya, dan bagaimana memperbaikinya?",
          options: [
            "Menjalankan 1 query daftar pesanan lalu 1 query tambahan di dalam loop untuk tiap pesanan; perbaiki dengan JOIN atau batch `WHERE order_id IN (...)`",
            "Menggunakan koneksi HTTPS yang terlalu lambat; perbaiki dengan menurunkan versi HTTP",
            "Menambahkan terlalu banyak komentar pada file TypeScript",
            "Menggunakan `LIMIT 10` pada query SQL",
          ],
          answerIndex: 0,
          explanation: "N+1 Query menyebabkan ratusan round-trip ke DB untuk satu halaman. Menggabungkannya via `JOIN` atau `inArray()` memangkas latensi API dari ratusan ms menjadi <15ms.",
          competencyTag: "Query Optimization",
        },
      ],
    },
  ],

  "data-traveloka": [
    {
      id: "data_4",
      title: "Data Visualization, Dashboard KPI Bisnis, & Analisis Funnel / Churn",
      xp: 160,
      estimatedMinutes: 22,
      contentMarkdown: `### 📊 Merancang Dashboard KPI Eksekutif & Mendiagnosis Churn Pengguna
Grafik yang indah secara estetika tidak berguna jika salah memilih tipe visualisasi atau menyembunyikan tren penurunan. Data Analyst wajib mampu memetakan **tipe pertanyaan bisnis ke jenis grafik yang tepat** serta membedah **Funnel Drop-off & Churn Cohort** agar tim produk tahu persis segmen pengguna mana yang perlu diselamatkan.`,
      questions: [
        {
          id: "data_4_q1",
          text: "Jenis visualisasi yang paling tepat untuk membandingkan tren pendapatan bulanan 3 lini bisnis selama 12 bulan terakhir adalah...",
          options: [
            "Multi-series Line Chart dengan sumbu X waktu (bulan) dan sumbu Y pendapatan mulai dari 0",
            "Pie Chart dengan 36 potongan warna berbeda",
            "Scatter Plot tanpa label sumbu",
            "Word Cloud berisi nama bulan",
          ],
          answerIndex: 0,
          explanation: "Line Chart adalah standar terbaik untuk data deret waktu (time-series) karena mata manusia langsung menangkap arah kemiringan tren dan perbandingan antar lini.",
          competencyTag: "Data Visualization",
        },
        {
          id: "data_4_q2",
          text: "Pada funnel aplikasi pemesanan: 10.000 Visit → 6.000 Search → 3.000 Pilih Produk → 600 Bayar Lunas. Di tahap mana persentase drop-off terbesar terjadi?",
          options: [
            "Tahap Pilih Produk ke Bayar Lunas (drop-off 80%, hanya 20% yang lanjut bayar)",
            "Tahap Visit ke Search (drop-off 40%)",
            "Tahap Search ke Pilih Produk (drop-off 50%)",
            "Semua tahap memiliki rasio drop-off yang sama",
          ],
          answerIndex: 0,
          explanation: "Visit→Search = 60% lanjut (drop 40%); Search→Pilih = 50% lanjut (drop 50%); Pilih→Bayar = 600/3000 = 20% lanjut (drop 80%). Fokus perbaikan terbesar ada di checkout/pembayaran.",
          competencyTag: "Funnel Analysis",
        },
        {
          id: "data_4_q3",
          text: "Mengapa Pie Chart sebaiknya dihindari ketika terdapat lebih dari 5 kategori dengan persentase yang berdekatan (mis. 14%, 15%, 16%)?",
          options: [
            "Mata manusia sulit membandingkan luas sudut potongan yang mirip; Horizontal Bar Chart yang diurutkan jauh lebih akurat dibaca",
            "Pie Chart tidak bisa menampilkan persentase",
            "Database SQL tidak mendukung pengelompokan lebih dari 5 kategori",
            "Bar Chart hanya bisa dipakai untuk data negatif",
          ],
          answerIndex: 0,
          explanation: "Perbandingan panjang batang sejajar (Sorted Bar Chart) jauh lebih presisi bagi persepsi visual manusia dibanding membandingkan sudut juring lingkaran.",
          competencyTag: "Data Visualization",
        },
      ],
    },
  ],

  "uiux-telkom": [
    {
      id: "uiux_3",
      title: "User Research, Information Architecture, & Wireframing Alur Pengguna",
      xp: 150,
      estimatedMinutes: 20,
      contentMarkdown: `### 🧭 Riset Pengguna, Information Architecture (IA), & User Flow
Desain UI yang memukau tetap gagal jika struktur navigasinya membingungkan. Sebelum membuka kanvas warna dan tipografi, Product Designer membangun **User Research Synthesis (Jobs-to-be-Done)**, memetakan **Information Architecture (Sitemap & Card Sorting)**, serta merancang **Low-Fidelity Wireframe** guna menguji alur cepat tanpa terikat estetika visual.`,
      questions: [
        {
          id: "uiux_3_q1",
          text: "Mengapa Product Designer sebaiknya membuat Low-Fidelity Wireframe terlebih dahulu sebelum desain High-Fidelity berwarna lengkap?",
          options: [
            "Agar tim dan stakeholder fokus mengevaluasi struktur informasi, alur tugas, dan prioritas konten dengan biaya revisi yang sangat cepat",
            "Karena Figma tidak mendukung pewarnaan pada tahap awal",
            "Agar pengguna tidak tahu fitur apa yang sedang dirancang",
            "Untuk menghindari pengujian kegunaan pada pengguna",
          ],
          answerIndex: 0,
          explanation: "Low-fidelity wireframe mencegah diskusi terjebak pada selera warna/ikon sebelum alur utama dan arsitektur informasi terbukti benar.",
          competencyTag: "Wireframing & IA",
        },
        {
          id: "uiux_3_q2",
          text: "Metode riset terbaik untuk menentukan pengelompokan menu navigasi yang paling sesuai dengan model mental pengguna adalah...",
          options: [
            "Card Sorting dan Tree Testing bersama sampel pengguna target",
            "Meniru persis struktur divisi internal perusahaan ke dalam menu aplikasi",
            "Memilih urutan menu berdasarkan abjad A–Z semata",
            "Menyembunyikan seluruh menu di dalam satu ikon tanpa label",
          ],
          answerIndex: 0,
          explanation: "Card Sorting mengungkap bagaimana pengguna mengelompokkan konsep secara alami, dan Tree Testing memvalidasi apakah pengguna cepat menemukan menu tersebut.",
          competencyTag: "Information Architecture",
        },
        {
          id: "uiux_3_q3",
          text: "Manakah pertanyaan wawancara riset pengguna (*User Interview*) yang paling bebas bias dan menghasilkan insight nyata?",
          options: [
            "\"Bisa ceritakan pengalaman terakhir kali Anda kesulitan mencari jadwal kelas di aplikasi ini?\"",
            "\"Apakah Anda setuju fitur baru kami ini sangat keren dan mudah dipakai?\"",
            "\"Kalau kami buat fitur X, apakah Anda pasti akan memakainya tiap hari?\"",
            "\"Bukankah tombol hijau ini jauh lebih bagus dari tombol biru?\"",
          ],
          answerIndex: 0,
          explanation: "Pertanyaan terbuka berbasis perilaku nyata di masa lalu menghindari bias kesopanan (leading question) dan mengungkap hambatan autentik pengguna.",
          competencyTag: "UX Research",
        },
      ],
    },
    {
      id: "uiux_4",
      title: "Design-to-Code Handoff, Micro-Interactions, & Studi Kasus Portofolio UX",
      xp: 160,
      estimatedMinutes: 20,
      contentMarkdown: `### 🤝 Handoff Presisi ke Frontend Engineer & Portofolio UX yang Lolos Screening
Desain hebat baru berdampak setelah terimplementasi akurat di produksi. Handoff yang bersih mencakup **Auto-Layout responsif, spesifikasi state lengkap (Loading, Empty, Error, Overflow), dokumentasi micro-interaction**, serta kemampuan menyusun **UX Case Study berbasis dampak bisnis** (bukan sekadar pameran mockup estetik di Dribbble).`,
      questions: [
        {
          id: "uiux_4_q1",
          text: "Hal apa yang PALING sering terlupakan desainer saat handoff ke Frontend Engineer sehingga memicu bug tampilan di produksi?",
          options: [
            "Spesifikasi Empty State, Error State, Loading Skeleton, dan perilaku teks super panjang (truncation/wrapping)",
            "Menambahkan logo perusahaan di halaman depan",
            "Mengubah nama file Figma menjadi huruf kapital semua",
            "Menyertakan gambar latar belakang beresolusi 8K",
          ],
          answerIndex: 0,
          explanation: "Desain biasanya hanya menampilkan 'happy path' data ideal. Menyertakan seluruh edge-case state memastikan implementasi frontend konsisten dan tahan banting.",
          competencyTag: "Design Handoff",
        },
        {
          id: "uiux_4_q2",
          text: "Apa elemen terpenting yang dicari Hiring Manager saat menilai UX Case Study di portofolio seorang Product Designer?",
          options: [
            "Alasan di balik keputusan desain (problem framing, riset, iterasi trade-off) dan hasil/dampak terukur pada pengguna & bisnis",
            "Hanya menampilkan 10 screenshot UI akhir tanpa penjelasan masalah",
            "Menyalin seluruh template teori Design Thinking dari buku tanpa konteks proyek",
            "Menggunakan animasi berlebihan yang memperlambat halaman portofolio",
          ],
          answerIndex: 0,
          explanation: "Hiring Manager merekrut pemecah masalah (problem solver), bukan sekadar operator tools visual. Narasi masalah → keputusan → hasil adalah inti portofolio UX.",
          competencyTag: "UX Portfolio",
        },
        {
          id: "uiux_4_q3",
          text: "Tujuan utama menambahkan micro-interaction halus (seperti umpan balik tombol tersimpan atau transisi 150–250ms) pada antarmuka adalah...",
          options: [
            "Memberikan umpan balik sistem yang jelas atas aksi pengguna dan menjaga orientasi spasial tanpa memperlambat alur kerja",
            "Membuat pengguna menunggu animasi 3 detik di setiap klik tombol",
            "Menutupi bug backend yang gagal menyimpan data",
            "Menggantikan label teks pada seluruh tombol navigasi",
          ],
          answerIndex: 0,
          explanation: "Micro-interaction yang baik bersifat cepat (150–250ms), fungsional (memberi feedback status), dan menghormati preferensi reduced-motion.",
          competencyTag: "Interaction Design",
        },
      ],
    },
  ],

  "marketing-digital": [
    {
      id: "mkt_3",
      title: "Copywriting Konversi (PAS/AIDA), Creative Hook 3 Detik, & Optimasi Landing Page",
      xp: 150,
      estimatedMinutes: 20,
      contentMarkdown: `### ✍️ Copywriting Berbasis Psikologi Pembeli & Optimasi Konversi (CRO)
Di era algoritma iklan berbasis AI, **materi kreatif & halaman arahan (*Landing Page*)** adalah pengungkit konversi terbesar. Kuasai formula copywriting **PAS (Problem – Agitate – Solution)**, **AIDA**, teknik **3-Second Video Hook**, serta struktur *Above-the-Fold* Landing Page yang langsung menjawab: *"Apa ini, untuk siapa, apa manfaatnya, dan bagaimana cara mendapatkannya?"*`,
      questions: [
        {
          id: "mkt_3_q1",
          text: "Bagian 'Above the Fold' (layar pertama sebelum scroll) pada Landing Page berkonversi tinggi wajib memuat...",
          options: [
            "Value Proposition yang jelas, bukti sosial singkat (rating/mitra), visual produk relevan, dan 1 tombol CTA kontras",
            "Sejarah lengkap pendirian perusahaan sepanjang 5 paragraf",
            "10 link keluar menuju akun media sosial agar pengunjung meninggalkan halaman",
            "Popup formulir 12 kolom yang langsung menutupi layar di detik ke-1",
          ],
          answerIndex: 0,
          explanation: "Pengunjung memutuskan bertahan atau keluar dalam 3–5 detik pertama. Kejelasan manfaat utama + bukti kepercayaan + CTA tunggal memaksimalkan CVR.",
          competencyTag: "Landing Page CRO",
        },
        {
          id: "mkt_3_q2",
          text: "Manakah contoh kalimat headline berbasis Benefit (bukan sekadar Feature) yang paling kuat menggunakan pendekatan PAS?",
          options: [
            "\"Sering gagal tes Excel kerja karena lupa rumus? Kuasai XLOOKUP & Pivot Dashboard siap pakai dalam 3 hari!\"",
            "\"Kursus ini memiliki 12 video beresolusi 1080p dan file PDF.\"",
            "\"Selamat datang di website edukasi kami yang terpercaya.\"",
            "\"Kami menggunakan server cloud modern berkecepatan tinggi.\"",
          ],
          answerIndex: 0,
          explanation: "Pembeli membeli solusi atas masalah dan hasil transformasi (benefit), bukan sekadar daftar spesifikasi teknis (feature).",
          competencyTag: "Copywriting Konversi",
        },
        {
          id: "mkt_3_q3",
          text: "Apa peran utama 3 detik pertama (Hook) pada iklan video pendek (Reels/TikTok Ads)?",
          options: [
            "Menghentikan scrolling audiens target dengan visual kontras dan pernyataan masalah spesifik agar mereka menonton hingga penawaran",
            "Menampilkan logo perusahaan berputar pelan selama 5 detik penuh",
            "Membacakan syarat dan ketentuan hukum di awal video",
            "Menggunakan musik keras tanpa teks subtitle sama sekali",
          ],
          answerIndex: 0,
          explanation: "Mayoritas pengguna menonton mobile dengan suara mati/pelan. Visual hook kuat + teks headline besar di 3 detik awal menentukan Hook Rate dan CTR.",
          competencyTag: "Creative Strategy",
        },
      ],
    },
    {
      id: "mkt_4",
      title: "SEO Teknis, Konten Organik Evergreen, & CRM Retensi WhatsApp/Email",
      xp: 160,
      estimatedMinutes: 20,
      contentMarkdown: `### 🌱 Pertumbuhan Berkelanjutan: SEO Search Intent & CRM Lifecycle Marketing
Mengandalkan iklan berbayar 100% membuat bisnis rentan saat biaya CPM naik. Menggabungkan **SEO berbasis Search Intent** (akuisisi organik jangka panjang) dengan **CRM Retensi (Email & WhatsApp Lifecycle Automation)** membangun aset trafik milik sendiri (*owned media*) yang menurunkan CAC dan melipatgandakan LTV.`,
      questions: [
        {
          id: "mkt_4_q1",
          text: "Kunci utama agar artikel blog/landing page masuk halaman pertama Google (SEO modern) adalah...",
          options: [
            "Menjawab Search Intent pengguna secara mendalam, struktur heading H1–H3 rapi, halaman cepat di mobile, dan sinyal kredibilitas (E-E-A-T)",
            "Mengulang kata kunci yang sama sebanyak 100 kali secara tidak alami (keyword stuffing)",
            "Menyalin artikel kompetitor lalu mengganti 2 kata di judul",
            "Menyembunyikan teks putih di atas background putih",
          ],
          answerIndex: 0,
          explanation: "Algoritma pencarian modern memprioritaskan relevansi terhadap maksud pencarian (Search Intent), pengalaman halaman (Core Web Vitals), dan keaslian pengalaman/keahlian (E-E-A-T).",
          competencyTag: "SEO & Content",
        },
        {
          id: "mkt_4_q2",
          text: "Strategi CRM WhatsApp/Email yang paling efektif meningkatkan Repeat Purchase Rate tanpa dianggap spam adalah...",
          options: [
            "Segmentasi berbasis perilaku (mis. pengingat restock sesuai siklus pakai, konten edukasi, & penawaran personal) dengan opsi opt-out jelas",
            "Broadcast promo massal yang sama persis ke seluruh nomor kontak setiap pagi dan malam",
            "Membeli database nomor acak lalu mengirim pesan promosi tanpa izin",
            "Hanya mengirim pesan saat perusahaan sedang butuh menghabiskan stok lama",
          ],
          answerIndex: 0,
          explanation: "Pesan relevan yang dipicu perilaku pengguna (lifecycle trigger) menghasilkan open rate & konversi 3–5x lebih tinggi dengan tingkat blokir sangat rendah.",
          competencyTag: "CRM Retention",
        },
        {
          id: "mkt_4_q3",
          text: "Kata kunci pencarian 'harga jasa pembuatan website company profile jakarta' termasuk jenis Search Intent apa?",
          options: [
            "Commercial / Transactional Intent (siap membandingkan & membeli)",
            "Navigational Intent (mencari halaman login brand tertentu)",
            "Pure Informational Intent (hanya mencari definisi sejarah web)",
            "Entertainment Intent",
          ],
          answerIndex: 0,
          explanation: "Keberadaan kata 'harga', 'jasa', dan lokasi 'jakarta' menandakan niat komersial/transaksional tinggi yang ideal diarahkan langsung ke landing page layanan.",
          competencyTag: "SEO & Content",
        },
      ],
    },
  ],

  "finance-accounting": [
    {
      id: "fin_3",
      title: "Financial Modeling 3-Statement, Budgeting, & Kelayakan Investasi (NPV/IRR)",
      xp: 160,
      estimatedMinutes: 22,
      contentMarkdown: `### 📐 Financial Modeling & Pengambilan Keputusan Investasi Korporasi
Analis keuangan (FP&A, Corporate Finance, Investment Banking) menerjemahkan rencana bisnis menjadi proyeksi angka 3–5 tahun yang terintegrasi (**Laba Rugi, Neraca, dan Arus Kas**) serta menilai apakah sebuah proyek/ekspansi layak didanai menggunakan **Time Value of Money: NPV (Net Present Value), IRR (Internal Rate of Return), dan Payback Period**.`,
      questions: [
        {
          id: "fin_3_q1",
          text: "Sebuah proyek ekspansi cabang memiliki nilai NPV = +Rp 1,2 Miliar pada tingkat diskonto (WACC) 10%, dengan IRR = 16%. Kesimpulan kelayakan investasinya adalah...",
          options: [
            "Layak dijalankan karena NPV > 0 dan IRR (16%) melebihi biaya modal WACC (10%), sehingga menciptakan nilai tambah bagi pemegang saham",
            "Tidak layak karena WACC lebih kecil dari IRR",
            "Tidak bisa dinilai karena NPV seharusnya bernilai negatif",
            "Harus ditolak kecuali Payback Period di bawah 1 bulan",
          ],
          answerIndex: 0,
          explanation: "Aturan keputusan capital budgeting: terima proyek bila NPV > 0 (atau IRR > WACC/hurdle rate), yang berarti imbal hasil proyek melampaui biaya modalnya.",
          competencyTag: "Capital Budgeting",
        },
        {
          id: "fin_3_q2",
          text: "Praktik terbaik (best practice) dalam membangun Financial Model di Excel agar mudah diaudit manajemen adalah...",
          options: [
            "Memisahkan tab/blok Asumsi Input (teks biru) dari sel Rumus (teks hitam) dan menghindari angka hardcode tersembunyi di tengah rumus",
            "Menulis semua angka proyeksi secara manual tanpa rumus agar tidak berubah",
            "Menggabungkan seluruh asumsi dan 3 laporan dalam satu baris rumus raksasa",
            "Menghapus baris pengecekan keseimbangan Neraca (Balance Check)",
          ],
          answerIndex: 0,
          explanation: "Pemisahan asumsi dinamis, konvensi warna standar (Biru = Input, Hitam = Formula, Hijau = Link antar sheet), dan Balance Check (=0) adalah standar emas Financial Modeling.",
          competencyTag: "Financial Modeling",
        },
        {
          id: "fin_3_q3",
          text: "Dalam analisis varians anggaran (Budget vs Actual), jika biaya bahan baku aktual 12% lebih tinggi dari anggaran karena volume produksi juga naik 20%, kesimpulan yang paling tepat adalah...",
          options: [
            "Efisiensi biaya per unit justru membaik (favorable unit cost) karena kenaikan biaya lebih kecil daripada kenaikan volume output",
            "Tim produksi pasti melakukan pemborosan 12%",
            "Anggaran perusahaan harus langsung dibekukan",
            "Data penjualan tidak perlu dibandingkan dengan biaya produksi",
          ],
          answerIndex: 0,
          explanation: "Varians biaya variabel harus dianalisis menggunakan Flexible Budget (disesuaikan volume aktual), bukan sekadar membandingkan nominal statis.",
          competencyTag: "Budgeting & FP&A",
        },
      ],
    },
    {
      id: "fin_4",
      title: "Perpajakan Korporasi Indonesia (PPN, PPh 21/23/Badan) & Audit Internal",
      xp: 160,
      estimatedMinutes: 20,
      contentMarkdown: `### 🏛️ Kepatuhan Pajak Usaha Indonesia & Pengendalian Internal (Internal Control)
Staf Finance, Tax, dan Accounting di Indonesia wajib memahami mekanisme pemotongan/pemungutan pajak operasional (**PPN Masukan vs Keluaran**, **PPh Pasal 21 karyawan**, **PPh Pasal 23 jasa/dividen**, dan **PPh Badan**) serta prinsip dasar **Pengendalian Internal (Segregation of Duties)** untuk mencegah fraud kas perusahaan.`,
      questions: [
        {
          id: "fin_4_q1",
          text: "PT Maju (PKP) pada masa pajak November mencatat PPN Keluaran (dari penjualan) sebesar Rp55 juta dan PPN Masukan (dari pembelian dapat dikreditkan) sebesar Rp40 juta. Bagaimana status PPN masa tersebut?",
          options: [
            "PPN Kurang Bayar sebesar Rp15 juta yang wajib disetor ke kas negara",
            "PPN Lebih Bayar sebesar Rp15 juta",
            "Total PPN yang harus disetor sebesar Rp95 juta",
            "Tidak perlu lapor SPT Masa PPN karena selisihnya kecil",
          ],
          answerIndex: 0,
          explanation: "PPN terutang = PPN Keluaran (55jt) - PPN Masukan dapat dikreditkan (40jt) = Rp15 juta Kurang Bayar.",
          competencyTag: "Perpajakan Indonesia",
        },
        {
          id: "fin_4_q2",
          text: "PT Karya membayar jasa konsultasi IT sebesar Rp50 juta kepada PT Solusi Digital (ber-NPWP). Pajak pemotongan (withholding tax) yang wajib dipotong oleh PT Karya adalah...",
          options: [
            "PPh Pasal 23 sebesar 2% dari bruto (Rp1.000.000) dan menerbitkan Bukti Potong Unifikasi",
            "PPh Pasal 21 sebesar 5% karena merupakan jasa perusahaan",
            "Tidak ada pemotongan pajak sama sekali untuk jasa antar PT",
            "Bea Materai sebesar 10% dari nilai kontrak",
          ],
          answerIndex: 0,
          explanation: "Jasa teknik, manajemen, dan konsultasi yang dibayarkan kepada Wajib Pajak Badan dalam negeri dikenakan pemotongan PPh Pasal 23 sebesar 2% dari jumlah bruto (di luar PPN).",
          competencyTag: "Perpajakan Indonesia",
        },
        {
          id: "fin_4_q3",
          text: "Prinsip Segregation of Duties (Pemisahan Tugas) dalam pengendalian internal kas perusahaan mewajibkan bahwa...",
          options: [
            "Fungsi otorisasi pembayaran, penyimpanan/transfer kas, dan pencatatan pembukuan/rekonsiliasi bank dipegang oleh orang yang berbeda",
            "Satu staf senior memegang seluruh akses approval, token bank, dan pencatatan agar lebih cepat",
            "Rekonsiliasi bank cukup dilakukan setahun sekali saat tutup buku",
            "Bukti transaksi di bawah Rp10 juta tidak perlu diarsipkan",
          ],
          answerIndex: 0,
          explanation: "Pemisahan 3 fungsi kunci (Authorization, Custody, Recording) adalah pertahanan paling efektif untuk mencegah penggelapan kas dan kesalahan pencatatan yang tak terdeteksi.",
          competencyTag: "Audit & Internal Control",
        },
      ],
    },
  ],

  "data-entry-admin": [
    {
      id: "adm_3",
      title: "Power Query, Data Validation Otomatis, & Laporan Manajemen Siap Cetak",
      xp: 150,
      estimatedMinutes: 20,
      contentMarkdown: `### ⚙️ Otomasi Pengolahan Data Excel: Power Query & Data Validation
Daripada mengulang copy-paste, hapus kolom, dan ubah format tanggal secara manual setiap Senin pagi, **Power Query (Get & Transform)** merekam seluruh langkah pembersihan data sekali saja lalu memutarnya ulang otomatis dengan satu klik **Refresh**. Dikombinasikan dengan **Data Validation (Dropdown)** dan **Conditional Formatting**, kesalahan input manusia dapat ditekan mendekati nol.`,
      questions: [
        {
          id: "adm_3_q1",
          text: "Keunggulan utama menggunakan Power Query dibanding membersihkan file CSV bulanan secara manual di Excel adalah...",
          options: [
            "Seluruh langkah transformasi terekam otomatis (Applied Steps) sehingga laporan bulan berikutnya cukup klik Refresh tanpa mengulang dari nol",
            "Menghapus seluruh rumus Excel di workbook lain",
            "Mengubah file Excel menjadi dokumen gambar statis",
            "Membatasi jumlah baris data maksimal 100 baris",
          ],
          answerIndex: 0,
          explanation: "Power Query bersifat repeatable & non-destructive: sangat ideal untuk menggabungkan banyak file CSV/Excel bulanan secara otomatis tanpa kesalahan manual.",
          competencyTag: "Power Query & Automation",
        },
        {
          id: "adm_3_q2",
          text: "Untuk mencegah staf salah mengetik nama status pembayaran (seperti 'lunas', 'Lunas ', 'PAID') pada lembar input operasional, fitur Excel yang wajib dipasang adalah...",
          options: [
            "Data Validation berbasis List (Dropdown) yang merujuk pada tabel daftar status baku",
            "Mengubah ukuran font menjadi 20pt",
            "Menambahkan warna background kuning di seluruh kolom",
            "Mematikan fitur autosave pada Excel",
          ],
          answerIndex: 0,
          explanation: "Data Validation Dropdown memaksa seluruh input seragam sesuai daftar baku sehingga rumus `SUMIFS` dan Pivot Table tidak pernah terpecah karena typo.",
          competencyTag: "Data Validation",
        },
        {
          id: "adm_3_q3",
          text: "Saat mencetak tabel laporan Excel sepanjang 5 halaman ke PDF agar judul kolom (baris header) otomatis muncul di bagian atas setiap halaman, pengaturan yang digunakan adalah...",
          options: [
            "Page Layout → Print Titles → Rows to repeat at top (`$1:$1`)",
            "Menyalin baris judul secara manual setiap 40 baris data",
            "Mengecilkan skala cetak menjadi 20% agar semua masuk 1 halaman",
            "Menghapus garis batas sel (gridlines) seluruh tabel",
          ],
          answerIndex: 0,
          explanation: "Print Titles (`Rows to repeat at top`) menjaga laporan multi-halaman rapi, mudah dibaca manajemen, dan tidak merusak struktur baris data saat di-sort atau di-Pivot.",
          competencyTag: "Reporting Excellence",
        },
      ],
    },
    {
      id: "adm_4",
      title: "Korespondensi Bisnis, Manajemen Arsip Digital, & Otomasi Google Workspace",
      xp: 140,
      estimatedMinutes: 18,
      contentMarkdown: `### 🗂️ Administrasi Perkantoran Modern: Tata Surat, Arsip Cloud, & Kolaborasi Real-Time
Staf administrasi modern berperan sebagai tulang punggung kelancaran operasional tim: mulai dari menyusun **Notulen Rapat (MoM) yang actionable**, menerapkan **konvensi penamaan & hierarki arsip cloud** agar dokumen ditemukan dalam <10 detik, hingga memanfaatkan **Google Forms + Sheets (\`QUERY\` / \`IMPORTRANGE\`)** untuk rekap data real-time lintas cabang.`,
      questions: [
        {
          id: "adm_4_q1",
          text: "Konvensi penamaan file arsip digital perusahaan yang paling rapi dan otomatis terurut kronologis di Google Drive / Windows Explorer adalah...",
          options: [
            "`2026-11-29_Invoice_PT-Nusantara_INV-042_v1.pdf` (Format tanggal ISO YYYY-MM-DD di depan)",
            "`invoice baru FINAL beneran fix2.pdf`",
            "`29 Nov 2026 dokumen.pdf`",
            "`Scan_0018273.pdf`",
          ],
          answerIndex: 0,
          explanation: "Format `YYYY-MM-DD_Jenis_Pihak_Nomor_Versi` menjamin urutan kronologis otomatis lintas sistem operasi dan memudahkan pencarian instan.",
          competencyTag: "Manajemen Arsip Digital",
        },
        {
          id: "adm_4_q2",
          text: "Komponen paling krusial dalam Notulen Rapat (Minutes of Meeting / MoM) agar keputusan rapat benar-benar dieksekusi adalah...",
          options: [
            "Tabel Action Items yang jelas memuat: Tugas Spesifik, Penanggung Jawab (PIC), Tenggat Waktu (Deadline), dan Status",
            "Transkrip percakapan setiap kalimat peserta dari menit pertama hingga akhir",
            "Hanya daftar nama peserta yang hadir tanpa keputusan rapat",
            "Mengirimkan MoM 2 minggu setelah rapat berakhir",
          ],
          answerIndex: 0,
          explanation: "MoM yang dikirim dalam 24 jam dengan tabel Action Items (What, Who, When) memastikan akuntabilitas tindak lanjut antar divisi.",
          competencyTag: "Korespondensi Bisnis",
        },
        {
          id: "adm_4_q3",
          text: "Di Google Sheets, fungsi apa yang digunakan untuk menarik data secara live dari file Spreadsheet cabang lain ke Spreadsheet rekap pusat?",
          options: [
            "`IMPORTRANGE(\"url_spreadsheet\", \"Sheet1!A1:F500\")`",
            "`CONCATENATE()`",
            "`PROPER()`",
            "`LEN()`",
          ],
          answerIndex: 0,
          explanation: "`IMPORTRANGE` menghubungkan dua file Google Sheets secara dinamis sehingga tim pusat melihat update cabang secara real-time tanpa copy-paste manual.",
          competencyTag: "Google Workspace",
        },
      ],
    },
  ],

  "ai-prompt-automation": [
    {
      id: "ai_4",
      title: "Membangun AI Agent, Function/Tool Calling, & Workflow Automation Andal",
      xp: 170,
      estimatedMinutes: 22,
      contentMarkdown: `### 🤖 Dari Chatbot Statis ke AI Agent: Tool Calling, Orchestration, & Guardrails
**AI Agent** berbeda dari chat biasa karena ia memiliki **Tools (Function Calling)** untuk membaca database, mencari dokumen, atau memicu aksi API secara terstruktur dalam loop *Plan → Act → Observe → Verify*. Kunci membangun agen yang andal di produksi adalah membatasi ruang lingkup tool (*least privilege*), mendefinisikan skema argumen ketat, membatasi jumlah iterasi (*max steps*), dan menyediakan fallback deterministik.`,
      questions: [
        {
          id: "ai_4_q1",
          text: "Apa peran utama mekanisme Function Calling / Tool Calling pada arsitektur AI Agent modern?",
          options: [
            "Memungkinkan LLM meminta aplikasi mengeksekusi fungsi/API terdefinisi dengan argumen JSON terstruktur (mis. cek stok/invoice real-time) alih-alih menebak data",
            "Membiarkan LLM mengeksekusi perintah shell root sembarangan di server",
            "Menghapus kebutuhan autentikasi pengguna pada API backend",
            "Menggantikan seluruh database relasional dengan teks prompt",
          ],
          answerIndex: 0,
          explanation: "Tool Calling menghubungkan penalaran bahasa LLM dengan sumber data & aksi deterministik yang tervalidasi sehingga menghilangkan halusinasi data real-time.",
          competencyTag: "AI Agent & Tool Calling",
        },
        {
          id: "ai_4_q2",
          text: "Mengapa setiap AI Agent loop (ReAct / Multi-step) wajib dilengkapi batas `maxSteps` dan timeout di kode backend?",
          options: [
            "Mencegah infinite loop pemanggilan tool yang menguras kuota token, biaya API, dan menggantung request pengguna",
            "Agar agen tidak pernah bisa memanggil lebih dari 0 tool",
            "Untuk memaksa model menurunkan akurasi jawaban",
            "Karena protokol HTTP melarang respon di bawah 5 detik",
          ],
          answerIndex: 0,
          explanation: "Tanpa batas iterasi (`maxSteps`) dan timeout, kegagalan satu tool dapat memicu agen mencoba ulang tanpa henti hingga membengkakkan biaya dan latensi.",
          competencyTag: "AI Reliability",
        },
        {
          id: "ai_4_q3",
          text: "Kapan sebaiknya Anda memilih Workflow deterministik (langkah kode tetap + 1 panggilan LLM) dibandingkan Autonomous Agent terbuka?",
          options: [
            "Ketika alur proses bisnisnya sudah jelas dan berulang (mis. ekstraksi invoice → validasi → simpan DB) karena jauh lebih cepat, murah, dan mudah diprediksi",
            "Tidak pernah; Autonomous Agent harus selalu dipakai bahkan untuk penjumlahan sederhana",
            "Hanya jika perusahaan tidak punya akses internet",
            "Hanya untuk menggambar ilustrasi",
          ],
          answerIndex: 0,
          explanation: "Prinsip engineering AI terbaik: gunakan pola paling sederhana yang menyelesaikan masalah—workflow deterministik unggul dalam reliabilitas dan biaya untuk alur terstruktur.",
          competencyTag: "AI Workflow Automation",
        },
      ],
    },
  ],

  "product-management-growth": [
    {
      id: "pm_4",
      title: "Pricing Strategy, Stakeholder Alignment, & Eksperimen Product Analytics",
      xp: 160,
      estimatedMinutes: 22,
      contentMarkdown: `### 💎 Monetisasi Produk, Penyelarasan Stakeholder, & Keputusan Berbasis Data
Seorang Product Manager tidak bekerja di ruang hampa. Selain merancang fitur, PM mengelola **model monetisasi / pricing** (Freemium, Tiered SaaS, B2B Partner) dan **menyelaraskan ekspektasi lintas stakeholder** (CEO, Sales, Engineering, Design, Legal) menggunakan bukti data eksperimen dan narasi *trade-off* yang objektif.`,
      questions: [
        {
          id: "pm_4_q1",
          text: "Seorang eksekutif meminta menambahkan fitur besar di tengah sprint yang sedang berjalan padahal kapasitas tim penuh. Pendekatan Stakeholder Alignment terbaik oleh PM adalah...",
          options: [
            "Menunjukkan dampak terhadap target sprint saat ini secara transparan dan menawarkan opsi trade-off (fitur mana yang digeser bila permintaan baru masuk)",
            "Langsung mengiyakan dan menyuruh engineer lembur diam-diam",
            "Menolak mentah-mentah tanpa menjelaskan data kapasitas maupun prioritas",
            "Menghapus fase pengujian QA agar semua fitur muat dalam satu sprint",
          ],
          answerIndex: 0,
          explanation: "PM profesional menyelaraskan stakeholder melalui transparansi kapasitas dan trade-off berbasis dampak, bukan sekadar berkata 'ya' ke semua hal atau menolak tanpa data.",
          competencyTag: "Stakeholder Management",
        },
        {
          id: "pm_4_q2",
          text: "Dalam model bisnis Freemium / B2B2C EdTech, di mana posisi paywall atau monetisasi yang paling sehat agar tidak mematikan pertumbuhan organik?",
          options: [
            "Setelah pengguna merasakan nilai inti (Aha! Moment) secara gratis, lalu monetisasi pada kebutuhan lanjutan bernilai tinggi atau paket korporasi/mitra B2B",
            "Memasang paywall di halaman login sebelum pengguna bisa melihat isi platform sama sekali",
            "Menyembunyikan harga hingga pengguna selesai mengisi 20 halaman formulir",
            "Mengenakan biaya setiap kali pengguna membuka halaman profil sendiri",
          ],
          answerIndex: 0,
          explanation: "Monetisasi berkelanjutan menyelaraskan harga dengan nilai nyata (value metric) setelah kepercayaan dan kebiasaan pengguna terbentuk.",
          competencyTag: "Pricing & Monetization",
        },
        {
          id: "pm_4_q3",
          text: "Apa yang dimaksud dengan 'Leading Indicator' dibanding 'Lagging Indicator' dalam Product Analytics?",
          options: [
            "Leading Indicator (mis. D1 Activation) memprediksi tren lebih awal sehingga tim bisa bertindak cepat; Lagging Indicator (mis. Revenue Kuartalan) baru terlihat belakangan",
            "Leading Indicator hanya dipakai oleh tim Finance",
            "Lagging Indicator selalu lebih cepat berubah setiap jam",
            "Keduanya tidak saling berhubungan satu sama lain",
          ],
          answerIndex: 0,
          explanation: "Memantau Leading Indicator memungkinkan tim produk mendeteksi penurunan retensi atau konversi berminggu-minggu sebelum berdampak pada pendapatan kuartalan.",
          competencyTag: "Product Analytics",
        },
      ],
    },
  ],

  "cloud-devops-security": [
    {
      id: "dev_4",
      title: "CI/CD Pipeline Otomatis (GitHub Actions), Secret Management, & Zero-Downtime Deploy",
      xp: 170,
      estimatedMinutes: 22,
      contentMarkdown: `### 🚀 CI/CD Pipeline Modern, Manajemen Rahasia (Secrets), & Strategi Deployment Aman
Deployment manual lewat SSH/FTP rentan kesalahan manusia dan downtime berkepanjangan. Pipeline **CI/CD (Continuous Integration / Continuous Deployment)** mengotomatiskan gerbang kualitas (*typecheck → unit/integration test → security scan → build artifact → deploy*) pada setiap Pull Request dan menerapkan strategi **Rolling / Blue-Green / Canary Deployment** agar rilis produksi berlangsung tanpa memutus layanan pengguna.`,
      questions: [
        {
          id: "dev_4_q1",
          text: "Urutan gerbang (gates) yang paling tepat dalam workflow CI GitHub Actions sebelum kode di-merge ke branch `main` adalah...",
          options: [
            "Install deterministik (`npm ci`) → Typecheck/Lint → Automated Tests → Production Build",
            "Langsung deploy ke produksi dulu, baru jalankan test minggu depan",
            "Jalankan build tanpa install dependencies",
            "Hanya mengecek jumlah baris kode yang diubah",
          ],
          answerIndex: 0,
          explanation: "Mengurutkan pemeriksaan cepat (lint/typecheck) → test → build memutus umpan balik error lebih dini dan menjamin branch `main` selalu dalam kondisi siap rilis.",
          competencyTag: "CI/CD Pipeline",
        },
        {
          id: "dev_4_q2",
          text: "Jika sebuah API key produksi tidak sengaja ter-commit ke repositori Git, tindakan remediasi yang WAJIB dilakukan adalah...",
          options: [
            "Segera cabut/rotasi (revoke & rotate) API key tersebut di provider, pindahkan ke Secret Manager, dan bersihkan riwayat Git jika diperlukan",
            "Cukup hapus barisnya di commit berikutnya; key lama tetap aman dipakai",
            "Ubah nama variabelnya di file `.env` tanpa mengganti nilai key",
            "Menambahkan file tersebut ke `.gitignore` setelah terlanjur ter-push tanpa rotasi key",
          ],
          answerIndex: 0,
          explanation: "Begitu secret masuk ke commit Git (terutama remote), anggap secret tersebut sudah bocor permanen—rotasi/pencabutan kunci adalah satu-satunya langkah aman mutlak.",
          competencyTag: "Secret Management",
        },
        {
          id: "dev_4_q3",
          text: "Apa keunggulan utama strategi Canary Deployment (mis. 10% trafik ke versi baru dulu) dibanding Big-Bang Deployment (100% langsung)?",
          options: [
            "Membatasi radius dampak (blast radius) jika ada bug tersembunyi di produksi dan memungkinkan rollback instan sebelum 90% pengguna lain terdampak",
            "Menghilangkan kebutuhan monitoring error rate",
            "Membuat server tidak membutuhkan database",
            "Memperbesar ukuran Docker image secara otomatis",
          ],
          answerIndex: 0,
          explanation: "Canary rollout memungkinkan tim memvalidasi error rate dan latensi nyata di produksi dengan risiko minimal sebelum mempromosikan ke 100% trafik.",
          competencyTag: "Zero-Downtime Deployment",
        },
      ],
    },
  ],
};
