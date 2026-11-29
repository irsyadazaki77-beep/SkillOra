import type { LessonDeepContent } from "./types.js";

export const APTITUDE_CAREER_LESSONS: Record<string, LessonDeepContent> = {
  // ======================== TKD BUMN & AKHLAK ========================
  bumn_1: {
    deepCoreMarkdown: `### 🔍 Bedah Mendalam Pola Verbal Reasoning RBB FHCI
Pada tes **Verbal Reasoning** RBB BUMN, soal terbagi menjadi empat klaster utama yang menuntut ketepatan semantik dalam batas waktu rata-rata **25–30 detik/soal**:

| Klaster Verbal | Fokus Pengujian | Teknik Penyelesaian Cepat |
|---|---|---|
| **Sinonim (Padanan Kata)** | Kosakata serapan & istilah formal KBBI (mis. *nisbi = relatif*, *bonafide = dapat dipercaya*) | Pisahkan prefiks/sufiks Latin-Yunani (*anti-, kontra-, dis-, -logi*) dan uji ke dalam kalimat bisnis |
| **Antonim (Lawan Kata)** | Kontras makna tepat, bukan sekadar asosiasi bidang | Tentukan dulu arti baku kata soal, baru cari kutub berlawanan (*skeptis ↔ yakin*, *progresif ↔ regresif*) |
| **Analogi / Padanan Hubungan** | Kesamaan relasi fungsional & urutan arah | Bentuk **kalimat jembatan aktif** paling spesifik (mis. *Hakim : Palu = Dokter : Stetoskop* → "[Profesi] menggunakan [alat utama]") |
| **Pemahaman Wacana** | Ide pokok, inferensi logis, dan pernyataan tidak sesuai | Baca kalimat pertanyaan dulu, baru scan kalimat pertama & terakhir tiap paragraf |

#### Contoh Pembahasan Analogi Bertingkat (Tipe HOTS)
- **Soal**: \`KURIKULUM : PENDIDIKAN = ... : ...\`
- **Kalimat Jembatan**: *Kurikulum adalah pedoman terstruktur untuk menjalankan sistem Pendidikan.*
- **Uji Opsi**: \`RENCANA ANGGARAN : PROYEK\` (*Rencana anggaran adalah pedoman terstruktur untuk menjalankan Proyek*) → **Arah dan tingkat abstraksi identik**.`,
    caseStudy2026:
      "Pada tes RBB FHCI BUMN 2026 untuk posisi Officer Development Program (ODP) Bank Mandiri & BRI, 40% soal verbal disajikan dalam bentuk **wacana kebijakan ekonomi & transformasi digital BUMN** (mis. konsolidasi ekosistem QRIS lintas negara dan transisi energi hijau). Kandidat yang hanya menghafal daftar sinonim lama sering terkecoh oleh kata serapan tata kelola seperti *akuntabel, mitigasi, pruden,* dan *inklusif*.",
    cheatSheet2026: [
      "**Aturan 12 Detik Analogi**: Selalu kunci arah relasi `[Kiri -> Kanan]`. Jika kiri adalah *Penyebab* dan kanan adalah *Akibat*, opsi yang terbalik `[Akibat -> Penyebab]` wajib langsung dicoret.",
      "**Eliminasi Kelas Kata**: Kata benda (*nomina*) hanya berpadanan dengan kata benda; kata sifat (*adjektiva*) dengan kata sifat. Cek imbuhan *pe-an, ke-an, me-kan* untuk mengeliminasi 2 pengecoh instan.",
      "**Teknik Wacana Cepat**: Jangan pernah memilih opsi yang memuat klaim mutlak (*selalu, pasti, satu-satunya*) jika teks bacaan hanya memakai kata *cenderung, sebagian,* atau *berpotensi*.",
    ],
    commonTraps2026: [
      "**Jebakan Antonim Asosiatif**: Memilih *Efisien* sebagai lawan kata *Efektif*. Keduanya berdekatan maknanya; lawan kata *Efektif* adalah *Inefektif / Sia-sia*.",
      "**Jebakan Makna Populer vs KBBI**: Kata *canggih* di KBBI juga bermakna *banyak cakap/suka mengganggu/kompleks*, sedangkan *virtual* berarti *tampil atau hadir menggunakan perangkat lunak komputer*.",
    ],
    templateTitle2026: "Checklist Eliminasi Cepat 4 Tipe Soal Verbal TKD BUMN",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Kalimat Jembatan Analogi (Wajib Arah Konsisten)
- Relasi Sebab-Akibat   : [Pemicu] menyebabkan [Dampak]
- Relasi Bagian-Utuh    : [Komponen] menyusun [Sistem]
- Relasi Alat-Profesi   : [Profesi] menggunakan [Alat Utama]
- Relasi Intensitas     : [Tingkat Ringan] -> [Tingkat Ekstrem] (mis. Gerimis : Badai)

## 2. Daftar Kosakata Serapan Sering Muncul di RBB BUMN
- Nisbi       = Relatif        | Mutlak      = Absolut
- Pruden      = Hati-hati      | Gegabah     = Ceroboh
- Stagnan     = Terhenti       | Dinamis     = Berkembang
- Reduksi     = Pengurangan    | Ekspansi    = Perluasan
- Valid       = Sahih          | Fiktif      = Khayalan`,
    stepByStepGuide2026: [
      "Tentukan kelas kata (nomina, verba, adjektiva) sebelum membaca seluruh opsi jawaban.",
      "Tulis kalimat jembatan singkat untuk soal analogi, lalu uji setiap opsi dengan kalimat yang persis sama.",
      "Pada soal pemahaman bacaan, baca pertanyaan dahulu agar mata langsung memindai kata kunci di paragraf.",
    ],
  },

  bumn_2: {
    deepCoreMarkdown: `### 🔢 Pemetaan 5 Pola Deret Angka & Aritmatika Cepat TKD
Soal **Penalaran Numerik** TKD BUMN menilai kecepatan mengenali pola aritmatika tanpa kalkulator. Lima pola berikut mencakup >85% soal deret resmi:

1. **Deret Aritmatika Bertingkat (Selisih Berubah Teratur)**
   - Contoh: \`3, 7, 13, 21, 31, ...\`
   - Selisih tingkat 1: \`+4, +6, +8, +10\` → berikutnya \`+12\` → \`31 + 12 = 43\`.
2. **Deret 2 Larik / Zig-Zag (Lompat 1 Suku)**
   - Ciri khas: angka naik-turun bergantian.
   - Contoh: \`5, 40, 8, 36, 11, 32, ...\` → Larik ganjil \`+3\` (\`5, 8, 11, 14\`), larik genap \`-4\` (\`40, 36, 32, 28\`).
3. **Deret Fibonacci / Penjumlahan 2 Suku Sebelumnya**
   - Contoh: \`2, 3, 5, 8, 13, 21, ...\` → berikutnya \`13 + 21 = 34\`.
4. **Deret Geometri / Perkalian-Pembagian Kombinasi**
   - Contoh: \`2, 5, 11, 23, 47, ...\` → pola \`(×2) + 1\` → berikutnya \`47 × 2 + 1 = 95\`.
5. **Deret Kuadrat / Kubik ± Konstanta**
   - Contoh: \`2, 5, 10, 17, 26, ...\` → \`1²+1, 2²+1, 3²+1, 4²+1, 5²+1\` → berikutnya \`6² + 1 = 37\`.

#### Trik Cepat Perhitungan Persentase & Pecahan
- \`15% × 240\` = \`10% (24) + 5% (12) = 36\`.
- \`37,5% × 640\` = \`3/8 × 640 = 3 × 80 = 240\`.`,
    caseStudy2026:
      "Dalam subtes Number Sequence & Word Problem RBB BUMN 2026, peserta hanya memiliki **±35 detik per soal**. Banyak peserta gagal bukan karena tidak bisa menghitung, melainkan karena mencoba menghitung manual angka besar (mis. `37,5% × 480.000`) alih-alih mengonversinya menjadi pecahan sederhana `3/8 × 480.000 = 180.000`.",
    cheatSheet2026: [
      "**Deteksi Cepat 2 Larik**: Begitu melihat angka melompat drastis atau naik-turun, langsung pisahkan indeks ganjil `(1, 3, 5)` dan genap `(2, 4, 6)`.",
      "**Tabel Pecahan Emas**: $1/8 = 12,5\\%$, $3/8 = 37,5\\%$, $5/8 = 62,5\\%$, $7/8 = 87,5\\%$, $1/6 = 16,67\\%$, $1/3 = 33,33\\%$, $2/3 = 66,67\\%$.",
      "**Cek Digit Satuan (Last Digit Trick)**: Saat mengalikan angka besar di pilihan ganda (mis. `47 × 83`), cek angka belakang `7 × 3 = 21` (berakhiran `1`) untuk langsung mencoret opsi yang tidak berakhiran `1`.",
    ],
    commonTraps2026: [
      "**Jebakan 3 Larik (Lompat 2 Suku)**: Jika deret memiliki ≥9 suku dan pola 1 atau 2 larik gagal, cek pola 3 larik `(1,4,7)`, `(2,5,8)`, `(3,6,9)`.",
      "**Jebakan Soal Cerita Persentase Ganda**: Harga dinaikkan 25% lalu didiskon 20% kembali ke `1,25 × 0,80 = 1,00` (tetap), sedangkan naik 20% lalu turun 20% menghasilkan `0,96` (turun 4%).",
    ],
    templateTitle2026: "Algoritma 20 Detik Memecahkan Soal Deret Angka TKD",
    templateLanguage: "markdown",
    workTemplate2026: `Langkah 1 (0-5 dtk)  : Cek arah angka -> Naik konsisten? Turun? Atau Zig-Zag?
Langkah 2 (5-10 dtk) : Jika Zig-Zag -> Pisah 2 larik (ganjil vs genap).
                       Jika naik cepat -> Cek rasio perkalian (x2, x3) atau kuadrat (n^2).
Langkah 3 (10-15 dtk): Hitung selisih antar suku bersebelahan (Tingkat 1).
                       Jika belum konstan, hitung selisih dari selisih (Tingkat 2).
Langkah 4 (15-20 dtk): Verifikasi minimal pada 3 suku berturut-turut sebelum memilih jawaban!`,
    stepByStepGuide2026: [
      "Hafalkan kuadrat 1–20 dan pecahan istimewa 1/3 hingga 7/8 agar tidak membuang waktu di perhitungan dasar.",
      "Gunakan teknik pembulatan & cek digit satuan untuk soal pilihan ganda aritmatika bisnis.",
      "Jika dalam 25 detik pola deret belum terlihat, tandai soal dan lanjutkan agar tidak kehabisan waktu di akhir sesi.",
    ],
  },

  bumn_3: {
    deepCoreMarkdown: `### 🏛️ Panduan Perilaku & Hierarki Keputusan AKHLAK BUMN
Enam nilai **AKHLAK** bukan sekadar slogan, melainkan **rubrik penilaian perilaku** pada tes situasional RBB FHCI. Memahami batas antar nilai adalah kunci mendapat skor maksimal:

| Nilai AKHLAK | Kata Kunci Inti | Panduan Perilaku di Tempat Kerja | Contoh Situasi Konkret |
|---|---|---|---|
| **Amanah** | Integritas, jujur, patuh SOP | Memegang teguh kepercayaan & tata kelola (GCG) | Menolak manipulasi laporan KPI meski ditekan target cabang |
| **Kompeten** | Belajar terus, kualitas terbaik | Meningkatkan kapabilitas & membantu rekan belajar | Mengikuti sertifikasi analisis data lalu membagikan SOP ke tim |
| **Harmonis** | Saling peduli, menghargai perbedaan | Membangun lingkungan kerja kondusif & inklusif | Menengahi konflik lintas generasi dengan empati tanpa memihak |
| **Loyal** | Dedikasi pada bangsa & negara | Menjaga nama baik perusahaan & rahasia jabatan | Menjaga kerahasiaan data nasabah di luar jam kerja |
| **Adaptif** | Inovasi, antusias perubahan | Cepat menyesuaikan diri dengan teknologi & proses baru | Proaktif mempelajari sistem ERP/AI baru saat migrasi cabang |
| **Kolaboratif** | Sinergi lintas unit/mitra | Terbuka bekerja sama demi nilai tambah bersama | Menggabungkan data tim operasional & IT untuk memangkas SLA |

#### Hierarki Etika Ketika Dua Nilai Berbenturan
Jika sebuah skenario membenturkan **Loyalitas pada Atasan** vs **Integritas/Kepatuhan (Amanah)**, **Amanah & GCG selalu menang**. Menyampaikan keberatan secara santun, berbasis data, dan lewat jalur resmi merupakan wujud integritas tertinggi.`,
    caseStudy2026:
      "Pada RBB FHCI 2026, subtes **AKHLAK + Learning Agility** menguji dilema nyata transformasi BUMN—misalnya seorang analis muda di anak usaha PLN/Telkom diminta senior memakai metode manual lama karena sistem dashboard baru dianggap ribet, padahal deadline audit tinggal 2 hari. Opsi berskor tertinggi selalu memadukan **Adaptif** (menggunakan sistem baru yang akurat) dengan **Harmonis & Kolaboratif** (mendampingi senior secara persuasif tanpa merendahkan).",
    cheatSheet2026: [
      "**Amanah vs Loyal**: Mematuhi aturan hukum/SOP = *Amanah*; rela berkorban untuk kepentingan institusi & negara yang sah = *Loyal*.",
      "**Kompeten vs Adaptif**: Mengasah keahlian & menuntaskan tugas berkualitas = *Kompeten*; merespons perubahan mendadak/teknologi baru secara lincah = *Adaptif*.",
      "**Harmonis vs Kolaboratif**: Menghargai perbedaan & menolong rekan = *Harmonis*; menyatukan sumber daya lintas divisi untuk target bersama = *Kolaboratif*.",
    ],
    commonTraps2026: [
      "**Jebakan 'Loyal Buta'**: Menyetujui permintaan atasan memalsukan data kehadiran atau laporan keuangan BUKAN sikap Loyal, melainkan pelanggaran fatal nilai **Amanah**.",
      "**Jebakan 'Individualis Kompeten'**: Menyelesaikan pekerjaan sendiri dengan cepat lalu membiarkan rekan tim tertinggal gagal memenuhi aspek **Harmonis** dan **Kolaboratif**.",
    ],
    templateTitle2026: "Matriks Pilihan Skor Tertinggi Soal Situasional AKHLAK",
    templateLanguage: "markdown",
    workTemplate2026: `## Cek Cepat Sebelum Memilih Opsi AKHLAK:
[✓] Apakah opsi ini jujur, transparan, dan patuh SOP/hukum?       -> (AMANAH)
[✓] Apakah opsi ini menyelesaikan tugas tuntas & berbasis data?   -> (KOMPETEN)
[✓] Apakah opsi ini disampaikan sopan & menghargai rekan/klien?   -> (HARMONIS)
[✓] Apakah opsi ini menjaga kepentingan & reputasi negara/BUMN?   -> (LOYAL)
[✓] Apakah opsi ini proaktif terhadap solusi baru/digital?        -> (ADAPTIF)
[✓] Apakah opsi ini melibatkan koordinasi lintas peran/unit?      -> (KOLABORATIF)
[✗] Coret opsi yang menyalahkan orang lain, pasif, atau melanggar SOP!`,
    stepByStepGuide2026: [
      "Identifikasi 1 dari 6 nilai AKHLAK yang sedang menjadi fokus konflik utama pada cerita soal.",
      "Eliminasi opsi yang melanggar GCG/SOP, bersifat emosional, atau bersikap pasif ('diam saja').",
      "Di antara dua opsi yang sama-sama baik, pilih opsi yang paling konkret, solutif, dan menjaga kolaborasi tim.",
    ],
  },

  bumn_4: {
    deepCoreMarkdown: `### 📐 Bedah 4 Jenis Soal Figural & Spasial BUMN
Tes **Figural / Diagram Reasoning** menguji kecerdasan visual-spasial tanpa bergantung pada bahasa. Kunci mengerjakannya adalah **melacak satu atribut per langkah**, bukan melihat gambar secara utuh sekaligus:

1. **Rotasi & Pencerminan (2D Transformation)**
   - Rotasi **90° searah jarum jam (CW)** memindahkan posisi: \`Atas → Kanan → Bawah → Kiri\`.
   - Rotasi **180°** membalik posisi secara diagonal (\`Kiri-Atas ↔ Kanan-Bawah\`).
   - **Pencerminan Horizontal (sumbu X)** membalik \`Atas ↔ Bawah\`; **Pencerminan Vertikal (sumbu Y)** membalik \`Kiri ↔ Kanan\`.
2. **Deret Perubahan Elemen (Serial Pattern)**
   - Lacak 3 variabel secara terpisah: **(a) Jumlah sisi/titik**, **(b) Pergeseran sudut/posisi elemen**, dan **(c) Pola warna/arsiran** (*hitam → putih → bergaris*).
3. **Analogi Gambar (A : B = C : ?)**
   - Identifikasi transformasi dari A ke B (mis. *bentuk luar jadi bentuk dalam + warna dibalik + putar 90°*), lalu terapkan operasi identik pada C.
4. **Klasifikasi Gambar Berbeda (Odd One Out)**
   - Cari 4 gambar yang memiliki **hasil rotasi identik** (kiralitas sama) vs 1 gambar yang merupakan hasil **pencerminan (flip)**—gambar hasil pencerminan tidak mungkin dicapai hanya dengan memutar di bidang datar!`,
    caseStudy2026:
      "Pada TKD BUMN 2026, subtes **Diagram Reasoning** sering menghadirkan kotak operator (mis. simbol `⊕` berarti *putar 90° CW*, simbol `⇄` berarti *tukar warna hitam-putih*) yang dirangkai secara berurutan pada sebuah bentuk geometris. Peserta yang memecah operator satu per satu jauh lebih akurat dibanding yang mencoba membayangkan hasil akhir secara langsung.",
    cheatSheet2026: [
      "**Metode Fokus 1 Titik Jangkar (Anchor Dot)**: Pilih satu sudut atau titik hitam mencolok pada gambar, lalu lacak pergerakannya (`+90°`, `+45°`, atau berpindah sudut). 70% opsi salah langsung gugur hanya dari 1 jangkar!",
      "**Aturan Kiralitas (Rotasi vs Refleksi)**: Jika bentuk asimetris (seperti huruf `F`, `L`, atau panah melengkung) dibalik seperti cermin, bentuk itu **tidak pernah sama** dengan rotasi 2D biasa.",
      "**Hitung Jumlah Sisi & Titik**: Saat bentuk berubah (`Segitiga → Persegi → Segilima`), periksa juga apakah jumlah titik di dalamnya bertambah `+1` atau berkurang `-1`.",
    ],
    commonTraps2026: [
      "**Jebakan Pencerminan Terselubung**: Opsi pengecoh sering memutar gambar dengan sudut benar tetapi diam-diam membalik arah panah/arsiran (refleksi).",
      "**Jebakan Fokus Terlalu Banyak Elemen**: Mencoba melacak 4 simbol sekaligus membuat otak overload; pecah satu elemen per 5 detik.",
    ],
    templateTitle2026: "Checklist 4 Langkah Audit Gambar Figural & Diagram Reasoning",
    templateLanguage: "markdown",
    workTemplate2026: `1. JANGKAR POSISI : Pilih 1 elemen paling unik -> lacak arah geraknya (CW / CCW / sudut).
2. JUMLAH & BENTUK: Hitung perubahan sisi / jumlah objek (+1, -1, x2, atau bergantian).
3. WARNA / ARSIRAN: Cek siklus warna (Hitam -> Putih -> Abu -> Hitam).
4. CEK KIRALITAS  : Pastikan elemen asimetris tidak terbalik seperti cermin (kecuali memang soal refleksi).`,
    stepByStepGuide2026: [
      "Pilih satu elemen terkecil (titik, panah, atau arsiran) sebagai jangkar dan eliminasi 2–3 opsi yang posisinya salah.",
      "Jika tersisa 2 opsi, bandingkan perbedaan detail kecil di antara keduanya (warna, arah garis, atau urutan tumpukan).",
      "Pada soal jaring-jaring kubus, langsung pasangkan 3 pasang sisi yang saling berhadapan (berjarak 1 kotak sejajar).",
    ],
  },

  // ======================== TPA & PSIKOTES ========================
  tpa_1: {
    deepCoreMarkdown: `### 📌 Hukum Logika Proposisional & Silogisme Kategorik
Penalaran logis TPA tidak menguji opini dunia nyata, melainkan **validitas struktur deduktif**. Anggap semua premis 100% benar secara matematis:

| Aturan Penarikan Kesimpulan | Bentuk Premis | Kesimpulan Sah | Kesalahan Umum (Fallacy) |
|---|---|---|---|
| **Modus Ponens** | $P \\rightarrow Q$ dan $P$ benar | Maka **$Q$ benar** | — |
| **Modus Tollens** | $P \\rightarrow Q$ dan $\\sim Q$ benar | Maka **$\\sim P$ benar** | Mengira $\\sim P \\rightarrow \\sim Q$ (Salah!) |
| **Silogisme Hipotetis** | $P \\rightarrow Q$ dan $Q \\rightarrow R$ | Maka **$P \\rightarrow R$** | Membalik menjadi $R \\rightarrow P$ (Salah!) |
| **Kontraposisi (Setara)** | $P \\rightarrow Q$ | Setara dengan **$\\sim Q \\rightarrow \\sim P$** | Mengira $Q \\rightarrow P$ setara (Salah!) |
| **Hukum De Morgan** | $\\sim(P \\land Q)$ | $\\sim P \\lor \\sim Q$ | Lupa mengubah *DAN* menjadi *ATAU* |

#### Kuantor Universal (*Semua*) vs Partikular (*Sebagian*)
- Jika premis 1 = **Semua A adalah B** dan premis 2 = **Sebagian C adalah A**, maka kesimpulan sah adalah **Sebagian C adalah B**.
- Jika **kedua premis** menggunakan kata *Sebagian*, **tidak ada kesimpulan universal** yang bisa ditarik.`,
    caseStudy2026:
      "Pada TPA ODP Perbankan dan seleksi pascasarjana/BAPPENAS 2026, soal silogisme banyak dikemas dalam bentuk **aturan bisnis bersyarat** (mis. *'Jika transaksi melebihi Rp50 juta dan dilakukan di luar jam operasional, maka sistem mewajibkan verifikasi biometrik'*). Kandidat dituntut langsung menerapkan **Modus Tollens** dan **De Morgan** untuk menyimpulkan kondisi akun tanpa terjebak asumsi pribadi.",
    cheatSheet2026: [
      "**Rumus Emas Implikasi**: $P \\rightarrow Q \\equiv \\sim Q \\rightarrow \\sim P \\equiv \\sim P \\lor Q$.",
      "**Negasi (Ingkaran) Implikasi**: Ingkaran dari `Jika P maka Q` BUKAN implikasi lagi, melainkan `P DAN tidak Q` ($P \\land \\sim Q$).",
      "**Aturan Diagram Venn**: Gambar lingkaran cepat untuk premis *Semua* (lingkaran di dalam lingkaran) dan *Sebagian* (dua lingkaran beririsan) agar tidak tertipu susunan kata.",
    ],
    commonTraps2026: [
      "**Converse Fallacy ($Q \\rightarrow P$)**: Dari *'Semua lulusan cumlaude mendapat beasiswa'*, lalu Budi mendapat beasiswa → **TIDAK BISA** disimpulkan Budi pasti cumlaude.",
      "**Inverse Fallacy ($\\sim P \\rightarrow \\sim Q$)**: Dari *'Jika hujan maka jalan basah'*, lalu tidak hujan → **TIDAK BISA** disimpulkan jalan pasti kering (bisa saja disiram).",
    ],
    templateTitle2026: "Tabel Cepat Translasi Kalimat ke Simbol Logika TPA",
    templateLanguage: "markdown",
    workTemplate2026: `Frasa di Soal                        -> Bentuk Logika
---------------------------------------------------------
"Jika P maka Q"                      -> P -> Q
"P hanya jika Q"                     -> P -> Q
"Semua A adalah B"                   -> A -> B
"Tidak ada A yang B"                 -> A -> ~B
"Q syarat perlu bagi P"              -> P -> Q
"P syarat cukup bagi Q"              -> P -> Q
"Negasi (Semua A adalah B)"          -> Ada / Sebagian A bukan B
"Negasi (P dan Q)"                   -> ~P atau ~Q`,
    stepByStepGuide2026: [
      "Ubah setiap kalimat premis menjadi simbol panah `P -> Q` di kertas buram.",
      "Coret opsi yang melanggar aturan kuantor (misal menyimpulkan 'Semua' dari premis 'Sebagian').",
      "Jika kesimpulan langsung tidak ada di pilihan ganda, ubah hasil akhir ke bentuk kontraposisinya (`~Q -> ~P`).",
    ],
  },

  tpa_2: {
    deepCoreMarkdown: `### 📊 Teknik Membaca Tabel, Grafik, & Rasio Bisnis Secara Kilat
Soal **Interpretasi Data** menyajikan tabel keuangan, grafik batang/garis, atau diagram lingkaran lalu menanyakan rasio pertumbuhan, kontribusi persen, atau rata-rata tertimbang:

#### 4 Rumus Inti Interpretasi Data Bisnis
1. **Persentase Pertumbuhan (YoY / MoM)**:
   $$\\text{Growth (\\%)} = \\frac{\\text{Nilai Baru} - \\text{Nilai Lama}}{\\text{Nilai Lama}} \\times 100\\%$$
   *Ingat: Pembagi selalu **Nilai Lama (baseline)**, bukan nilai baru!*
2. **Pangsa / Kontribusi (Share)**:
   $$\\text{Share (\\%)} = \\frac{\\text{Nilai Kategori}}{\\text{Total Keseluruhan}} \\times 100\\%$$
3. **Rata-Rata Gabungan (Weighted Average)**:
   $$\\bar{x}_{gab} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$
4. **Rasio & Indeks Perubahan**:
   - Jika pendapatan naik 20% dan biaya tetap, laba tumbuh **lebih besar dari 20%** (efek *operating leverage*).`,
    caseStudy2026:
      "Asesmen Management Trainee (MT) 2026 di perusahaan FMCG & perbankan (Unilever, BCA, Telkomsel) menampilkan dashboard penjualan 4 kuartal lintas regional (Jawa, Sumatra, Kalimantan, Sulawesi) dan meminta kandidat menentukan wilayah dengan **laju pertumbuhan persentase tertinggi**—yang sering kali BUKAN wilayah dengan nominal rupiah terbesar!",
    cheatSheet2026: [
      "**Aproksimasi 2 Digit Signifikan**: Alih-alih membagi `487.250 / 1.942.100`, bulatkan cepat menjadi `487 / 1942 ≈ 487 / 1950 ≈ 1/4 = 25%`.",
      "**Nominal Besar ≠ Growth Tertinggi**: Kenaikan dari `20 → 30` adalah `+50%`, jauh lebih tinggi secara persentase dibanding kenaikan dari `100 → 130` (`+30%`).",
      "**Cek Satuan & Skala Sumbu Y**: Selalu periksa apakah tabel tertulis *(dalam jutaan Rp)* atau *(dalam ribuan unit)* dan apakah sumbu Y dimulai dari 0.",
    ],
    commonTraps2026: [
      "**Salah Pembagi Persentase**: Menghitung penurunan dari 100 ke 80 sebagai `20/80 = 25%` padahal seharusnya `20/100 = 20%`.",
      "**Menggabungkan Persentase Secara Langsung**: Rata-rata dari 60% (kelompok 10 orang) dan 80% (kelompok 90 orang) BUKAN 70%, melainkan `78%`.",
    ],
    templateTitle2026: "Rumus Cepat Estimasi Tabel & Grafik TPA (Tanpa Kalkulator)",
    templateLanguage: "markdown",
    workTemplate2026: `# 1. Cek Pertumbuhan Cepat (Benchmark 10% & 1%)
Baseline = 420 -> 10% = 42 | 5% = 21 | 1% = 4,2
Jika nilai baru = 483 -> selisih = +63 = 42 (10%) + 21 (5%) = +15%!

# 2. Cek Proporsi Diagram Lingkaran (360 Derajat)
- 90°  = 25%   | 45° = 12,5%
- 72°  = 20%   | 36° = 10%
- 120° = 33,3% | 18° = 5%`,
    stepByStepGuide2026: [
      "Baca judul tabel, satuan angka, dan catatan kaki terlebih dahulu selama 5 detik.",
      "Hitung menggunakan patokan 10%, 5%, dan 1% untuk memperkirakan hasil tanpa pembagian panjang.",
      "Bandingkan jarak antar opsi jawaban: jika opsi berjauhan (>5%), gunakan pembulatan kasar untuk menghemat 20 detik.",
    ],
  },

  tpa_3: {
    deepCoreMarkdown: `### 🧩 Memecahkan Penalaran Analitis (Urutan, Jadwal, & Posisi Meja)
Soal **Analytical Reasoning** memberikan 4–6 aturan pembatas lalu menanyakan susunan yang pasti benar atau mungkin terjadi. Kunci utamanya adalah **notasi visual yang konsisten**:

#### 3 Tipe Utama & Cara Memodelkannya
1. **Urutan Linier (Antrean, Peringkat, Jadwal Hari)**
   - Gambarkan slot kosong bernomor: \`[1] [2] [3] [4] [5]\`.
   - Aturan \`A sebelum B\` tulis \`A < B\`; \`A tepat sebelum B\` tulis blok \`[AB]\`.
2. **Posisi Melingkar (Meja Bundar)**
   - Gambar lingkaran dengan garis sumbu berhadapan (\`Utara ↔ Selatan\`, \`Timur ↔ Barat\`).
   - Selalu kunci **1 orang pertama di posisi bawah (jam 6)** untuk menghilangkan simetri rotasi!
3. **Pengelompokan / Distribusi Tim (Grouping)**
   - Buat kolom grup (mis. \`Tim A | Tim B\`) dan tandai pasangan **harus bersama (\`X = Y\`)** serta pasangan **dilarang bersama (\`X ≠ Z\`)**.

#### Urutan Eksekusi Aturan
Mulai dari **aturan paling kaku (mutlak)** → **blok berdampingan** → **aturan larangan** → baru uji opsi jawaban.`,
    caseStudy2026:
      "Pada tes SHL & TPA korporasi 2026, satu set skenario penalaran analitis (misalnya penjadwalan shift 6 engineer atau alokasi 5 ruang rapat klien) digunakan untuk 3–4 pertanyaan beruntun. Membuat sketsa matriks yang rapi di awal menghemat waktu hingga 2 menit untuk seluruh grup soal tersebut.",
    cheatSheet2026: [
      "**Kunci Aturan Mutlak Dulu**: Selalu tempatkan syarat yang paling membatasi ruang gerak (mis. *'C harus di kursi nomor 2'* atau *'A dan B di ujung'*).",
      "**Bedakan 'Sebelum' vs 'Tepat Sebelum'**: *A di depan B* berarti A bisa berjarak 1, 2, atau 3 posisi sebelum B; *A tepat di depan B* berarti mereka blok menempel `[AB]`.",
      "**Eliminasi Per Syarat (Filter Opsi)**: Jika soal menanyakan *'Susunan manakah yang mungkin?'*, uji 1 syarat ke seluruh 4 opsi sekaligus—satu syarat biasanya langsung menggugurkan 2 opsi!",
    ],
    commonTraps2026: [
      "**Asumsi Arah Kiri-Kanan pada Meja Bundar**: Posisi *sebelah kanan* orang yang menghadap pusat meja berbeda antara sisi atas dan sisi bawah—bayangkan diri Anda duduk di kursi tersebut menghadap ke tengah meja.",
      "**Melupakan Kata 'KECUALI' / 'TIDAK MUNGKIN'**: Selalu garis bawahi kata negatif di kalimat pertanyaan sebelum memilih opsi.",
    ],
    templateTitle2026: "Notasi Ringkas Kertas Buram Penalaran Analitis",
    templateLanguage: "markdown",
    workTemplate2026: `Simbol Cepat:
- [A B]     : A dan B harus bersebelahan (urutan A lalu B)
- (A, B)    : A dan B bersebelahan (boleh AB atau BA)
- A < B     : A lebih awal / lebih rendah dari B (boleh tidak menempel)
- A /=/ B   : A tidak boleh bersebelahan atau satu tim dengan B
- [1:_] [2:C] [3:_] [4:_] [5:_]  : Kunci posisi mutlak terlebih dahulu!`,
    stepByStepGuide2026: [
      "Terjemahkan seluruh kalimat syarat menjadi simbol singkat di kertas buram sebelum melihat pertanyaan.",
      "Masukkan syarat mutlak dan blok terbesar terlebih dahulu ke dalam slot posisi.",
      "Gunakan teknik eliminasi per syarat langsung pada opsi A–D untuk soal bertipe 'susunan yang valid'.",
    ],
  },

  tpa_4: {
    deepCoreMarkdown: `### 🧊 Strategi Jaring-Jaring Kubus 3D & Psikotes Kraepelin/Pauli
Modul ini memadukan dua ujian psikotes korporasi paling menentukan: **Spasial 3D** dan **Ketahanan Kerja (Kraepelin/Pauli)**.

#### 1. Hukum Sisi Berhadapan Jaring-Jaring Kubus
Pada jaring-jaring kubus berbentuk deret \`[1][2][3][4]\` dengan sayap atas \`[5]\` dan bawah \`[6]\`:
- Sisi yang **berjarak tepat 1 kotak dalam satu garis lurus** pasti **saling berhadapan** (\`1 ↔ 3\`, \`2 ↔ 4\`, \`5 ↔ 6\`).
- **Aturan Emas Eliminasi**: Dua sisi yang saling berhadapan **TIDAK PERNAH** bisa terlihat bersamaan pada tampak kubus 3D (yang hanya menampilkan 3 sisi berdekatan)!

#### 2. 4 Aspek Penilaian Psikotes Kraepelin / Pauli
Psikolog HRD tidak hanya melihat seberapa banyak Anda menjumlahkan angka, melainkan **bentuk grafik kinerja** Anda:
| Aspek Penilaian | Indikator pada Lembar Kerja | Target Ideal |
|---|---|---|
| **Kecepatan (Panker)** | Rata-rata tinggi kolom yang terisi | Stabil di atas rata-rata, tidak terlalu lambat |
| **Ketelitian (Tianker)** | Jumlah salah hitung & coretan | Kesalahan minimal (<2% total hitungan) |
| **Kestabilan (Janker)** | Selisih kolom tertinggi & terendah | Grafik mulus/landai, bukan zig-zag ekstrem |
| **Ketahanan (Hanker)** | Tren dari paruh awal ke paruh akhir | Grafik mendatar atau **menanjak halus** di akhir |`,
    caseStudy2026:
      "Pada psikotes daring maupun klasikal 2026 di BUMN karya, perbankan, dan manufaktur otomotif (Astra, Pertamina, Mandiri), tes **Kraepelin/Pauli digital** menuntut konsistensi ritme selama 15–20 menit penuh. Peserta yang terlalu memaksakan kecepatan di 3 menit awal sering kehabisan fokus di menit ke-12 sehingga kurva ketahanan (Hanker) anjlok tajam.",
    cheatSheet2026: [
      "**Trik 5 Detik Kubus 3D**: Cari 3 pasang sisi berhadapan terlebih dahulu, lalu coret semua opsi kubus yang menampilkan sepasang sisi berhadapan sekaligus!",
      "**Trik Arah Simbol Kubus**: Jika dua opsi tersisa sama-sama bebas dari pasangan berhadapan, cek arah ujung panah/garis terhadap titik pertemuan 3 sisi (sudut bersama).",
      "**Strategi Ritme 80% Kraepelin**: Mulailah dengan kecepatan ~80% kapasitas maksimal agar tangan dan otak stabil hingga kolom terakhir—grafik stabil menanjak halus jauh lebih baik daripada awal tinggi lalu anjlok.",
    ],
    commonTraps2026: [
      "**Jebakan 'Ngebut di Awal' pada Kraepelin**: Mengisi 25 baris di kolom 1 lalu turun ke 12 baris di kolom 20 dibaca psikolog sebagai cepat lelah / mudah stres di bawah tekanan.",
      "**Salah Menulis Digit Puluhan**: Pada Kraepelin, \`7 + 8 = 15\` hanya ditulis angka satuannya saja (**`5`**), bukan `15`.",
    ],
    templateTitle2026: "Panduan Pacing & Pengecekan Cepat Spasial + Kraepelin",
    templateLanguage: "markdown",
    workTemplate2026: `## 1. Formula Eliminasi Jaring Kubus (Pola 1-4-1)
Baris Tengah: [A] [B] [C] [D]   | Sayap: [E] di atas B, [F] di bawah C
Pasangan Berhadapan (Mustahil Tampil Bersama):
- A <-> C
- B <-> D
- E <-> F

## 2. Target Kurva Kraepelin Ideal (40 Kolom)
- Kolom 1-10  : Ritme tenang ~80% kecepatan, akurasi 100%
- Kolom 11-25 : Pertahankan ritme konstan, jaga napas teratur
- Kolom 26-40 : Naikkan tempo +5-10% perlahan -> kurva menanjak halus!`,
    stepByStepGuide2026: [
      "Untuk soal kubus 3D, tandai pasangan sisi berhadapan dengan huruf/angka sebelum melihat pilihan jawaban.",
      "Latih penjumlahan pasangan angka satuan (`6+7=3`, `8+9=7`, `7+5=2`) selama 5 menit per hari sampai refleks otomatis.",
      "Saat salah tulis di Kraepelin, cukup coret satu garis tipis dan tulis angka benar di sebelahnya tanpa panik.",
    ],
  },

  // ======================== CPNS & KEDINASAN ========================
  cpns_1: {
    deepCoreMarkdown: `### 🇮🇩 Bedah Penalaran Kasus TWK SKD CPNS (Pancasila, UUD 1945, & Bela Negara)
TWK CAT BKN kini didominasi soal **HOTS (Higher Order Thinking Skills)** berbasis kasus ASN & kebangsaan, bukan sekadar hafalan tanggal sejarah:

#### 1. Pembeda Tajam 5 Sila Pancasila pada Kasus Nyata
| Sila | Fokus Nilai Utama | Contoh Implementasi ASN |
|---|---|---|
| **Sila 1** | Kebebasan beragama & toleransi keyakinan | Menyediakan ruang ibadah inklusif & menghormati hari besar semua umat |
| **Sila 2** | Martabat manusia, kesetaraan hak, empati | Menolak diskriminasi & perundungan terhadap kelompok rentan |
| **Sila 3** | Persatuan, cinta tanah air, kepentingan bangsa | Mengutamakan produk dalam negeri & menolak provokasi pemecah belah |
| **Sila 4** | Musyawarah mufakat, demokrasi, menghargai keputusan | Melaksanakan hasil rapat bersama meski berbeda pendapat sebelumnya |
| **Sila 5** | Keadilan distributif, kesejahteraan sosial, hidup hemat | Penyaluran bansos tepat sasaran & anti gaya hidup pamer (*flexing*) |

#### 2. Pilar Konstitusi & Bela Negara
- **Pasal 27 ayat (3) UUD 1945**: Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.
- **Pasal 30 ayat (1) UUD 1945**: Hak dan kewajiban dalam usaha pertahanan dan keamanan negara (TNI sebagai komponen utama, rakyat sebagai komponen pendukung).
- **Integritas vs Nasionalisme vs Bela Negara**: Integritas = *kesesuaian kata & perbuatan (anti korupsi)*; Nasionalisme = *cinta identitas & kepentingan bangsa*; Bela Negara = *tindakan nyata menjaga kedaulatan & layanan negara sesuai profesi*.`,
    caseStudy2026:
      "Pada seleksi CPNS 2026, banyak soal TWK menguji **Bela Negara non-militer sesuai profesi ASN**: misalnya seorang dokter puskesmas menolak suap proyek obat (*Integritas*), tetap bertugas di daerah 3T demi layanan warga (*Bela Negara*), dan menggunakan bahasa daerah secara santun saat sosialisasi (*Nasionalisme / Bhinneka Tunggal Ika*).",
    cheatSheet2026: [
      "**Sila 2 vs Sila 5**: Fokus pada *harkat/hak asasi individu & kemanusiaan* = **Sila 2**; fokus pada *keadilan sosial, pemerataan fasilitas publik, & sikap hemat* = **Sila 5**.",
      "**Integritas ASN**: Kata kuncinya adalah *kejujuran, konsistensi ucapan & tindakan, menolak gratifikasi, dan berani melaporkan kecurangan*.",
      "**Bahasa Indonesia TWK**: Fokus pada **kalimat efektif** (bebas pemborosan kata seperti *'para hadirin sekalian'* atau *'agar supaya'*), penulisan huruf kapital jabatan, serta ide pokok paragraf deduktif/induktif.",
    ],
    commonTraps2026: [
      "**Tertukar Nasionalisme vs Chauvinisme**: Nasionalisme mencintai bangsa sendiri sambil menghormati bangsa lain; Chauvinisme menganggap bangsa sendiri paling unggul dan merendahkan bangsa lain (bertentangan dengan Sila 2 & 3).",
      "**Salah Menebak Tujuan Pasal UUD 1945**: Bedakan **Pasal 27(3)** (*Bela Negara*) dengan **Pasal 30(1)** (*Pertahanan & Keamanan*).",
    ],
    templateTitle2026: "Matriks Klasifikasi Cepat Soal Kasus TWK CAT BKN",
    templateLanguage: "markdown",
    workTemplate2026: `Kunci Identifikasi Tema Soal TWK:
- Ada dilema suap / gratifikasi / manipulasi data   -> INTEGRITAS (Sila 1/2/5 & Anti-Korupsi)
- Ada konflik SARA / bahasa / produk lokal          -> NASIONALISME & BHINNEKA TUNGGAL IKA
- Ada pengabdian profesi di 3T / lawan hoaks/siber  -> BELA NEGARA (Pasal 27 ayat 3)
- Ada struktur lembaga negara (DPR, MK, BPK, KY)    -> PILAR UUD 1945 (Amandemen I-IV)
- Ada pertanyaan kalimat baku / tanda baca / ide    -> BAHASA INDONESIA (EYD V)`,
    stepByStepGuide2026: [
      "Kenali dulu klaster soal TWK (Pancasila, Integritas, Bela Negara, UUD 1945, atau Bahasa Indonesia) dari kalimat terakhir.",
      "Gunakan tabel pembeda Sila 2 vs Sila 5 dan Nasionalisme vs Bela Negara untuk mengeliminasi pengecoh yang mirip.",
      "Sisihkan maksimal 25 menit untuk 30 soal TWK agar waktu TIU dan TKP tetap aman.",
    ],
  },

  cpns_2: {
    deepCoreMarkdown: `### ⚡ Paket Rumus Kilat TIU CPNS (Target ≥ 140/175)
Subtes **TIU (35 soal)** adalah lumbung skor paling objektif untuk menembus perankingan 3× formasi. Kuasai 4 pola perhitungan berulang berikut:

1. **Perbandingan Senilai vs Berbalik Nilai**
   - **Senilai** (*makin banyak unit, makin besar biaya/jarak*): $\\frac{A_1}{B_1} = \\frac{A_2}{B_2}$.
   - **Berbalik Nilai** (*makin banyak pekerja, makin singkat waktu*): $P_1 \\times W_1 = P_2 \\times W_2$.
   - **Proyek Terhenti di Tengah Jalan**:
     $$\\text{Tambahan Pekerja} = \\frac{\\text{Pekerja Awal} \\times \\text{Hari Terhenti}}{\\text{Sisa Hari Efektif}}$$
2. **Kecepatan Berpapasan & Menyusul**
   - **Berpapasan (waktu berangkat sama)**: $t = \\frac{S_{total}}{v_1 + v_2}$.
   - **Menyusul (selisih jarak awal $\\Delta S$)**: $t = \\frac{\\Delta S}{v_{cepat} - v_{lambat}}$.
3. **Aritmatika Sosial (Untung, Rugi, Diskon)**
   - Harga Jual $= (1 + \\%U) \\times \\text{Harga Beli}$.
   - Harga Sebelum Diskon $d\\%$ $= \\frac{\\text{Harga Bayar}}{1 - d\\%}$.
4. **Silogisme & Penalaran Analitis**
   - Terapkan Hukum Modus Ponens, Modus Tollens, Kontraposisi, dan sketsa slot posisi.`,
    caseStudy2026:
      "Pada CAT BKN 2026, soal hitungan TIU semakin sering menggabungkan **perbandingan berbalik nilai dengan jeda proyek** (contoh: *Proyek 30 hari oleh 12 pekerja, setelah jalan 10 hari terhenti 4 hari, berapa pekerja tambahan agar tepat waktu?* → `12 × 4 / (30 - 10 - 4) = 48 / 16 = 3 pekerja`). Menguasai rumus cepat menyelesaikan soal ini dalam **10 detik**!",
    cheatSheet2026: [
      "**Cek Berpapasan vs Menyusul**: Berpapasan = kecepatan **dijumlahkan** ($v_1 + v_2$); Menyusul = kecepatan **dikurangkan** ($v_2 - v_1$).",
      "**Trik Perbandingan Usia**: Selisih usia dua orang **selalu konstan** sepanjang masa! Gunakan selisih rasio untuk mencari usia sekarang tanpa persamaan panjang.",
      "**Perbandingan Kuantitas ($X$ vs $Y$)**: Jangan hitung hasil eksak jika bisa dibandingkan langsung—misalnya $X = 3/7$ vs $Y = 4/9$ cukup kali silang `3×9 (27) < 4×7 (28)` → $X < Y$.",
    ],
    commonTraps2026: [
      "**Lupa Mengurangi Sisa Hari Proyek**: Pada rumus tambahan pekerja, penyebut adalah **sisa hari efektif setelah libur** (`Total - Sudah Jalan - Libur`), bukan sisa hari sebelum libur.",
      "**Salah Membaca 'Tambahan' vs 'Total Pekerja'**: Jika soal menanyakan *tambahan pekerja*, jawab `3`; jika *total pekerja yang dibutuhkan*, jawab `12 + 3 = 15`!",
    ],
    templateTitle2026: "Lembar Rumus Sakti TIU 25 Detik (CAT BKN)",
    templateLanguage: "markdown",
    workTemplate2026: `1. Pekerja Terhenti : Tambahan = (Pekerja_Awal x Hari_Libur) / (Total - Jalan - Libur)
2. Berpapasan       : t = Jarak / (v1 + v2)
3. Menyusul         : t = (v1 x selisih_waktu) / (v2 - v1)
4. Bunga Tunggal    : Bunga = Modal x (%Bunga/thn) x (bulan / 12)
5. Pecahan Cepat    : 12,5% = 1/8 | 16,67% = 1/6 | 37,5% = 3/8 | 62,5% = 5/8 | 87,5% = 7/8`,
    stepByStepGuide2026: [
      "Kerjakan soal analogi, deret, dan figural TIU lebih dulu (15–20 detik/soal) untuk mengumpulkan poin cepat.",
      "Tulis rumus inti perbandingan atau kecepatan di kertas buram, lalu cek apakah soal menanyakan 'tambahan' atau 'total'.",
      "Alokasikan tepat 35 menit untuk 35 soal TIU agar tidak menggerus waktu TKP.",
    ],
  },

  cpns_3: {
    deepCoreMarkdown: `### 🎯 Peta 6 Aspek TKP & Formula Konsisten Memilih Opsi Skor 5
Pada **TKP (45 soal, skor 1–5 per soal)** tidak ada jawaban salah total, tetapi selisih 1 poin per soal berarti selisih **45 poin** pada total SKD! Kenali 6 aspek resmi PermenPAN-RB dan kata kunci skor 5-nya:

| Aspek TKP | Ciri Soal | Kata Kunci Opsi Skor 5 |
|---|---|---|
| **Pelayanan Publik** | Keluhan warga, antrean, kelompok rentan | Solutif, ramah, transparan, **tetap patuh SOP**, proaktif memberi kemudahan |
| **Jejaring Kerja** | Koordinasi lintas instansi / mitra eksternal | Membangun relasi profesional, terbuka, memperluas kolaborasi |
| **Sosial Budaya** | Penempatan daerah baru, perbedaan adat/agama | Menghargai kearifan lokal, beradaptasi inklusif, tidak menghakimi |
| **TIK (Digitalisasi)** | Aplikasi SPBE baru, rekan gagap teknologi | Cepat mengadopsi sistem digital **sekaligus mendampingi rekan belajar** |
| **Profesionalisme** | Konflik urusan pribadi vs tugas kantor, lembur | Mengutamakan amanah tugas & kualitas hasil dengan manajemen waktu baik |
| **Anti-Radikalisme** | Hoaks, intoleransi, ajakan kelompok ekstrem | Menolak tegas secara bijak, verifikasi fakta, melapor lewat jalur resmi |`,
    caseStudy2026:
      "Tren TKP CAT BKN 2026 menekankan **transformasi digital layanan publik (SPBE)** dan **literasi anti-hoaks di grup internal ASN**. Ketika rekan kerja menyebarkan berita provokatif di grup WhatsApp kantor, opsi skor 5 bukanlah diam saja (skor 2) atau memarahi secara emosional (skor 3), melainkan **mengingatkan dengan santun disertai verifikasi fakta resmi serta mengajak menjaga netralitas ASN**.",
    cheatSheet2026: [
      "**Formula Skor 5 = Proaktif + Sesuai SOP + Berdampak Positif ke Tim/Warga**: Jika ada dua opsi positif, pilih yang **Anda sendiri mengambil inisiatif tindakan nyata**, bukan sekadar menyarankan atau melempar ke atasan.",
      "**Aspek TIK**: Selalu pilih opsi yang memadukan *pemanfaatan teknologi* + *berbagi ilmu ke rekan tim*.",
      "**Aspek Profesionalisme**: Utamakan kewajiban pekerjaan utama saat jam dinas, namun tetap kelola urusan keluarga secara bijak (mis. koordinasi delegasi resmi jika darurat medis).",
    ],
    commonTraps2026: [
      "**Jebakan Empati Melanggar SOP**: Meloloskan berkas warga yang kurang lengkap karena merasa kasihan terlihat baik, tetapi mendapat skor rendah (2–3) karena merusak akuntabilitas hukum.",
      "**Jebakan Terlalu Pasif**: Opsi seperti *'Menunggu arahan atasan saja'* atau *'Membiarkan selama tidak mengganggu saya'* hampir selalu bernilai 1–2.",
    ],
    templateTitle2026: "Checklist Eliminasi 15 Detik Soal TKP CAT BKN",
    templateLanguage: "markdown",
    workTemplate2026: `1. Baca kalimat terakhir -> Identifikasi 1 dari 6 Aspek TKP.
2. Coret 2 opsi yang pasif, emosional, atau melanggar SOP/netralitas ASN.
3. Bandingkan 2 opsi terbaik tersisa:
   - Opsi A: Hanya menyelesaikan diri sendiri -> biasanya Skor 4
   - Opsi B: Menyelesaikan tuntas + sesuai SOP + memberdayakan warga/tim -> Skor 5!`,
    stepByStepGuide2026: [
      "Biasakan membaca kalimat terakhir soal TKP terlebih dahulu untuk menangkap aspek yang sedang diuji.",
      "Pastikan pilihan Anda tidak pernah mengorbankan SOP demi alasan kasihan atau pertemanan.",
      "Selesaikan 45 soal TKP dalam 30 menit (40 detik/soal) agar tersisa 10 menit untuk review soal ragu.",
    ],
  },

  // ======================== INTERVIEW HR & USER ========================
  hr_1: {
    deepCoreMarkdown: `### 🎙️ Arsitektur Jawaban STAR yang Meyakinkan HR & Hiring Manager
Pewawancara menggunakan **Behavioral Event Interview (BEI)** karena perilaku masa lalu adalah prediktor terbaik kinerja masa depan. Proporsi waktu ideal dalam jawaban 2 menit adalah **S (15%) – T (15%) – A (50%) – R (20%)**:

| Komponen | Durasi Ideal | Fokus Utama | Kesalahan yang Harus Dihindari |
|---|---|---|---|
| **S — Situation** | 15–20 detik | Konteks proyek, skala masalah, siapa yang terlibat | Bercerita terlalu panjang tentang sejarah perusahaan |
| **T — Task** | 15–20 detik | Tanggung jawab **spesifik Anda** dan target yang harus dicapai | Mengaburkan peran Anda di dalam kata *"kami"* |
| **A — Action** | 50–60 detik | 2–3 langkah konkret yang **Anda** lakukan, alasan keputusan, dan trade-off | Menjelaskan terlalu abstrak (*"saya bekerja keras"*) |
| **R — Result** | 20–30 detik | Dampak terukur (angka %, waktu, biaya) + pembelajaran (*reflection*) | Berhenti tanpa hasil terukur atau pelajaran nyata |

#### Contoh Jawaban STAR Berkualitas Tinggi
- **S**: *"Saat magang di tim produk, halaman checkout web kami mengalami drop-off 38% di perangkat mobile."*
- **T**: *"Saya ditugaskan mengaudit alur form dan menurunkan rasio gagal checkout dalam 2 minggu."*
- **A**: *"Saya menganalisis log error, memangkas field form dari 9 menjadi 4, menambahkan validasi inline real-time, dan mengujinya ke 15 pengguna."*
- **R**: *"Tingkat keberhasilan checkout naik 22% dalam 10 hari, dan pola validasi ini dijadikan standar komponen tim."*`,
    caseStudy2026:
      "Dalam wawancara HR & User 2026 di perusahaan teknologi Indonesia (GoTo, Traveloka, Bank Digital), pewawancara rutin mengajukan pertanyaan lanjutan (*probing*) tepat di bagian **Action**—seperti *'Mengapa Anda memilih pendekatan X dibanding Y?'* dan *'Apa yang akan Anda lakukan berbeda jika proyek itu diulang hari ini?'*. Menyiapkan 5 bank cerita STAR membuat Anda siap menjawab hampir seluruh pertanyaan perilaku.",
    cheatSheet2026: [
      "**Gunakan 'Saya', Bukan Hanya 'Kami'**: Pewawancara merekrut Anda, bukan mantan tim Anda. Jelaskan kontribusi personal Anda secara eksplisit.",
      "**Rumus Bank 5 Cerita STAR**: Siapkan 5 cerita utama mencakup: *(1) Prestasi terbesar, (2) Kegagalan & pemulihan, (3) Konflik tim, (4) Bekerja di bawah tekanan deadline, (5) Inisiatif kepemimpinan*.",
      "**Tambahkan '+L' (Learning)**: Akhiri bagian *Result* dengan 1 kalimat refleksi pembelajaran untuk menunjukkan *growth mindset*.",
    ],
    commonTraps2026: [
      "**Terlalu Lama di Situation (60%)**: Menghabiskan 2 menit menjelaskan latar belakang lalu hanya 15 detik menjelaskan aksi nyata membuat pewawancara kehilangan fokus.",
      "**Menyalahkan Rekan / Atasan Lama**: Saat ditanya tentang konflik atau kegagalan, fokus pada penyelesaian masalah dan sistem, bukan menyerang karakter orang lain.",
    ],
    templateTitle2026: "Template Kartu Bank Cerita STAR + Learning (Siap Latihan)",
    templateLanguage: "markdown",
    workTemplate2026: `## Judul Cerita: [Misal: Mengatasi Deadline Kritis Proyek API]
- **Situation (15%)**: [Konteks tim/kampus/proyek + angka skala masalah]
- **Task (15%)**     : [Peran spesifik SAYA + target waktu/kualitas]
- **Action (50%)**   :
  1. [Langkah analisis / prioritas yang SAYA ambil]
  2. [Eksekusi teknis / komunikasi lintas pihak yang SAYA pimpin]
  3. [Mitigasi risiko yang SAYA terapkan]
- **Result (20%)**   : [Angka dampak terukur: %, waktu, skor, atau efisiensi]
- **Learning**       : [1 kebiasaan baru yang saya terapkan sejak kejadian ini]`,
    stepByStepGuide2026: [
      "Tulis minimal 3 cerita STAR dari pengalaman proyek kuliah, organisasi, magang, atau Interactive Lab SkillOra.",
      "Latih pengucapan masing-masing cerita dengan timer 90–120 detik agar padat dan tidak bertele-tele.",
      "Uji respons Anda dengan fitur Mock Interview Suara AI untuk berlatih menjawab pertanyaan probing mendadak.",
    ],
  },

  hr_2: {
    deepCoreMarkdown: `### 🚀 Merancang Elevator Pitch 60 Detik & Menaklukkan Wawancara User
Pertanyaan pembuka *"Ceritakan tentang diri Anda"* menentukan kesan pertama seluruh sesi wawancara. Gunakan struktur **Present → Past → Future (PPF)** dalam 60 detik:

1. **Present (20 detik)**: Identitas profesional saat ini + spesialisasi utama + 1 bukti terkuat (*"Saya mahasiswa tingkat akhir / lulusan Informatika yang fokus pada pengembangan web React & Node.js dengan 3 proyek terverifikasi..."*).
2. **Past (25 detik)**: 1–2 pencapaian paling relevan dengan posisi yang dilamar (sertakan angka dampak!).
3. **Future (15 detik)**: Mengapa perusahaan ini dan nilai apa yang siap Anda bawa sejak minggu pertama.

#### Perbedaan Fokus HR Interview vs User Interview
| Dimensi | HR Interview | User / Hiring Manager Interview |
|---|---|---|
| **Tujuan Utama** | *Culture fit*, motivasi, stabilitas, komunikasi | Kedalaman teknis, *problem solving*, cara kerja di tim |
| **Gaya Pertanyaan** | Kepribadian, nilai kerja, rencana karier, gaji | Bedah proyek portofolio, studi kasus nyata, *trade-off* solusi |
| **Strategi Menjawab** | Antusias, jujur, terstruktur, riset visi perusahaan | Berpikir keras (*think out loud*), jelaskan alasan di balik keputusan |`,
    caseStudy2026:
      "Pada User Interview 2026, hiring manager sering membuka langsung proyek GitHub atau Portofolio Publik kandidat lalu bertanya: *'Jika trafik fitur ini naik 10x lipat, bagian mana yang pertama kali bermasalah dan bagaimana Anda memperbaikinya?'*. Kandidat yang mampu menjelaskan **alasan arsitektur & batasan proyeknya** hampir selalu lolos dibanding yang hanya menghafal definisi teori.",
    cheatSheet2026: [
      "**Formula PPF 60 Detik**: *Present* (siapa saya & keahlian inti) → *Past* (1 bukti hasil terukur) → *Future* (mengapa saya cocok di tim ini).",
      "**Think Out Loud di User Interview**: Saat diberi studi kasus mendadak, jangan diam membisu—sampaikan asumsi, klarifikasi batasan, lalu uraikan 2 opsi solusi beserta *trade-off*-nya.",
      "**Kuasai Setiap Baris di CV Anda**: Apa pun proyek atau skill yang tertulis di CV berpeluang 90% ditanyakan secara mendalam oleh User.",
    ],
    commonTraps2026: [
      "**Membaca Ulang CV Secara Kronologis dari SD/SMA**: Pewawancara sudah memegang CV Anda; fokuslah pada narasi relevansi terhadap peran yang dilamar.",
      "**Menjawab 'Saya Tidak Tahu' Lalu Berhenti**: Jika belum pernah memakai suatu tools, jujurlah lalu kaitkan dengan konsep serupa yang sudah Anda kuasai dan cara Anda mempelajarinya cepat.",
    ],
    templateTitle2026: "Skrip Elevator Pitch 60 Detik (Formula Present–Past–Future)",
    templateLanguage: "markdown",
    workTemplate2026: `[PRESENT - 20 detik]
"Halo Bapak/Ibu, saya [Nama], [Mahasiswa Akhir/Fresh Graduate/Engineer] dengan fokus di [Bidang Utama, mis. Frontend & Product Engineering]. Saat ini saya aktif membangun aplikasi berbasis [2-3 Skill Inti]."

[PAST - 25 detik]
"Pada proyek terakhir saya di [Magang/Kampus/SkillOra], saya bertanggung jawab [Tugas Utama] dan berhasil [Hasil Terukur, mis. mempercepat waktu muat 35% / menyelesaikan modul sesuai standar industri]."

[FUTURE - 15 detik]
"Saya sangat tertarik bergabung di [Nama Perusahaan] karena [Alasan Spesifik Produk/Misi], dan saya siap berkontribusi langsung membantu tim [Target Peran] sejak hari pertama."`,
    stepByStepGuide2026: [
      "Tulis skrip PPF Anda sepanjang 110–130 kata agar pas diucapkan santai dalam 55–65 detik.",
      "Siapkan penjelasan teknis mendalam (arsitektur, tantangan, dan metrik) untuk 2 proyek terbaik di portofolio Anda.",
      "Rekam suara Anda saat membawakan Elevator Pitch untuk mengecek intonasi, kecepatan bicara, dan kejelasan artikulasi.",
    ],
  },

  int_3: {
    deepCoreMarkdown: `### 💼 Negosiasi Kompensasi Berbasis Data, Pertanyaan Balik, & Follow-Up
Banyak kandidat kuat kehilangan 15–30% potensi kompensasi hanya karena tidak siap saat ditanya ekspektasi gaji atau tidak mengajukan pertanyaan strategis di akhir wawancara.

#### 1. Teknik Menjawab Ekspektasi Gaji Secara Profesional
- **Langkah 1 (Riset Rentang Pasar)**: Ketahui kisaran gaji peran & kota Anda (*Glassdoor, Glints, JobStreet, survei gaji tech/BUMN Indonesia*).
- **Langkah 2 (Berikan Rentang Berbasis Nilai, Bukan Angka Tunggal)**:
  *"Berdasarkan riset pasar untuk peran Junior Full-Stack di Jakarta serta pengalaman proyek React/PostgreSQL saya, ekspektasi saya berada di rentang Rp9 juta – Rp11 juta gross per bulan, namun saya terbuka berdiskusi melihat paket benefit dan ruang berkembang secara keseluruhan."*
- **Langkah 3 (Evaluasi Total Compensation)**: Pertimbangkan THP, THR, BPJS, tunjangan makan/transport, bonus kinerja, dan anggaran pelatihan.

#### 2. 3 Pertanyaan Balik yang Membuat Anda Menonjol
1. **Ekspektasi 90 Hari**: *"Seperti apa indikator keberhasilan seseorang di posisi ini dalam 3 bulan pertama?"*
2. **Tantangan Tim Saat Ini**: *"Apa tantangan terbesar yang sedang tim hadapi kuartal ini yang bisa segera dibantu oleh posisi ini?"*
3. **Budaya & Proses Kerja**: *"Bagaimana alur kolaborasi dan feedback antar engineer, produk, dan bisnis di tim ini?"*`,
    caseStudy2026:
      "Pada proses offering 2026 di startup & korporasi Indonesia, HRD mengapresiasi kandidat yang mengirim **email thank-you note dalam 24 jam** setelah wawancara dengan merangkum 1 poin diskusi penting. Kandidat yang melakukan follow-up profesional menunjukkan etika komunikasi kerja yang matang dan meningkatkan *top-of-mind recall* saat panel membandingkan kandidat akhir.",
    cheatSheet2026: [
      "**Jangan Pernah Menyebut 'Terserah Perusahaan'**: Terlihat tidak paham nilai diri; selalu berikan rentang yang wajar (`±15–20%`) berbasis riset pasar.",
      "**Siapkan Minimal 2 Pertanyaan Balik Cerdas**: Menjawab *'Tidak ada pertanyaan'* saat diberi kesempatan sering dibaca sebagai kurangnya ketertarikan terhadap peran.",
      "**Aturan 24 Jam Thank-You Email**: Kirim ucapan terima kasih singkat (4–5 kalimat) yang menyinggung 1 topik spesifik dari wawancara tadi.",
    ],
    commonTraps2026: [
      "**Langsung Menanyakan Cuti & Jam Pulang di Wawancara Pertama**: Tanyakan dulu soal dampak pekerjaan, ekspektasi kinerja, dan budaya tim; bahas detail benefit saat tahap HR/Offering.",
      "**Menyebut Rentang Terlalu Lebar (mis. 5–15 Juta)**: Rentang ideal memiliki selisih 15–25% dari batas bawah ke batas atas agar tetap kredibel.",
    ],
    templateTitle2026: "Template Email Thank-You & Follow-Up Pasca Wawancara",
    templateLanguage: "markdown",
    workTemplate2026: `Subject: Terima Kasih atas Kesempatan Wawancara – [Nama Anda] ([Nama Posisi])

Halo Bapak/Ibu [Nama Pewawancara],

Terima kasih banyak atas waktu dan diskusi yang sangat insightful hari ini mengenai posisi [Nama Posisi] di [Nama Perusahaan].

Saya semakin antusias setelah mendengar rencana tim dalam [sebutkan 1 proyek/tantangan spesifik yang dibahas saat wawancara]. Pengalaman saya di [1 keahlian relevan] membuat saya yakin dapat berkontribusi nyata untuk target tersebut.

Jika ada informasi tambahan atau portofolio yang dibutuhkan, saya siap mengirimkannya kapan saja. Semoga sukses untuk proses seleksi selanjutnya.

Salam hangat,
[Nama Lengkap]
[Link Portofolio Publik / LinkedIn]`,
    stepByStepGuide2026: [
      "Lakukan riset rentang gaji pasar untuk posisi target Anda di 2 platform lowongan sebelum hari wawancara.",
      "Catat 3 pertanyaan balik di buku catatan kecil agar siap diajukan saat sesi penutup.",
      "Kirim email ucapan terima kasih maksimal 24 jam setelah wawancara selesai.",
    ],
  },

  // ======================== SJT & WORK ETHICS ========================
  sjt_1: {
    deepCoreMarkdown: `### ⚖️ Kerangka Pengambilan Keputusan pada Dilema Tempat Kerja (SJT)
**Situational Judgment Test (SJT)** mengukur kematangan profesional ketika Anda menghadapi konflik kepentingan, batas waktu ketat, atau kesalahan kerja. Gunakan prinsip **4-Pilar Etika Profesional** untuk menilai setiap opsi:

1. **Akuntabilitas (Ownership)**: Akui kesalahan secara cepat dan tawarkan rencana mitigasi—jangan menyembunyikan bug/kesalahan atau melempar tanggung jawab ke rekan.
2. **Transparansi & Komunikasi Dini (*Early Escalation*)**: Beri tahu atasan/klien **sebelum** deadline terlewat disertai opsi solusi (*"Kami butuh tambahan 4 jam untuk pengujian, atau kita bisa rilis fitur inti dulu hari ini"*).
3. **Kepatuhan & Privasi Data**: Tolak permintaan berbagi akun, password, atau data pelanggan keluar jalur resmi meski diminta oleh rekan dekat.
4. **Konstruktif & Empatik**: Selesaikan gesekan antar rekan secara privat (*1-on-1*), berbasis fakta pekerjaan, bukan emosi di grup publik.`,
    caseStudy2026:
      "Dalam SJT korporasi dan konsultan 2026 (Deloitte, PwC, Bank Swasta, BUMN), skenario populer meliputi **kebocoran data rahasia lewat AI publik** (mis. rekan ingin menempelkan data nasabah ke chatbot gratis agar cepat selesai). Jawaban berperingkat tertinggi selalu menolak pelanggaran privasi data secara santun, menjelaskan risikonya, dan menawarkan alternatif aman sesuai kebijakan TI perusahaan.",
    cheatSheet2026: [
      "**Prinsip 'Bring Solutions, Not Just Problems'**: Opsi terbaik saat melapor kendala selalu menyertakan 1–2 usulan solusi konkret.",
      "**Private Feedback, Public Praise**: Jika rekan melakukan kesalahan, tegur secara personal dan konstruktif—bukan mempermalukan di grup tim.",
      "**Kombinasi Cepat + Patuh**: Jangan pernah mengorbankan kepatuhan hukum/keamanan demi sekadar mengejar kecepatan semu.",
    ],
    commonTraps2026: [
      "**Jebakan 'Pahlawan Tunggal'**: Mengerjakan ulang semua pekerjaan rekan diam-diam sampai larut malam tanpa komunikasi justru merusak transparansi beban kerja tim.",
      "**Jebakan 'Menghindari Konflik'**: Membiarkan pelanggaran standar kualitas lolos ke klien demi menjaga perasaan rekan selalu berujung skor rendah.",
    ],
    templateTitle2026: "Checklist Evaluasi 4 Dimensi Skenario SJT",
    templateLanguage: "markdown",
    workTemplate2026: `Saat membaca 4 opsi SJT, beri skor cepat (+1 / -1):
[+1] Mengambil tanggung jawab & menawarkan solusi konkret
[+1] Mengomunikasikan risiko lebih awal ke pemangku kepentingan terkait
[+1] Menjaga kerahasiaan data, etika, dan SOP perusahaan
[+1] Menyelesaikan konflik secara tenang & empatik (1-on-1)
[-1] Menyalahkan pihak lain, pasif menunggu, atau melanggar keamanan data`,
    stepByStepGuide2026: [
      "Identifikasi pemangku kepentingan utama pada skenario (klien, atasan, rekan tim, atau regulasi).",
      "Coret opsi yang bersifat pasif, emosional, atau melanggar integritas data.",
      "Pilih opsi yang paling seimbang antara penyelesaian masalah cepat dan komunikasi transparan.",
    ],
  },

  sjt_2: {
    deepCoreMarkdown: `### 📋 Matriks Eisenhower, Manajemen SLA, & Escalation Matrix
Ketika 4 tugas mendadak datang bersamaan, profesional dinilai dari **bagaimana mereka memprioritaskan dampak**, bukan dari siapa yang berteriak paling keras:

| Kuadran Eisenhower | Sifat Tugas | Strategi Eksekusi | Contoh Nyata |
|---|---|---|---|
| **Q1: Mendesak & Penting** | Kritis, berdampak langsung pada klien/SLA | **Kerjakan Sekarang (Do First)** | Perbaikan bug pembayaran produksi yang gagal |
| **Q2: Penting, Tidak Mendesak** | Strategis, mencegah krisis di masa depan | **Jadwalkan Blok Waktu (Schedule)** | Dokumentasi SOP, otomasi tes, pengembangan skill |
| **Q3: Mendesak, Kurang Penting** | Interupsi rutin dari pihak lain | **Delegasikan / Batasi Waktu (Delegate)** | Permintaan data ad-hoc yang sudah ada di dashboard |
| **Q4: Tidak Mendesak & Tidak Penting** | Distraksi tanpa nilai tambah | **Eliminasi (Drop)** | Rapat tanpa agenda jelas atau notifikasi non-kerja |

#### Kapan Harus Melakukan Eskalasi (*Escalation Matrix*)?
1. **Level 1 (Mandiri)**: Masalah masih dalam wewenang & SLA Anda → selesaikan langsung.
2. **Level 2 (Koordinasi Rekan/Lead)**: Terjadi *blocker* lintas tim atau estimasi meleset >20% → eskalasi dini dengan opsi *trade-off* (*scope vs timeline*).
3. **Level 3 (Insiden Kritis / Kepatuhan)**: Dampak finansial, keamanan data, atau komplain publik → eskalasi segera ke manajer/tim insiden sesuai SOP.`,
    caseStudy2026:
      "Pada simulasi kerja *In-Tray Exercise* rekrutmen MT 2026, kandidat diberikan 8 email masuk dalam 15 menit (mulai dari komplain VIP klien, permintaan laporan manajer, hingga undangan rapat opsional). Kandidat yang memetakan email ke **Matriks Eisenhower** dan menegosiasikan ulang deadline tugas Q2/Q3 secara transparan meraih skor manajemen prioritas tertinggi.",
    cheatSheet2026: [
      "**Negosiasi Prioritas (Bukan Sekadar Bilang 'Tidak')**: Saat tugas baru datang di tengah deadline kritis, katakan: *'Saat ini saya sedang menyelesaikan X (deadline 15.00). Apakah tugas Y ini lebih prioritas sehingga X boleh digeser ke besok pagi?'*",
      "**Aturan 30% Buffer**: Eskalasi dilakukan saat Anda baru menyadari potensi keterlambatan, bukan 5 menit sebelum deadline berakhir.",
      "**Dokumentasi Serah Terima**: Setiap delegasi wajib mencantumkan *Definisi Selesai (DoD)* dan batas waktu pengecekan.",
    ],
    commonTraps2026: [
      "**Mengiyakan Semua Tugas Tanpa Menghitung Kapasitas**: Berujung gagal di semua deadline sekaligus (*overpromise, underdeliver*).",
      "**Terlalu Cepat Mengeskalasi Masalah Kecil**: Mengganggu manajer untuk hal yang seharusnya bisa dicari di dokumentasi internal menurunkan nilai kemandirian.",
    ],
    templateTitle2026: "Template Pesan Negosiasi Prioritas & Eskalasi Dini ke Atasan",
    templateLanguage: "markdown",
    workTemplate2026: `Halo [Nama Lead/Manajer],

Update terkait tugas [Nama Tugas A] (target selesai: [Jam/Tanggal]):
1. Progres saat ini: [X]% selesai.
2. Kendala / Tugas Baru Masuk: Baru saja masuk permintaan [Tugas B] dari [Tim/Klien] yang membutuhkan ~[N] jam.
3. Opsi Prioritas:
   - Opsi 1 (Rekomendasi): Fokus menuntaskan [Tugas A] hari ini, lalu mulai [Tugas B] besok pukul 09.00.
   - Opsi 2: Kerjakan [Tugas B] sekarang, dengan konsekuensi [Tugas A] bergeser ke [Waktu Baru].

Mohon arahan opsi mana yang paling selaras dengan prioritas tim hari ini. Terima kasih!`,
    stepByStepGuide2026: [
      "Kelompokkan daftar tugas harian Anda ke 4 kuadran Eisenhower setiap pagi selama 3 menit.",
      "Identifikasi 1 tugas Q1 paling berdampak untuk dituntaskan sebelum membuka pesan rutin.",
      "Gunakan template negosiasi 2-opsi setiap kali terjadi bentrok deadline lintas pemangku kepentingan.",
    ],
  },

  // ======================== BUSINESS ENGLISH ========================
  eng_1: {
    deepCoreMarkdown: `### ✉️ Anatomi Email Bisnis Bahasa Inggris Berstandar Global
Email profesional yang efektif dapat dipahami dalam **10 detik pertama** (*BLUF — Bottom Line Up Front*):

1. **Subject Line Spesifik & Actionable**
   - ❌ *Bad*: \`Update\` atau \`Question\`
   - ✅ *Good*: \`[Action Required] Q3 Budget Review – Feedback Needed by Thu 5 PM\`
2. **Salutation & Opening yang Tepat**
   - Formal: \`Dear Mr. Santoso,\` / \`Dear Hiring Team,\`
   - Semi-formal (rekan/klien rutin): \`Hi Sarah,\` / \`Hello Team,\`
3. **Body Ringkas (3 Bagian)**
   - *Purpose*: \`I am writing to follow up on...\` / \`Please find attached the revised proposal for...\`
   - *Key Details*: Gunakan bullet points untuk angka, tanggal, atau daftar item.
   - *Clear Call-to-Action (CTA)*: \`Could you please confirm your availability by Friday at 2 PM WIB?\`
4. **Polite Sign-off**: \`Best regards,\` / \`Kind regards,\` / \`Sincerely,\` diikuti nama, jabatan, dan kontak.

#### Frasa Diplomatis (*Softening Tone*)
- Alih-alih \`You made a mistake in the report\` → gunakan \`I noticed a slight discrepancy in the Q2 figures; could we double-check row 14?\`
- Alih-alih \`Send this ASAP\` → gunakan \`Would it be possible to share this by 4 PM today so we can stay on schedule?\``,
    caseStudy2026:
      "Pada perusahaan multinasional dan remote tech global yang merekrut talenta Indonesia di 2026, tes menulis email bisnis menilai **kejelasan CTA, nada diplomatis, dan bebas dari penerjemahan literal Indonesia–Inggris** (seperti *'I want to ask'* yang terlalu kaku diganti menjadi *'I would like to inquire about...'* atau *'Could you clarify...'*).",
    cheatSheet2026: [
      "**Formula BLUF**: Letakkan maksud utama dan permintaan aksi di **kalimat pertama**, bukan tersembunyi di paragraf keempat.",
      "**Hindari Passive-Aggressive**: Ganti *'As per my last email'* dengan *'Following up on my previous note regarding...'*.",
      "**CC vs BCC**: Gunakan `To` untuk pihak yang wajib bertindak, `CC` untuk pihak yang sekadar perlu tahu, dan `BCC` untuk pengiriman massal agar privasi email terjaga.",
    ],
    commonTraps2026: [
      "**Kesalahan 'Please find attached' tanpa lampiran**: Selalu lampirkan file dulu sebelum menulis alamat penerima (`To:`) untuk mencegah email terkirim tanpa attachment.",
      "**Translasi Literal 'Thank you before'**: Dalam Business English yang benar adalah **`Thank you in advance`** atau **`I appreciate your help with this`**.",
    ],
    templateTitle2026: "Template Email Follow-Up & Permintaan Persetujuan Klien/Manajer",
    templateLanguage: "markdown",
    workTemplate2026: `Subject: [Approval Needed] UI Prototype v2 for Onboarding Flow – Due Wed, 3 PM WIB

Hi [Name],

I hope your week is going well. I am sharing the updated UI prototype (v2) for the onboarding flow, incorporating the feedback from Monday's review.

Key updates:
- Reduced registration steps from 5 to 3 screens
- Added inline validation for corporate email domains
- Updated mobile responsive breakpoints

Next step: Could you please review the link below and let me know if we are approved to hand this off to engineering by Wednesday at 3 PM WIB?
Link: [URL]

Thank you in advance for your feedback.

Best regards,
[Your Name]
[Role / Title]`,
    stepByStepGuide2026: [
      "Tulis subject line yang memuat kategori aksi (`[Action Required]`, `[FYI]`, atau `[Update]`) + topik + tenggat waktu.",
      "Batasi setiap paragraf maksimal 2–3 baris dan ubah rincian menjadi bullet points.",
      "Baca ulang sekali khusus untuk memeriksa nada sopan (`Could you...`, `Would you mind...`) dan kelengkapan lampiran.",
    ],
  },

  eng_2: {
    deepCoreMarkdown: `### 📝 Workplace Grammar & Error Identification (TOEIC & Corporate Test)
Tes tata bahasa kerja (*TOEIC Part 5/6 & EF SET*) berulang kali menguji 5 struktur inti berikut:

| Aturan Grammar | Pola Benar | Kesalahan Umum |
|---|---|---|
| **Subject-Verb Agreement** | *The list of approved vendors **is** ready.* (Subjek inti = *list*, tunggal) | Menggunakan *are* karena terkecoh kata *vendors* sebelum kata kerja |
| **Conditional Sentences** | Type 1: *If we **launch** today, we **will** hit the target.*<br>Type 2: *If I **were** the lead, I **would** automate tests.* | Memakai *will* di dalam klausa *If* (*If we will launch...* ❌) |
| **Parallel Structure** | *The role requires **analyzing** data, **building** dashboards, and **presenting** insights.* | Mencampur bentuk (*analyzing, to build, and presentation* ❌) |
| **Prepositions of Time** | **at** 9 AM · **on** Monday / July 15 · **in** 2026 / July / Q3 | Tertukar *in Monday* atau *on July 2026* |
| **Word Form (POS)** | *We need to **implement** (V) a **scalable** (Adj) **solution** (N) **effectively** (Adv).* | Memakai kata benda/sifat di posisi kata keterangan |

#### Teknik Cepat Error Identification
Periksa berurutan: **(1) Subjek–Kata Kerja**, **(2) Bentuk Tenses & Penanda Waktu** (*since, already, yesterday, by next week*), **(3) Kesejajaran (Parallelism)**, lalu **(4) Preposisi & Bentuk Kata** (*-tion, -ive, -ly*).`,
    caseStudy2026:
      "Dalam tes bahasa Inggris rekrutmen BUMN & korporasi 2026 (setara TOEIC ≥ 650 / CEFR B2), 50% soal *incomplete sentences* dapat dijawab dalam **10 detik** cukup dengan melihat kata tepat sebelum dan sesudah bagian rumpang (mis. setelah `a / an / the` + `[...]` + `noun`, hampir pasti diisi **Adjective**).",
    cheatSheet2026: [
      "**Penanda Tenses Instan**: `since / for / recently / yet` → **Present Perfect** (`has/have + V3`); `by + waktu masa depan` → **Future Perfect** (`will have + V3`); `yesterday / ago / in 2024` → **Past Simple** (`V2`).",
      "**Subjek Jamak Tersembunyi**: `Each of / Every / One of / Neither of` selalu diikuti kata kerja **tunggal** (*Each of the engineers **has** access*).",
      "**Despite vs Although**: `Despite / In spite of` diikuti **Noun/Gerund** (*Despite the delay...*); `Although / Even though` diikuti **Subject + Verb** (*Although the release was delayed...*).",
    ],
    commonTraps2026: [
      "**Jebakan 'Discuss about' & 'Explain me'**: Yang benar adalah **`discuss the issue`** (tanpa *about*) dan **`explain it to me`** (pakai *to*).",
      "**Jebakan 'Look forward to + V1'**: Frasa `look forward to` wajib diikuti **Gerund (V-ing)** atau Noun: **`I look forward to meeting you`** (bukan *to meet*).",
    ],
    templateTitle2026: "Checklist 4 Detik Menjawab Soal Grammar TOEIC / Workplace",
    templateLanguage: "markdown",
    workTemplate2026: `1. Cek Part of Speech sekitar blank:
   - [a/an/the] + ___ + [Noun]     -> Adjective (mis. reliable, efficient)
   - [Verb] + ___                  -> Adverb (-ly, mis. significantly)
   - [Preposition: in/on/by/for] + -> Noun atau Gerund (V-ing)
2. Cek Subject-Verb Agreement (abaikan frasa setelah "of / with / along with").
3. Cek Connector:
   - Clause (S+V): Although, Because, While
   - Noun Phrase : Despite, Because of, During`,
    stepByStepGuide2026: [
      "Tentukan terlebih dahulu apakah soal menguji bentuk kata (POS), tenses, konektor, atau kesesuaian subjek-kata kerja.",
      "Coret frasa preposisi pengganggu (`of the...`, `along with...`) agar subjek utama terlihat jelas.",
      "Biasakan meninjau ulang kalimat kerja Anda sendiri terhadap 5 kesalahan umum (look forward to + V-ing, discuss tanpa about, dll).",
    ],
  },

  eng_3: {
    deepCoreMarkdown: `### 🎤 Presentasi Data Bisnis, Signposting, & Menangani Q&A Profesional
Presentasi bisnis berbahasa Inggris yang kuat bukan tentang kosakata rumit, melainkan **struktur alur (*signposting*)** yang memandu audiens memahami pesan utama dan rekomendasi aksi:

| Tahap Presentasi | Frasa Signposting Profesional | Fungsi |
|---|---|---|
| **Opening & Hook** | *"Good morning everyone. Today, I'll walk you through three key drivers behind our Q2 growth..."* | Mengunci perhatian & peta presentasi |
| **Transitioning** | *"Moving on to our second point..."* / *"This brings us directly to..."* | Menjaga alur tetap mulus antar slide |
| **Highlighting Data** | *"As you can see from the chart, retention rose sharply by 18% following the UI revamp."* | Menghubungkan visual ke insight bisnis |
| **Summarizing & CTA** | *"To wrap up, I recommend prioritizing Option B, which delivers ROI within 6 weeks."* | Mendorong keputusan konkret audiens |
| **Handling Tough Q&A** | *"That's a great question. To clarify..."* / *"I don't have the exact figure right now, but I'll verify and send it to you by 4 PM today."* | Menjaga kredibilitas & ketenangan |`,
    caseStudy2026:
      "Pada tahap *Case Study Presentation* rekrutmen MT & Product/Data Analyst 2026, panel direksi menilai kemampuan menjelaskan grafik dalam 1 kalimat **Insight-First** (*'Revenue grew 24%, driven primarily by repeat enterprise orders'*) bukan sekadar membaca angka mentah dari slide.",
    cheatSheet2026: [
      "**Aturan 1 Slide = 1 Pesan Utama**: Gunakan judul slide berupa **kesimpulan** (*'Mobile Checkout Conversion Rose 22%'*), bukan sekadar label (*'Checkout Data'*).",
      "**Teknik PREP untuk Q&A**: *Point* (jawab langsung ya/tidak/inti) → *Reason* (alasan data) → *Example* (bukti) → *Point* (tegaskan kembali).",
      "**Jeda 2 Detik Sebelum Menjawab**: Menarik napas dan mengulang inti pertanyaan (*'If I understand correctly, you're asking about...'*) memberi waktu berpikir sekaligus memastikan jawaban tepat sasaran.",
    ],
    commonTraps2026: [
      "**Membaca Slide Kata demi Kata**: Membuat kontak mata hilang dan audiens merasa slide cukup dikirim lewat email saja.",
      "**Mengarang Angka Saat Tidak Tahu di Q&A**: Jauh lebih profesional mengakui bahwa angka detail perlu diverifikasi lalu berkomitmen mengirim *follow-up* pada jam tertentu.",
    ],
    templateTitle2026: "Struktur Skrip Presentasi Data 5 Menit (Executive Ready)",
    templateLanguage: "markdown",
    workTemplate2026: `[0:00-0:45] OPENING : "Good morning. Today I'll cover 3 points: current bottleneck, root-cause data, and our proposed roadmap."
[0:45-2:00] DATA    : "Looking at Slide 2, the key takeaway is [1 Insight Utama + Angka]."
[2:00-3:30] SOLUTION: "To address this, we evaluated two options. We recommend Option A because [2 Alasan Terukur]."
[3:30-4:15] IMPACT  : "Implementing this is projected to improve [Metrik] by [X]% over [Y] weeks."
[4:15-5:00] CLOSING : "In summary, [Ulangi Rekomendasi]. Thank you—I'd be happy to take your questions."`,
    stepByStepGuide2026: [
      "Ubah seluruh judul slide presentasi Anda dari topik umum menjadi kalimat kesimpulan berbasis data.",
      "Hafalkan 5 frasa transisi (*signposting*) agar tidak terjeda dengan 'eee...' atau 'umm...' saat berpindah slide.",
      "Latih sesi Q&A dengan menyiapkan jawaban atas 3 pertanyaan paling kritis terhadap rekomendasi Anda.",
    ],
  },
};
