import type { LessonDeepContent } from "./types.js";

export const BUSINESS_PRODUCT_AI_LESSONS: Record<string, LessonDeepContent> = {
  // ======================== UI/UX TELKOM ========================
  u1: {
    deepCoreMarkdown: `### 🎨 Psikologi Gestalt, Hierarki Visual, & Hukum UX dalam Desain Produk
Desain antarmuka yang intuitif tidak membuat pengguna berpikir keras. Lima hukum **Psikologi Gestalt & UX** berikut menjadi fondasi tata letak aplikasi kelas dunia:

| Prinsip Gestalt / UX | Makna Kognitif | Penerapan Konkret di UI |
|---|---|---|
| **Proximity (Kedekatan)** | Elemen yang berdekatan dianggap satu kelompok fungsional | Label input berjarak \`6px\` dari field-nya, tapi berjarak \`20px\` dari field berikutnya |
| **Similarity (Keserupaan)** | Bentuk/warna serupa dipersepsikan punya fungsi sama | Semua tombol aksi utama pakai warna aksen konsisten; aksi destruktif pakai merah |
| **Visual Hierarchy** | Mata memindai dari elemen paling kontras → sekunder → tersier | Gunakan skala tipografi jelas (Judul \`24px bold\`, subjudul \`14px\`, metadata \`12px muted\`) |
| **Fitts's Law** | Target lebih besar & dekat ibu jari lebih cepat diklik | Tombol CTA utama di mobile minimal tinggi \`44×44px\` dan berada di *thumb zone* bawah |
| **Hick's Law** | Makin banyak pilihan sekaligus, makin lama waktu keputusan | Batasi item navigasi primer ke **5–7 menu** dan pecah form panjang menjadi bertahap |

#### Grid 8pt & Whitespace Strategis
Gunakan kelipatan **8px** (\`8, 16, 24, 32, 48px\`) untuk seluruh padding, margin, dan gap agar ritme visual terasa rapi otomatis tanpa menebak angka acak.`,
    caseStudy2026:
      "Saat tim desain digital Telkom/MyTelkomsel merombak layar beranda layanan 2026, memangkas jumlah ikon promo padat dari 16 menjadi 6 kategori utama berdasar **Hick's Law** dan memperjelas kontras tombol *Beli Paket* menurunkan waktu pencarian fitur dari 24 detik menjadi 7 detik.",
    cheatSheet2026: [
      "**Aturan 60-30-10 Warna**: 60% warna netral permukaan (putih/abu gelap), 30% warna sekunder/border/teks, 10% warna aksen primer untuk CTA utama.",
      "**Satu Primary CTA per Layar**: Jika ada 4 tombol sama-sama berwarna hijau mencolok, pengguna kehilangan arah prioritas.",
      "**Whitespace Bukan Ruang Kosong Sia-Sia**: Ruang lega meningkatkan keterbacaan teks hingga 20% dan memberi kesan produk premium.",
    ],
    commonTraps2026: [
      "**Jebakan Jarak Label Sama Rata**: Memberi jarak atas dan bawah label input sama persis (`12px`) membuat pengguna bingung label tersebut milik input atas atau bawah (melanggar *Law of Proximity*).",
      "**Over-Decoration (Terlalu Banyak Gradient & Shadow)**: Elemen dekoratif berlebihan menenggelamkan informasi inti dan memperlambat pemindaian mata.",
    ],
    templateTitle2026: "Checklist Audit Visual Hierarchy & Gestalt 10 Poin Sebelum Handoff",
    templateLanguage: "markdown",
    workTemplate2026: `[ ] Skala spasi konsisten kelipatan 4px / 8px (8, 16, 24, 32px)
[ ] Hanya ada 1 tombol Primary CTA paling dominan pada tiap viewport
[ ] Label form lebih dekat ke input-nya daripada ke grup input sebelumnya (Proximity)
[ ] Ukuran area sentuh tombol mobile minimal 44x44px (Fitts's Law)
[ ] Jumlah opsi navigasi tingkat atas <= 7 item (Hick's Law)
[ ] Teks panjang dibatasi max-width 60-75 karakter per baris agar nyaman dibaca`,
    stepByStepGuide2026: [
      "Lakukan *Squint Test* (sipitkan mata 3 detik saat melihat desain): elemen terpenting harus menjadi yang pertama terlihat.",
      "Rapikan seluruh jarak elemen mengikuti sistem 8pt grid dan aturan Proximity.",
      "Pastikan setiap halaman punya hierarki jelas antara Primary, Secondary, dan Ghost button.",
    ],
  },

  uiux_2: {
    deepCoreMarkdown: `### 🧩 Design System Token, Aksesibilitas WCAG AA, & Usability Testing
Produk yang dikerjakan banyak desainer dan engineer membutuhkan **Design System** agar antarmuka konsisten, aksesibel bagi semua pengguna, dan cepat dikembangkan:

#### 1. Arsitektur 3 Lapisan Design Token
- **Primitive Tokens**: Nilai mentah (\`emerald-600 = #059669\`, \`zinc-900 = #18181b\`).
- **Semantic Tokens**: Peran kontekstual (\`bg-surface\`, \`text-primary\`, \`border-subtle\`, \`action-primary\`)—inilah kunci Dark Mode instan tanpa ubah komponen satu per satu!
- **Component Tokens**: Spesifik komponen (\`button-primary-bg\`, \`input-focus-ring\`).

#### 2. Standar Aksesibilitas WCAG 2.1 AA (Wajib Industri)
- **Kontras Warna Teks Normal**: Minimal **4,5 : 1**; teks besar (\`≥18pt\` atau \`≥14pt bold\`): minimal **3 : 1**.
- **Jangan Hanya Mengandalkan Warna**: Status error/sukses wajib disertai **ikon + teks**, bukan hanya border merah/hijau (ramah buta warna!).
- **Keyboard Focus Visible**: Seluruh tombol, tab, dan modal harus bisa dinavigasi dengan \`Tab\` & \`Esc\`.

#### 3. 5-User Usability Testing (Jakob Nielsen)
Menguji prototipe pada **5 partisipan representatif** dengan skenario tugas nyata (*think-aloud protocol*) sudah cukup mengungkap **~85% masalah kegunaan utama** sebelum satu baris kode pun ditulis!`,
    caseStudy2026:
      "Pada layanan publik digital dan perbankan Indonesia 2026, audit **WCAG AA** mulai menjadi syarat wajib agar aplikasi ramah bagi pengguna lansia dan penyandang disabilitas penglihatan. Mengganti teks abu-abu pudar (`#9ca3af` di atas putih, kontras 2,5:1 ❌) menjadi `#52525b` (kontras 7,3:1 ✅) langsung memperbaiki keterbacaan di luar ruangan.",
    cheatSheet2026: [
      "**Kontras WCAG AA**: Teks biasa **≥ 4,5:1**, teks besar/ikon UI **≥ 3:1**.",
      "**Jangan Bertanya 'Apakah Anda Suka Desain Ini?' saat Usability Test**: Amati perilaku nyata lewat skenario (*'Coba selesaikan pembelian tiket untuk besok'*), ukur *Task Completion Rate* dan *Time on Task*.",
      "**Dokumentasikan 5 State Komponen**: Setiap komponen di Design System wajib punya state: *Default, Hover, Focus, Disabled, Loading/Error*.",
    ],
    commonTraps2026: [
      "**Placeholder Menggantikan Label**: Menghilangkan `<label>` dan hanya menaruh petunjuk di `placeholder` membuat pengguna lupa isi field begitu mulai mengetik dan merusak *screen reader*.",
      "**Leading Question saat Wawancara Pengguna**: Menanyakan *'Bukankah tombol ini mudah ditemukan?'* menciptakan bias kesopanan.",
    ],
    templateTitle2026: "Skrip Skenario Usability Testing 5 Partisipan (Siap Pakai)",
    templateLanguage: "markdown",
    workTemplate2026: `## Protokol Usability Testing (Durasi 20 Menit / Partisipan)
1. Pembukaan (2 mnt) : "Yang kami uji adalah desain aplikasi, BUKAN kemampuan Anda. Silakan ucapkan apa yang Anda pikirkan (think aloud)."
2. Tugas 1 (5 mnt)   : "Bayangkan Anda ingin mendaftar kelas dan mengunduh sertifikat. Tunjukkan langkah yang akan Anda lakukan."
3. Tugas 2 (5 mnt)   : "Coba temukan cara mengubah target belajar mingguan Anda."
4. Metrik Pengamatan :
   - Task Success Rate : [Berhasil Mandiri / Berhasil dengan Bantuan / Gagal]
   - Time on Task      : [Detik]
   - Titik Friksi      : [Catat klik salah, ragu-ragu, atau kebingungan label]`,
    stepByStepGuide2026: [
      "Audit rasio kontras teks utama dan tombol di prototipe Anda agar seluruhnya lolos minimal 4,5:1 (WCAG AA).",
      "Lengkapi seluruh state interaktif komponen (Default, Hover, Focus, Loading, Empty, Error) di Figma sebelum handoff.",
      "Jalankan uji coba singkat ke 5 pengguna dengan skenario tugas konkret tanpa memberi petunjuk klik.",
    ],
  },

  // ======================== DIGITAL MARKETING ========================
  dm1: {
    deepCoreMarkdown: `### 📈 Membedah Funnel Metrik Performance Ads (Impressions → ROAS)
Performance Marketing bukan sekadar "bakar anggaran untuk banyak klik", melainkan mendiagnosis **di tahap funnel mana kebocoran terjadi** melalui 5 metrik utama:

| Metrik | Rumus | Diagnosis Jika Buruk |
|---|---|---|
| **CPM** (*Cost per 1000 Impressions*) | $(\\text{Ad Spend} / \\text{Impressions}) \\times 1000$ | Audiens terlalu sempit / kompetitif atau kualitas materi iklan rendah |
| **CTR** (*Click-Through Rate*) | $(\\text{Clicks} / \\text{Impressions}) \\times 100\\%$ | **Hook kreatif/visual & copy gagal menarik perhatian** (target sehat ≥1,5–2%) |
| **CPC** (*Cost per Click*) | $\\text{Ad Spend} / \\text{Clicks}$ | Dampak gabungan CPM tinggi + CTR rendah |
| **CVR** (*Conversion Rate*) | $(\\text{Purchases} / \\text{Landing Views}) \\times 100\\%$ | **Landing page lambat, harga tidak sesuai ekspektasi, atau checkout ribet** |
| **CPA / ROAS** | $\\text{CPA} = \\text{Spend}/\\text{Order}$ · $\\text{ROAS} = \\text{Revenue}/\\text{Spend}$ | Profitabilitas akhir kampanye iklan |

#### Contoh Diagnostik Cepat
Jika **CTR tinggi (3,2%)** tetapi **CVR anjlok (0,3%)**, masalahnya **BUKAN di materi iklan**, melainkan di *landing page*, penawaran tidak sinkron (*clickbait*), atau ongkir/metode bayar di halaman checkout!`,
    caseStudy2026:
      "Pada kampanye Meta Ads & TikTok Shop Ads brand lokal Indonesia 2026, algoritma AI targeting (Advantage+) sudah sangat pintar mencari pembeli—sehingga **70% performa kampanye kini ditentukan oleh kualitas *creative hook* 3 detik pertama** dan kecepatan *landing page* (<2,5 detik di 4G).",
    cheatSheet2026: [
      "**Hook Rate (3-Second Video View / Impressions)**: Target ≥ 25–30%. Jika rendah, ganti 3 detik pembuka video/headline pertama.",
      "**Jangan Terkecoh Vanity Metrics**: Likes & Views tinggi tanpa konversi tidak membayar biaya iklan; optimalkan objektif kampanye langsung ke *Purchase / Qualified Lead*.",
      "**Uji 1 Variabel Sekali Jalan**: Saat melakukan A/B test iklan, pisahkan pengujian *Creative/Hook*, *Offer*, dan *Landing Page* agar tahu faktor mana yang benar-benar menang.",
    ],
    commonTraps2026: [
      "**Mematikan Iklan Terlalu Cepat (Learning Phase)**: Mengubah budget/targeting setiap 6 jam mereset fase belajar algoritma Meta/TikTok Ads.",
      "**Salah Membaca CTR Tinggi + CPA Mahal**: Tetap menambah anggaran ke iklan ber-CTR tinggi padahal landing page-nya gagal mengonversi justru memperbesar kerugian.",
    ],
    templateTitle2026: "Matriks Diagnosa Kebocoran Funnel Iklan Digital",
    templateLanguage: "markdown",
    workTemplate2026: `Skenario Data Kampanye             -> Akar Masalah         -> Tindakan Perbaikan
----------------------------------------------------------------------------------
CPM Tinggi + CTR Rendah (<0.8%)    -> Creative/Audience    -> Ganti hook 3 detik awal & perluas audiens
CTR Tinggi (>2%) + CVR Rendah      -> Landing Page / Offer -> Percepat loading, perjelas harga & testimoni
Add-to-Cart Tinggi + Purchase Kecil-> Checkout Friction    -> Tambah opsi QRIS/COD & transparan ongkir
ROAS Tinggi + Frequency > 4.0      -> Ad Fatigue           -> Rotasi materi kreatif baru sebelum CPA naik`,
    stepByStepGuide2026: [
      "Hitung seluruh rantai metrik dari CPM → CTR → CPC → CVR → CPA → ROAS pada spreadsheet evaluasi mingguan.",
      "Identifikasi satu titik terlemah (bottleneck) pada funnel sebelum mengubah seluruh kampanye sekaligus.",
      "Siapkan minimal 3 variasi *creative hook* baru setiap 2 minggu untuk mencegah *ad fatigue*.",
    ],
  },

  mkt_2: {
    deepCoreMarkdown: `### 💹 Unit Economics Pemasaran: CAC, LTV, ROAS Breakeven, & Retargeting
Kampanye dengan **ROAS 3x** bisa saja **RUGI BESAR** jika margin produk Anda hanya 25%! Itulah mengapa Performance Marketer wajib menguasai **Unit Economics**:

#### 1. Rumus Wajib ROAS Breakeven
$$\\text{ROAS Breakeven} = \\frac{1}{\\text{Gross Margin (\\%)}}$$
- Contoh: Produk harga Rp200.000, HPP + biaya kirim/fee marketplace Rp120.000 → Gross Profit = Rp80.000 (**Gross Margin = 40%**).
- Maka $\\text{ROAS Breakeven} = \\frac{1}{0,40} = \\mathbf{2,5\\times}$.
- Artinya: ROAS **2,0x = RUGI**, ROAS **2,5x = Impas (BEP)**, dan ROAS **>2,5x = Profit**!

#### 2. Rasio Sehat LTV : CAC
- **CAC (*Customer Acquisition Cost*)**: Total biaya marketing & sales ÷ jumlah pelanggan baru.
- **LTV (*Lifetime Value*)**: $\\text{AOV} \\times \\text{Gross Margin} \\times \\text{Frekuensi Repeat Order}$.
- **Standar Industri Sehat**: **LTV : CAC ≥ 3 : 1** dengan *Payback Period* ideal < 3–6 bulan.

#### 3. Strategi Full-Funnel Retargeting (TOFU – MOFU – BOFU)
- **TOFU (Cold)**: Edukasi masalah & *scroll-stopper hook* (alokasi ~60–70% budget).
- **MOFU (Warm — Engaged/Visited)**: Testimoni, studi kasus, perbandingan produk (~20%).
- **BOFU (Hot — Add to Cart / Checkout)**: Pengingat stok, jaminan garansi, voucher terbatas (~10–15%).`,
    caseStudy2026:
      "Banyak brand D2C skincare & F&B Indonesia di 2026 bertahan dari kenaikan biaya iklan (CPM) bukan dengan menurunkan CPC semata, melainkan dengan **menaikkan AOV lewat bundling produk** (dari Rp120rb ke Rp220rb) serta membangun **CRM WhatsApp/Email retensi** sehingga LTV pelanggan meningkat 2,4x tanpa membayar biaya akuisisi iklan ulang.",
    cheatSheet2026: [
      "**Hitung Breakeven ROAS Sebelum Iklan Tayang**: Margin 25% butuh ROAS > 4,0x; Margin 50% cukup ROAS > 2,0x.",
      "**Kontrol Frequency di Retargeting**: Jika *Frequency* BOFU sudah > 5–7 dalam 7 hari, pengguna mulai jengkel dan CPA akan melonjak—segera batasi budget retargeting atau ganti angle iklan.",
      "**3 Tuas Profitabilitas Tanpa Menurunkan CPM**: *(1) Naikkan AOV lewat bundle/upsell, (2) Naikkan CVR landing page, (3) Naikkan Repeat Purchase Rate lewat CRM*.",
    ],
    commonTraps2026: [
      "**Menghitung ROAS dari Omzet Tanpa Memotong Fee Platform & Diskon**: Di marketplace 2026, biaya admin + gratis ongkir + voucher bisa memakan 12–18% harga jual—wajib dimasukkan ke perhitungan margin bersih!",
      "**Menyalahkan Iklan Saat Retensi Buruk**: Jika produk tidak memicu pembelian ulang, CAC akan terus memakan seluruh laba perusahaan.",
    ],
    templateTitle2026: "Kalkulator Unit Economics & ROAS Breakeven Kampanye",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Perhitungan Margin & ROAS Breakeven
- Harga Jual (AOV)         : Rp 250.000
- HPP Produk               : Rp 100.000
- Fee Platform & Packing   : Rp  37.500 (15%)
- Contribution Profit/Order: Rp 112.500 (Margin = 45%)
- Max CPA Breakeven        : Rp 112.500
- ROAS Breakeven           : 1 / 0,45 = 2,22x
- Target ROAS Profit (20%) : >= 3,20x

## 2. Cek Kesehatan LTV : CAC
- Estimasi Repeat 12 Bulan : 2,5x order
- LTV (Contribution)       : 2,5 x Rp 112.500 = Rp 281.250
- Target CAC Sehat (1/3)   : <= Rp 93.750`,
    stepByStepGuide2026: [
      "Hitung Contribution Margin bersih setelah HPP, biaya admin platform, kemasan, dan subsidi ongkir.",
      "Tetapkan angka ROAS Breakeven dan Max CPA sebagai pagar pengaman sebelum melakukan *scale-up* budget iklan.",
      "Pisahkan kampanye akuisisi (Cold) dan retargeting (Warm/Hot) agar performa keduanya tidak saling menutupi di laporan.",
    ],
  },

  // ======================== FINANCE & ACCOUNTING ========================
  fa1: {
    deepCoreMarkdown: `### 💰 Persamaan Dasar Akuntansi & Keterkaitan 3 Laporan Keuangan
Seluruh akuntansi keuangan modern bertumpu pada satu identitas keseimbangan abadi:
$$\\text{Aset} = \\text{Liabilitas (Kewajiban)} + \\text{Ekuitas (Modal)}$$

#### Mekanisme Saldo Normal Debit & Kredit
| Kelompok Akun | Saldo Normal | Bertambah di | Berkurang di |
|---|---|---|---|
| **Aset** (*Kas, Piutang, Persediaan, Peralatan*) | **Debit** | Debit | Kredit |
| **Beban (*Expenses*)** | **Debit** | Debit | Kredit |
| **Liabilitas** (*Utang Usaha, Utang Bank*) | **Kredit** | Kredit | Debit |
| **Ekuitas** (*Modal Saham, Laba Ditahan*) | **Kredit** | Kredit | Debit |
| **Pendapatan (*Revenue*)** | **Kredit** | Kredit | Debit |

#### Keterkaitan 3 Laporan Keuangan Utama (*Three-Statement Link*)
1. **Laba Rugi (*Income Statement*)** menghasilkan **Laba Bersih (*Net Income*)**.
2. **Laba Bersih** masuk ke **Ekuitas (Laba Ditahan)** di **Neraca (*Balance Sheet*)** dan menjadi baris pertama **Laporan Arus Kas (*Cash Flow*)** metode tidak langsung.
3. **Kas Akhir** di Laporan Arus Kas **WAJIB sama persis** dengan saldo **Kas & Setara Kas** di Neraca!`,
    caseStudy2026:
      "Pada seleksi Credit Analyst & Finance MT perbankan Indonesia 2026 (BCA, Mandiri, BNI), kandidat kerap diuji skenario transaksi akrual seperti **penjualan kredit Rp100 juta dengan HPP Rp60 juta**: Aset Piutang (+100jt) dan Persediaan (-60jt) sehingga total Aset naik `+40jt`, sementara Laba Ditahan di Ekuitas naik `+40jt`—Neraca tetap seimbang walau **Kas belum bertambah Rp0 pun!**",
    cheatSheet2026: [
      "**Prinsip Akrual (PSAK / IFRS)**: Pendapatan dicatat saat barang/jasa **diserahkan** (*earned*), bukan saat uang tunai diterima. Uang muka pelanggan dicatat sebagai **Liabilitas (Pendapatan Diterima di Muka)**.",
      "**Ingat Mnemonik DEALER**: **D**ividend, **E**xpense, **A**sset = bertambah di **Debit**; **L**iability, **E**quity, **R**evenue = bertambah di **Kredit**.",
      "**Depresiasi adalah Beban Non-Kas**: Mengurangi Laba Bersih & nilai buku Aset Tetap, tetapi **tidak mengeluarkan uang kas** (ditambahkan kembali di Arus Kas Operasi).",
    ],
    commonTraps2026: [
      "**Mengira Pembelian Mesin Tunai Mengurangi Laba Langsung**: Membeli aset tetap Rp500 juta hanya memindahkan Kas → Aset Tetap (tidak langsung jadi beban di Laba Rugi; dibebankan bertahap lewat depresiasi).",
      "**Mencatat Uang Muka Pelanggan Sebagai Pendapatan**: Jika layanan belum diberikan, uang muka adalah **Utang (Unearned Revenue)**.",
    ],
    templateTitle2026: "Contoh Jurnal Berpasangan & Dampak 3 Laporan Keuangan",
    templateLanguage: "markdown",
    workTemplate2026: `# Skenario 1: Terima Pinjaman Bank Rp 500 Juta
(Dr) Kas                     Rp 500.000.000   [Aset +]
  (Cr) Utang Bank            Rp 500.000.000   [Liabilitas +]
-> Laba Rugi: Tidak berubah | Arus Kas Pendanaan: +500jt

# Skenario 2: Penjualan Kredit Rp 100 Juta (HPP Rp 65 Juta)
(Dr) Piutang Usaha           Rp 100.000.000   [Aset +]
  (Cr) Pendapatan Penjualan  Rp 100.000.000   [Laba/Ekuitas +]
(Dr) Beban Pokok (HPP)       Rp  65.000.000   [Laba/Ekuitas -]
  (Cr) Persediaan            Rp  65.000.000   [Aset -]
-> Laba Kotor: +35jt | Kas: Rp 0 (belum tertagih!)`,
    stepByStepGuide2026: [
      "Setiap mencatat transaksi, pastikan jumlah sisi Debit selalu 100% sama dengan sisi Kredit.",
      "Telusuri dampaknya ke 3 laporan (Laba Rugi, Neraca, dan Arus Kas) agar memahami perbedaan laba akrual vs kas.",
      "Gunakan mnemonik DEALER saat menentukan saldo normal akun baru.",
    ],
  },

  fin_2: {
    deepCoreMarkdown: `### 🏦 Analisis Rasio Keuangan, Arus Kas vs Laba, & Kesehatan Likuiditas
Perusahaan bisa mencatat **laba bersih miliaran rupiah namun tetap bangkrut** karena kehabisan kas (*cash crunch*) akibat piutang macet atau penumpukan stok. Analis kredit & keuangan mengevaluasi 4 kelompok rasio kunci:

| Kategori | Rasio Inti | Rumus | Patokan Sehat Umum |
|---|---|---|---|
| **Likuiditas** | *Current Ratio* | $\\text{Aset Lancar} / \\text{Liabilitas Lancar}$ | $1,5\\times – 2,5\\times$ (mampu bayar utang jangka pendek) |
| **Likuiditas Ketat** | *Quick Ratio* | $(\\text{Aset Lancar} - \\text{Persediaan}) / \\text{Liab. Lancar}$ | $\\ge 1,0\\times$ (tanpa bergantung jual stok) |
| **Solvabilitas** | *Debt-to-Equity (DER)* | $\\text{Total Utang} / \\text{Total Ekuitas}$ | Berbeda tiap industri; waspada jika $> 2,0\\times$ di sektor siklikal |
| **Profitabilitas** | *Net Profit Margin & ROE* | $\\text{NPM} = \\text{Laba Bersih}/\\text{Omzet}$ · $\\text{ROE} = \\text{Laba Bersih}/\\text{Ekuitas}$ | Tren stabil/meningkat vs kompetitor seindustri |

#### Kualitas Laba & Siklus Konversi Kas (*Cash Conversion Cycle*)
$$\\text{CCC} = \\text{DIO (Hari Stok)} + \\text{DSO (Hari Piutang)} - \\text{DPO (Hari Utang Usaha)}$$
Makin pendek **CCC**, makin cepat uang kembali ke kas perusahaan. Jika **Laba Bersih naik tetapi Arus Kas Operasi (CFO) negatif terus-menerus**, itu adalah **red flag utama** dalam analisis kredit!`,
    caseStudy2026:
      "Dalam studi kasus *Corporate Credit Underwriting* bank BUMN 2026, seorang debitur distributor bahan bangunan melaporkan pertumbuhan omzet +35% dan laba bersih positif, namun **DSO (rata-rata penagihan piutang) melonjak dari 35 hari menjadi 98 hari** dan **CFO negatif selama 3 kuartal berturut-turut**. Analis kredit yang cermat segera mengenali risiko gagal bayar likuiditas di balik laporan laba yang tampak indah.",
    cheatSheet2026: [
      "**Cek Rasio Kualitas Laba (`CFO / Net Income`)**: Perusahaan sehat idealnya memiliki `CFO / Net Income >= 1,0` secara konsisten.",
      "**3 Arus Kas (CFO, CFI, CFF)**: Perusahaan sehat yang sedang ekspansi umumnya memiliki **CFO Positif (+)**, **CFI Negatif (-)** (beli mesin/ekspansi), dan **CFF** sesuai kebutuhan modal.",
      "**Current Ratio Terlalu Tinggi (>5x) Juga Tidak Efisien**: Menandakan kas menganggur tidak produktif atau persediaan menumpuk tak terjual.",
    ],
    commonTraps2026: [
      "**Membandingkan Rasio Lintas Industri Berbeda**: Margin bersih ritel minimarket (~2–4%) wajar jauh lebih kecil daripada perusahaan software SaaS (~20–30%); selalu bandingkan *apple-to-apple* seindustri.",
      "**Mengabaikan Kewajiban Jatuh Tempo 1 Tahun**: Aset tetap (gedung/tanah) bernilai besar tidak bisa langsung dipakai membayar gaji dan utang pemasok bulan depan.",
    ],
    templateTitle2026: "Checklist Evaluasi Kesehatan Kredit & Likuiditas Korporasi",
    templateLanguage: "markdown",
    workTemplate2026: `## Audit Cepat Laporan Keuangan Calon Debitur / Emiten
1. Likuiditas     : Current Ratio >= 1.5x? Quick Ratio >= 1.0x?
2. Kualitas Laba  : Arus Kas Operasi (CFO) positif dan >= Laba Bersih?
3. Modal Kerja    : Apakah DSO (Piutang) atau DIO (Stok) membengkak abnormal?
4. Solvabilitas   : DER terkendali & Interest Coverage (EBIT / Beban Bunga) >= 3x?
5. Kesimpulan     : [LAYAK / LAYAK DENGAN SYARAT / RISIKO TINGGI]`,
    stepByStepGuide2026: [
      "Bandingkan tren Laba Bersih vs Arus Kas Operasi (CFO) minimal dalam 3 periode berturut-turut.",
      "Hitung Current Ratio, Quick Ratio, DER, dan Interest Coverage Ratio untuk mengukur keamanan jangka pendek & panjang.",
      "Selidiki lonjakan piutang atau persediaan yang tumbuh lebih cepat dibanding pertumbuhan penjualan.",
    ],
  },

  // ======================== EXCEL & ADMIN ========================
  adm1: {
    deepCoreMarkdown: `### 📂 Menguasai Pencarian Data Excel: \`XLOOKUP\` vs \`VLOOKUP\` & \`INDEX-MATCH\`
Tes praktik Excel pada seleksi staf administrasi, operasional, dan finance hampir selalu menguji penggabungan dua tabel menggunakan fungsi lookup:

| Fitur | \`VLOOKUP\` (Klasik) | \`XLOOKUP\` (Modern — Rekomendasi) |
|---|---|---|
| **Sintaks** | \`=VLOOKUP(lookup_val, table, col_idx, FALSE)\` | \`=XLOOKUP(lookup_val, lookup_arr, return_arr, "Tidak Ada")\` |
| **Arah Pencarian** | Hanya bisa mencari dari **kiri ke kanan** | Bisa mencari ke **kiri maupun kanan** secara bebas |
| **Default Match** | \`TRUE\` (perkiraan — berbahaya jika lupa!) | \`0\` (**Exact Match** secara default, jauh lebih aman!) |
| **Error Handling** | Harus dibungkus \`IFERROR(..., "Kosong")\` | Sudah ada argumen bawaan ke-4 (\`if_not_found\`) |
| **Tahan Sisip Kolom** | ❌ Rusak jika kolom baru disisipkan di tengah | ✅ Tetap akurat karena merujuk array kolom langsung |

#### Aturan Emas Absolute Reference (\`$\`)
Saat menyalin rumus ke bawah, **kunci rentang tabel referensi dengan \`F4\`** (mis. \`$A$2:$D$500\`), sementara sel kunci pencarian tetap relatif (\`A2\`) agar referensi tabel tidak ikut bergeser turun!`,
    caseStudy2026:
      "Dalam tes Excel staf operasional & HR admin perusahaan Indonesia 2026, peserta diminta mencocokkan 500 baris ID Karyawan dari sheet *Absensi* ke sheet *Master Gaji* untuk menarik Departemen dan Gaji Pokok. Peserta yang lupa memberi `$` pada rentang tabel atau lupa argumen `FALSE` di `VLOOKUP` menghasilkan puluhan error `#N/A` dan angka gaji tertukar!",
    cheatSheet2026: [
      "**Selalu Kunci Rentang dengan `F4` (`$A$2:$A$500`)**: Tekan `F4` sekali untuk kunci baris+kolom (`$A$2`), dua kali untuk kunci baris (`A$2`), tiga kali untuk kunci kolom (`$A2`).",
      "**Wajib `FALSE` atau `0` pada `VLOOKUP`**: Jangan pernah mengosongkan argumen ke-4 `VLOOKUP`, karena default `TRUE` akan mengembalikan data salah bila tabel tidak terurut A–Z!",
      "**Fallback Jika Excel Lama Tidak Punya `XLOOKUP`**: Gunakan kombinasi `=IFERROR(INDEX($A$2:$A$500, MATCH(E2, $B$2:$B$500, 0)), \"-\")` untuk mencari ke arah kiri.",
    ],
    commonTraps2026: [
      "**Error `#N/A` Akibat Spasi Tersembunyi atau Teks vs Angka**: `'INV-001 '` (ada spasi di akhir) tidak cocok dengan `'INV-001'`; bersihkan dulu dengan `TRIM()` atau ubah format angka dengan `VALUE()`.",
      "**Mengetik Nomor Kolom Manual pada Tabel Lebar**: Kesalahan menghitung kolom ke-7 vs ke-8 pada `VLOOKUP` sangat sering terjadi—gunakan `XLOOKUP` agar tidak perlu menghitung indeks kolom.",
    ],
    templateTitle2026: "Rumus Lookup Siap Pakai (XLOOKUP, VLOOKUP, & INDEX-MATCH)",
    templateLanguage: "excel",
    workTemplate2026: `=XLOOKUP(A2, Master!$A$2:$A$500, Master!$D$2:$D$500, "Data Tidak Ditemukan")

=IFERROR(VLOOKUP(TRIM(A2), Master!$A$2:$E$500, 4, FALSE), "Data Tidak Ditemukan")

=IFERROR(INDEX(Master!$A$2:$A$500, MATCH(A2, Master!$C$2:$C$500, 0)), "-")`,
    stepByStepGuide2026: [
      "Bersihkan spasi berlebih pada kolom kunci di kedua sheet menggunakan `TRIM()` sebelum melakukan lookup.",
      "Gunakan `XLOOKUP` (atau `INDEX-MATCH` jika kompatibilitas lama) dan kunci semua array referensi dengan `$` (`F4`).",
      "Uji rumus pada baris pertama, tengah, dan terakhir untuk memastikan tidak ada `#N/A` tak terduga.",
    ],
  },

  adm_2: {
    deepCoreMarkdown: `### 📊 \`SUMIFS\`, Data Cleaning Otomatis, & Pivot Table Dashboard
Setelah data berhasil digabungkan, tugas utama staf admin, finance, dan operasional adalah **membersihkan data kotor**, **merekap angka multi-kriteria**, dan **menyajikan laporan interaktif**:

#### 1. Fungsi Rekap Multi-Kriteria (\`SUMIFS\` & \`COUNTIFS\`)
- \`=SUMIFS(sum_range, criteria_range1, criteria1, criteria_range2, criteria2)\`
- Contoh: Menjumlahkan total penjualan cabang **"Jakarta"** yang berstatus **"Lunas"** pada bulan **"November"**.
- *Ingat*: Pada \`SUMIFS\`, **\`sum_range\` berada di argumen PERTAMA** (berbeda dengan \`SUMIF\` lama yang menaruh \`sum_range\` di akhir!).

#### 2. Jurus Data Cleaning 3 Menit
- \`=TRIM(CLEAN(PROPER(A2)))\` → Menghapus spasi ganda, karakter tak terlihat hasil ekspor sistem, sekaligus merapikan huruf kapital nama orang/kota.
- **Remove Duplicates** (\`Data → Remove Duplicates\`) dan **Text to Columns** untuk memecah kode berbatas koma/strip.
- **Format as Table (\`Ctrl + T\`)**: Mengubah data mentah menjadi *Excel Table* agar Pivot Table dan rumus otomatis meluas saat baris bulan baru ditambahkan!

#### 3. Pivot Table + Slicer Dashboard
Seret *Wilayah/Cabang* ke **Rows**, *Bulan* ke **Columns**, *Total Penjualan* ke **Values (Sum)**, lalu tambahkan **Slicer** untuk filter interaktif 1-klik bagi manajemen.`,
    caseStudy2026:
      "Pada tes kerja Admin Operasional & Sales Ops 2026, kandidat diberikan file CSV ekspor sistem berantakan (nama kota campuran `'jakarta '`, `'JAKARTA'`, `'Jakarta'`, format tanggal teks, dan baris duplikat) lalu diberi waktu 20 menit membuat **Dashboard Rekap Omzet per Cabang & Status Pembayaran**. Mengonversi tabel ke `Ctrl+T` + `TRIM` + Pivot Table Slicer menyelesaikannya dalam 8 menit dengan 0 error.",
    cheatSheet2026: [
      "**Ubah Range Jadi Table (`Ctrl + T`) Sebelum Buat Pivot**: Data baru yang ditempel di bawah tabel akan langsung masuk ke Pivot cukup dengan klik *Refresh All*.",
      "**Gunakan Wildcard `*` pada `SUMIFS`**: `\"*Jakarta*\"` mencocokkan semua teks yang mengandung kata Jakarta.",
      "**Shortcut Hemat Waktu**: `Ctrl + Shift + L` (Filter), `Ctrl + T` (Table), `Alt + =` (AutoSum), `Ctrl + ;` (Tanggal hari ini).",
    ],
    commonTraps2026: [
      "**Ukuran Rentang Tidak Sama pada `SUMIFS`**: Jika `sum_range` adalah `D2:D100` tetapi `criteria_range` adalah `B2:B105`, Excel langsung memunculkan error `#VALUE!`.",
      "**Lupa Refresh Pivot Table**: Pivot Table tidak otomatis berubah saat data sumber diedit—selalu klik kanan → **Refresh** sebelum mengirim laporan!",
    ],
    templateTitle2026: "Paket Rumus Rekap Multi-Kriteria & Pembersihan Data Excel",
    templateLanguage: "excel",
    workTemplate2026: `=TRIM(CLEAN(PROPER(A2)))

=SUMIFS(Sales!$E$2:$E$1000, Sales!$B$2:$B$1000, "Jakarta", Sales!$F$2:$F$1000, "Lunas")

=COUNTIFS(Sales!$F$2:$F$1000, "Lunas", Sales!$E$2:$E$1000, ">=1000000")

=AVERAGEIFS(Sales!$E$2:$E$1000, Sales!$B$2:$B$1000, "Bandung", Sales!$F$2:$F$1000, "Lunas")`,
    stepByStepGuide2026: [
      "Rapikan teks dan hapus duplikat di sheet sumber, lalu tekan `Ctrl + T` untuk menjadikannya Excel Table.",
      "Gunakan `SUMIFS` / `COUNTIFS` untuk kartu ringkasan KPI dengan rentang baris yang persis sama.",
      "Bangun Pivot Table + Slicer kategori/bulan dan selalu klik *Refresh All* sebelum mengekspor ke PDF/manajemen.",
    ],
  },

  // ======================== AI PROMPT & AUTOMATION ========================
  ai_1: {
    deepCoreMarkdown: `### 🤖 Arsitektur Prompt Terstruktur: RC-CF (Role, Context, Constraints, Few-Shot)
Perbedaan antara output AI yang generik (*"terdengar seperti robot"*) dan output siap kerja terletak pada **spesifisitas struktur prompt**:

| Komponen Prompt | Fungsi Utama | Contoh Konkret |
|---|---|---|
| **Role (Peran)** | Mengarahkan kosakata, sudut pandang, & standar kualitas | *"Bertindaklah sebagai Senior QA Engineer di fintech Indonesia..."* |
| **Context (Konteks)** | Memberi fakta bisnis, audiens, dan batasan nyata | *"Audiens adalah tim bisnis non-teknis; proyek memakai Node.js & PostgreSQL."* |
| **Task & Constraints** | Menentukan tugas spesifik, panjang, nada, & **larangan tegas** | *"Buat 5 test case prioritas tinggi; dilarang mengarang endpoint di luar daftar berikut."* |
| **Few-Shot Examples** | Memberi 1–2 contoh pasangan Input → Output ideal | Menunjukkan persis format tabel/JSON dan gaya bahasa yang diharapkan |
| **Output Format** | Mengunci struktur keluaran agar siap disalin/diparse | *"Keluarkan dalam tabel Markdown 4 kolom: ID, Skenario, Ekspektasi, Prioritas."* |

#### Teknik Delimiter & Anti-Halusinasi
Pisahkan instruksi dari data mentah menggunakan pembatas eksplisit (\`\`\` \`\`\` atau \`<dokumen>...</dokumen>\`) dan tambahkan instruksi eksplisit: *"Jika informasi tidak tersedia dalam dokumen yang diberikan, jawab 'Data tidak tersedia'—jangan berasumsi."*`,
    caseStudy2026:
      "Pada alur kerja tim operasional & engineering perusahaan Indonesia 2026, standar *Prompt Library* internal memakai **Few-Shot + Delimiter XML** untuk meringkas tiket keluhan pelanggan dan menyusun draf PRD. Pendekatan ini memangkas waktu revisi output AI dari rata-rata 4 kali iterasi menjadi hanya 1 kali review ringan.",
    cheatSheet2026: [
      "**Selalu Beri 2 Contoh (Few-Shot) untuk Gaya Spesifik**: Satu contoh yang baik sering jauh lebih efektif daripada 3 paragraf penjelasan aturan gaya bahasa.",
      "**Gunakan Delimiter Jelas (`<data>...</data>`)**: Mencegah model kebingungan membedakan mana instruksi sistem dan mana teks dokumen pengguna (*prompt injection*).",
      "**Tambahkan Escape Hatch**: Izinkan model menjawab `'Tidak ditemukan di sumber'` agar tidak memaksa mengarang fakta (*hallucination*).",
    ],
    commonTraps2026: [
      "**Prompt Terlalu Samar ('Buatkan Strategi Marketing Terbaik')**: Menghasilkan daftar klise umum tanpa konteks anggaran, produk, atau target pasar Indonesia.",
      "**Menumpuk 5 Tugas Berbeda dalam 1 Prompt Raksasa**: Pecah menjadi *Prompt Chaining* (Langkah 1: Ekstrak fakta → Langkah 2: Analisis → Langkah 3: Susun draf akhir) untuk akurasi jauh lebih tinggi.",
    ],
    templateTitle2026: "Blueprint Prompt Produksi 5-Blok (RC-CF + Anti-Halusinasi)",
    templateLanguage: "markdown",
    workTemplate2026: `[ROLE]
Anda adalah Senior Product Analyst berpengalaman di industri SaaS Indonesia.

[CONTEXT]
Berikut adalah transkrip umpan balik pengguna aplikasi mobile kami di dalam tag <feedback>.

[TASK & CONSTRAINTS]
1. Kelompokkan masalah menjadi maksimal 3 tema utama berdasarkan frekuensi.
2. Cantumkan kutipan bukti langsung dari teks.
3. DILARANG mengarang masalah yang tidak ada di dalam <feedback>.

[OUTPUT FORMAT]
Sajikan dalam tabel Markdown: | Tema | Bukti Kutipan | Dampak | Rekomendasi Quick-Win |

<feedback>
{{TEMPEL_DATA_DI_SINI}}
</feedback>`,
    stepByStepGuide2026: [
      "Tulis ulang 1 prompt kerja rutin Anda menggunakan 5 blok (Role, Context, Constraints, Few-Shot, Output Format).",
      "Tambahkan pembatas `<data>...</data>` dan aturan eksplisit larangan mengarang fakta.",
      "Simpan prompt terbaik Anda sebagai template tim yang bisa dipakai ulang.",
    ],
  },

  ai_2: {
    deepCoreMarkdown: `### 📐 Structured JSON Outputs, Evals Terukur, & RAG Praktis
Agar AI dapat diintegrasikan ke dalam aplikasi dan alur otomasi nyata (bukan hanya chat manual), output model harus **deterministik secara skema** dan **terukur kualitasnya**:

1. **Structured Outputs (JSON Schema)**
   - Gunakan \`responseMimeType: "application/json"\` + \`responseSchema\` di Gemini API agar model **dijamin** mengembalikan JSON valid dengan tipe data tepat (\`score: number\`, \`tags: string[]\`) tanpa teks pembuka \`"Tentu, berikut JSON-nya:"\` yang merusak \`JSON.parse()\`.
2. **RAG (*Retrieval-Augmented Generation*)**
   - Alur 3 langkah: **(a) Chunking & Embedding** dokumen internal (SOP, katalog, FAQ) → **(b) Retrieval** mencari potongan teks paling relevan (vektor/hybrid search) → **(c) Grounded Generation** menyuntikkan potongan tersebut ke prompt agar jawaban 100% berdasar data terbaru perusahaan.
3. **Evaluasi Sistematis (*Evals*)**
   - Kumpulkan **Golden Dataset** berisi 20–50 contoh input nyata (termasuk *edge case*).
   - Ukur metrik objektif setiap kali Anda mengubah prompt atau model: **Schema Validity Rate**, **Groundedness / Faithfulness** (bebas halusinasi), dan **Latency/Cost per Request**.`,
    caseStudy2026:
      "Tim AI Engineering di perusahaan SaaS dan perbankan Indonesia 2026 menggunakan **Golden Eval Set 30 kasus** pada CI/CD setiap kali meng-update prompt asisten customer service. Saat perubahan prompt menaikkan gaya bahasa tetapi menjatuhkan akurasi ekstraksi nomor polis dari 96% ke 82%, sistem eval langsung memblokir deployment sebelum masuk produksi.",
    cheatSheet2026: [
      "**Validasi Ulang Output JSON di Kode**: Meski sudah memakai `responseSchema`, tetap lakukan validasi nilai bisnis (mis. `Math.max(0, Math.min(100, score))`) sebelum menulis ke database.",
      "**RAG ≠ Memasukkan 500 Halaman ke 1 Prompt**: Potong dokumen menjadi chunk ~400–800 token dengan overlap ~10–15% dan ambil Top-K (3–5 chunk terbaik) agar fokus, cepat, dan hemat token.",
      "**Ukur Sebelum Mengubah**: Jangan menilai kualitas prompt hanya dari 1–2 percobaan manual ('vibe check'); uji terhadap minimal 20 kasus standar.",
    ],
    commonTraps2026: [
      "**Mengandalkan Regex Rapuh untuk Parse Jawaban Teks Bebas**: Sedikit perubahan kalimat model langsung mematahkan integrasi; selalu gunakan Structured Output JSON.",
      "**Chunking Memotong Tabel / Kalimat di Tengah**: Memecah dokumen sembarangan per 500 karakter membuat konteks header tabel hilang saat di-retrieve.",
    ],
    templateTitle2026: "Konfigurasi Structured JSON Schema pada Google GenAI SDK (TypeScript)",
    templateLanguage: "ts",
    workTemplate2026: `import { Type } from "@google/genai";

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: \`Evaluasi CV berikut terhadap posisi Frontend Engineer:\\n\${cvText}\`,
  config: {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        atsScore: { type: Type.INTEGER },
        matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        summaryFeedback: { type: Type.STRING },
      },
      required: ["atsScore", "matchedSkills", "missingSkills", "summaryFeedback"],
    },
  },
});

const parsed = JSON.parse(response.text || "{}");`,
    stepByStepGuide2026: [
      "Definisikan `responseSchema` ketat untuk setiap fitur AI yang output-nya disimpan ke database atau dirender sebagai komponen UI.",
      "Siapkan minimal 15–20 contoh uji (Golden Dataset) mencakup input normal, input kosong, dan kasus jebakan.",
      "Catat skor validitas skema dan akurasi sebelum serta sesudah melakukan iterasi prompt.",
    ],
  },

  ai_3: {
    deepCoreMarkdown: `### 🛡️ Human-in-the-Loop (HITL), Guardrails, & Tata Kelola Privasi AI
Mengotomatiskan 100% keputusan berisiko tinggi tanpa pengawasan manusia adalah resep bencana reputasi dan hukum. Terapkan **3 Lapisan Tata Kelola AI Perusahaan**:

1. **Klasifikasi Risiko & Human-in-the-Loop (HITL)**
   - **Risiko Rendah (Otomatis Penuh)**: Ringkasan catatan rapat, kategorisasi tiket, saran tag.
   - **Risiko Menengah (AI Draft → Manusia Setujui)**: Balas email komplain pelanggan, review kode PR, penjadwalan kandidat.
   - **Risiko Tinggi (Keputusan Mutlak Manusia)**: Persetujuan kredit/pencairan dana, pemutusan kerja/penolakan final kandidat, diagnosis medis/hukum.
2. **Privasi Data & Kepatuhan UU PDP (Pelindungan Data Pribadi)**
   - **PII Redaction**: Samarkan NIK, nomor rekening, nomor HP, dan rahasia dagang (\`[REDACTED_NIK]\`) **sebelum** dikirim ke API LLM eksternal.
   - Pastikan kontrak API enterprise memiliki klausul **Zero Data Retention / tidak dipakai melatih model publik**.
3. **Pertahanan Prompt Injection & Output Guardrails**
   - Terapkan batas panjang input, pemisahan instruksi sistem vs input user, serta verifikasi izin (*least privilege*) pada setiap tool/API yang boleh dipanggil agen AI.`,
    caseStudy2026:
      "Pasca implementasi penuh **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** di Indonesia pada 2026, perusahaan mewajibkan alur *PII Masking* dan *Audit Trail* untuk seluruh fitur berbasis AI—misalnya AI HR Assistant hanya boleh menyajikan skor kecocokan & ringkasan obyektif, sedangkan keputusan final lolos/tolak pelamar tetap berada di tangan recruiter manusia.",
    cheatSheet2026: [
      "**Prinsip 'AI Proposes, Human Disposes'**: Untuk aksi yang berdampak finansial, hukum, atau eksternal ke pelanggan, selalu sisipkan tombol konfirmasi manusia (*review & approve*).",
      "**PII Masking Sebelum Kirim Prompt**: Hapus atau ganti NIK, email pribadi, nomor kartu, dan rahasia perusahaan dengan placeholder anonim.",
      "**Audit Log Setiap Keputusan Berbantuan AI**: Catat `timestamp`, versi prompt/model, input ter-masking, output AI, dan siapa manusia yang menyetujuinya.",
    ],
    commonTraps2026: [
      "**Menempelkan Data Pelanggan/Gaji ke Chatbot Publik Gratis**: Data tersebut berisiko bocor atau masuk ke log pelatihan pihak ketiga dan melanggar UU PDP.",
      "**Memberikan Akses Write/Delete Tanpa Batas ke AI Agent**: Agen AI hanya boleh diberi akses tool paling minimal dan wajib meminta persetujuan manusia untuk aksi destruktif.",
    ],
    templateTitle2026: "Checklist Kepatuhan & PII Redaction Helper Sebelum Memanggil LLM",
    templateLanguage: "ts",
    workTemplate2026: `export function maskPiiBeforeLlm(text: string): string {
  return text
    .replace(/\\b\\d{16}\\b/g, "[REDACTED_NIK]")
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g, "[REDACTED_EMAIL]")
    .replace(/\\b(\\+62|62|0)8[1-9][0-9]{7,10}\\b/g, "[REDACTED_PHONE]");
}

// Checklist Tata Kelola AI Perusahaan:
// [✓] PII sudah disamarkan sebelum dikirim ke model
// [✓] Aksi berisiko tinggi melewati review manusia (HITL)
// [✓] Output AI divalidasi skema & batas nilainya di server`,
    stepByStepGuide2026: [
      "Petakan fitur AI Anda ke 3 tingkat risiko (Rendah, Menengah, Tinggi) dan tentukan titik persetujuan manusia (HITL).",
      "Pasang fungsi `maskPiiBeforeLlm` pada seluruh pipeline teks yang bersumber dari data pelanggan.",
      "Tambahkan fallback aman ketika layanan AI timeout atau mengembalikan error agar aplikasi tetap berfungsi.",
    ],
  },

  // ======================== PRODUCT MANAGEMENT & GROWTH ========================
  pm_1: {
    deepCoreMarkdown: `### 🧭 Product Discovery, Problem Framing, & North Star Metric
Kesalahan paling mahal di dunia produk adalah membangun fitur dengan sangat cepat dan rapi—tetapi **tidak memecahkan masalah nyata pengguna** (*solution in search of a problem*).

#### 1. Membedakan Output vs Outcome
- **Output**: *"Merilis 4 fitur baru dan 12 layar UI kuartal ini."* (Aktivitas, belum tentu berdampak!)
- **Outcome**: *"Menurunkan drop-off onboarding dari 45% menjadi 22% sehingga 1.200 pengguna baru menyelesaikan modul pertama tiap minggu."*

#### 2. Memilih North Star Metric (NSM) & Input Metrics
**North Star Metric** adalah satu metrik inti yang merepresentasikan **nilai nyata yang diterima pengguna sekaligus mendorong pertumbuhan bisnis jangka panjang**:
- **EdTech (SkillOra)**: *Weekly Active Learners Completing ≥ 1 Verified Assessment/Lab*.
- **E-Commerce**: *Weekly Completed Orders with Zero Return*.
- **SaaS B2B**: *Weekly Active Teams Publishing ≥ 1 Report*.

#### 3. Prioritisasi Objektif dengan Framework RICE
$$\\text{RICE Score} = \\frac{\\text{Reach} \\times \\text{Impact} \\times \\text{Confidence}}{\\text{Effort}}$$
Gunakan RICE agar prioritas roadmap diputuskan berdasar bukti data, bukan sekadar opini paling keras di ruang rapat (*HiPPO — Highest Paid Person's Opinion*).`,
    caseStudy2026:
      "Saat tim produk aplikasi fintech & EdTech Indonesia 2026 mengevaluasi 15 usulan fitur kuartalan, metode **RICE + Opportunity Solution Tree** membantu mereka menunda fitur *dark-theme customizer* (Reach kecil, Effort sedang) dan memprioritaskan *One-Tap Verification* (Reach 100% user baru, Impact 3x, Effort 1 sprint) yang menaikkan aktivasi +28%.",
    cheatSheet2026: [
      "**Validasi Masalah Sebelum Solusi**: Wawancarai 5–8 pengguna tentang *perilaku masa lalu* ('Ceritakan terakhir kali Anda kesulitan melakukan X'), bukan pertanyaan hipotetis ('Apakah Anda mau fitur Y?').",
      "**NSM Wajib Punya Guardrail**: Pasangkan NSM dengan metrik kualitas (mis. *Churn Rate* atau *CSAT*) agar tim tidak memanipulasi angka semu.",
      "**RICE Confidence**: 100% = ada data kuantitatif + wawancara user; 80% = ada salah satunya; 50% = baru asumsi awal.",
    ],
    commonTraps2026: [
      "**Feature Factory Mindset**: Merayakan tanggal rilis fitur tanpa pernah mengukur apakah fitur tersebut benar-benar dipakai 30 hari setelah rilis.",
      "**Memilih Vanity Metric Sebagai North Star**: *Total Registered Users* selalu naik meski 90% pengguna tidak pernah kembali membuka aplikasi!",
    ],
    templateTitle2026: "Matriks Prioritisasi RICE & Problem Framing 1-Halaman",
    templateLanguage: "markdown",
    workTemplate2026: `## Problem Statement (Problem Framing)
- **Siapa yang terdampak**: [Segmen pengguna spesifik]
- **Masalah & Bukti Data** : [Data kuantitatif funnel + kutipan wawancara]
- **Dampak Jika Dibiarkan**: [Kehilangan retensi / konversi / biaya support]
- **Target Outcome (NSM)** : [Ubah metrik X dari A menjadi B dalam N minggu]

## Tabel Skor RICE
| Inisiatif Fitur | Reach/bln | Impact (0.25-3) | Confidence | Effort (person-wk) | RICE Score |
|---|---:|---:|---:|---:|---:|
| One-Tap Onboarding | 5.000 | 2 | 80% | 2 | 4.000 |
| Custom Badge Warna | 800 | 0.5 | 50% | 2 | 100 |`,
    stepByStepGuide2026: [
      "Definisikan 1 North Star Metric + 3 Input Metrics yang paling langsung dapat digerakkan oleh tim produk Anda.",
      "Tulis Problem Statement berbasis data sebelum membuat wireframe atau tiket engineering.",
      "Hitung skor RICE untuk 5 ide backlog teratas dan urutkan eksekusi dari rasio dampak-terhadap-usaha tertinggi.",
    ],
  },

  pm_2: {
    deepCoreMarkdown: `### 📄 Menulis PRD Tajam, User Story INVEST, & Kolaborasi Engineering–Design
**PRD (Product Requirements Document)** modern bukan novel 30 halaman yang tidak dibaca siapa pun, melainkan **dokumen kolaboratif 2–3 halaman** yang menyamakan pemahaman Product, Design, Engineering, dan QA:

#### 6 Bagian Wajib PRD Modern
1. **Context & Problem**: Mengapa kita membangun ini sekarang (data + bukti user).
2. **Success Metrics & Guardrails**: Angka keberhasilan yang diukur 2–4 minggu pasca rilis.
3. **In-Scope vs Non-Goals (Out-of-Scope)**: *Sama pentingnya!* Menyebut secara eksplisit apa yang **TIDAK** dibangun di fase ini mencegah *scope creep*.
4. **User Stories + Acceptance Criteria (Gherkin)**:
   - *As a [peran], I want [aksi], so that [manfaat].*
   - *Given [kondisi awal], When [aksi user], Then [hasil terukur].*
5. **Edge Cases & Error States**: Apa yang terjadi saat internet putus, data kosong, input duplikat, atau peran tidak berhak?
6. **Rollout Plan & Tracking Events**: Daftar event analitik yang wajib dipasang sebelum rilis.`,
    caseStudy2026:
      "Di squad produk tech unicorn Indonesia 2026, sesi **Three Amigos Review** (PM + Tech Lead + Product Designer) selama 30 menit sebelum sprint dimulai mampu menangkap 80% *edge case* dan ketergantungan API lebih awal, memangkas revisi tengah sprint (*rework*) hingga separuhnya.",
    cheatSheet2026: [
      "**Kriteria User Story INVEST**: **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall, **T**estable.",
      "**Non-Goals Adalah Tameng Deadline**: Menulis daftar *Out-of-Scope* secara jelas membuat seluruh stakeholder sepakat tentang batas MVP fase 1.",
      "**PM Menentukan 'What & Why', Engineering Menentukan 'How'**: Jelaskan masalah & batasan perilaku yang diinginkan, lalu libatkan engineer sejak awal untuk merancang solusi teknis paling efisien.",
    ],
    commonTraps2026: [
      "**PRD Tanpa Edge Cases & Empty State**: Engineer akhirnya menebak-nebak perilaku saat data kosong atau error API sehingga UX tidak konsisten.",
      "**Acceptance Criteria Terlalu Abstrak**: Menulis *'Halaman harus cepat dan bagus'* tidak bisa diuji QA; tulis *'Halaman memuat daftar kursus < 1,5 detik pada koneksi 4G dan menampilkan skeleton saat loading'*.",
    ],
    templateTitle2026: "Template PRD Ringkas & Acceptance Criteria Gherkin (Siap Pakai)",
    templateLanguage: "markdown",
    workTemplate2026: `# PRD: [Nama Fitur — mis. Kotak Undangan Wawancara HRD]
- **Owner**: [Nama PM] | **Target Rilis**: Sprint 14 | **Status**: Review

## 1. Masalah & Target Metrik
- Masalah: Kandidat tidak mengetahui undangan wawancara langsung dari Portal HRD.
- Target : >= 60% undangan direspons kandidat dalam 48 jam.

## 2. Scope & Non-Goals
- **In-Scope**: Daftar undangan masuk, tombol Terima/Tolak, notifikasi balik ke HRD.
- **Non-Goals (Fase 1)**: Integrasi kalender otomatis & chat langsung dengan HRD.

## 3. Acceptance Criteria (Given–When–Then)
- **Given** kandidat memiliki undangan berstatus "sent",
- **When** kandidat menekan "Terima Undangan",
- **Then** status berubah menjadi "accepted" di DB, tombol aksi terkunci, dan HRD menerima notifikasi.`,
    stepByStepGuide2026: [
      "Sertakan bagian *Non-Goals* dan minimal 3 *Edge Cases* pada setiap PRD yang Anda tulis.",
      "Tulis Acceptance Criteria dalam format `Given–When–Then` agar QA dan Engineer memiliki definisi selesai yang 100% identik.",
      "Ajak Tech Lead dan Designer membaca draf PRD sejak awal (*Three Amigos*) sebelum masuk sprint planning.",
    ],
  },

  pm_3: {
    deepCoreMarkdown: `### 🔁 Funnel AARRR, Growth Loops, & Strategi Retensi Produk
Mengakuisisi pengguna terus-menerus lewat iklan berbayar makin mahal setiap tahun. Produk yang tumbuh pesat membangun **Retensi Kuat** dan **Growth Loops** (di mana output satu pengguna memicu datangnya pengguna baru secara organik):

#### 1. Membedah Pirate Metrics (AARRR)
1. **Acquisition**: Dari mana pengguna datang (*SEO, referral, komunitas, iklan*)?
2. **Activation (*Aha! Moment*)**: Berapa % pengguna baru yang benar-benar merasakan nilai inti pertama kali (mis. *menyelesaikan kuis/lab pertama dalam 24 jam*)?
3. **Retention**: Berapa % yang kembali di Hari ke-7 (*D7*) dan Hari ke-30 (*D30*)? **Jika kurva retensi terus turun hingga 0%, jangan pernah scale budget akuisisi (*leaky bucket*)!**
4. **Referral**: Apakah pengguna secara alami membagikan hasil/karya mereka ke orang lain?
5. **Revenue**: Konversi ke paket berbayar, sponsor, atau mitra B2B.

#### 2. Contoh Growth Loop Nyata (Content & Credential Loop)
*Pengguna lulus sertifikasi/proyek* → *Membagikan Sertifikat QR & Portofolio Publik ke LinkedIn* → *Rekan & HRD melihat tautan verifikasi* → *Pengguna & HRD baru mendaftar di platform* → siklus berputar otomatis dengan CAC mendekati Rp0!`,
    caseStudy2026:
      "Platform karier & produktivitas di Indonesia 2026 (seperti fitur *Share Verified Certificate to LinkedIn* dan *Public Portfolio Slug*) membuktikan bahwa **Credential Growth Loop** menghasilkan pengguna organik dengan retensi D30 **2,1x lebih tinggi** dibanding trafik iklan berbayar karena datang dengan niat (*high intent*) yang jelas.",
    cheatSheet2026: [
      "**Perbaiki Retensi Sebelum Menggenjot Akuisisi**: Mengisi air ke ember bocor hanya membakar anggaran marketing; pastikan kurva retensi D30 mulai mendatar (*flattening curve*).",
      "**Percepat Time-to-Value (Activation)**: Kurangi hambatan sebelum pengguna merasakan *Aha! Moment* pertamanya (mis. demo instan, onboarding personalisasi 30 detik).",
      "**Bangun Habit Loop (Trigger → Action → Variable Reward → Investment)**: Streak, misi harian, dan progres portofolio menciptakan alasan alami untuk kembali belajar setiap minggu.",
    ],
    commonTraps2026: [
      "**Spam Notifikasi Tanpa Nilai**: Mengirim push notification generik 5x sehari justru mendorong *uninstall*; kirim pengingat relevan berbasis progres nyata pengguna.",
      "**Mengukur Retensi Hanya dari 'Buka Aplikasi'**: Pengguna yang sekadar membuka lalu menutup aplikasi dalam 3 detik tidak benar-benar ter-retensi—ukur **Active Core Action**.",
    ],
    templateTitle2026: "Blueprint Evaluasi Funnel AARRR & Desain Growth Loop Produk",
    templateLanguage: "markdown",
    workTemplate2026: `## Audit Funnel AARRR Saat Ini
1. Acquisition : [Jumlah pengunjung unik / minggu & kanal utama]
2. Activation  : [% user baru menyelesaikan Aha! Moment dalam 24 jam] -> Target: >= 45%
3. Retention   : [D7 Retention % | D30 Retention %]
4. Referral    : [% user membagikan sertifikat/portofolio publik]
5. Bottleneck  : [Pilih 1 tahap terlemah untuk eksperimen 2 minggu ke depan]

## Desain Organic Growth Loop
[User Baru] -> [Lulus Lab/Sertifikasi] -> [Share Link Verifikasi ke LinkedIn] -> [Klik Organik dari Rekan/HRD] -> [User Baru]`,
    stepByStepGuide2026: [
      "Tentukan satu aksi konkret yang menjadi *Aha! Moment* (Activation) produk Anda dan ukur persentasenya.",
      "Petakan kurva retensi D1, D7, dan D30 untuk mengecek apakah retensi sudah mulai mendatar.",
      "Rancang 1 mekanisme *Organic Growth Loop* di mana pencapaian pengguna secara alami bernilai untuk dibagikan ke jaringan profesionalnya.",
    ],
  },
};
