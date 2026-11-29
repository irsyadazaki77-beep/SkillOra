import type { LessonDeepContent } from "./types.js";

export const TECH_ENGINEERING_LESSONS: Record<string, LessonDeepContent> = {
  // ======================== REACT TOKOPEDIA ========================
  t1: {
    deepCoreMarkdown: `### ⚛️ Komposisi Komponen, Kontrak TypeScript Props, & Rendering Bersih
Di aplikasi berskala besar seperti e-commerce, kekuatan React terletak pada **komposisi komponen (*composition over inheritance*)** dan aliran data satu arah (*one-way data flow*):

1. **Pure Component & Props Read-Only**: Komponen idealnya bersifat *pure*—dengan input \`props\` yang sama, ia selalu menghasilkan struktur UI yang sama tanpa memutasi \`props\` secara langsung.
2. **Komposisi dengan \`children\` & Slot Props**: Daripada membuat komponen raksasa dengan 20 flag boolean (\`hasBadge\`, \`isCompact\`, \`showFooter\`), pecah menjadi komponen kecil yang bisa dikomposisikan (\`<Card><CardHeader /><CardBody /></Card>\`).
3. **Aturan \`key\` yang Stabil pada List**: Jangan memakai indeks array (\`index\`) sebagai \`key\` pada daftar yang bisa diurutkan, difilter, atau dihapus—gunakan ID unik stabil (\`product.id\`) agar React tidak salah memetakan DOM/state input!`,
    caseStudy2026:
      "Pada arsitektur storefront Tokopedia & aplikasi React 19 tahun 2026, kartu produk (*ProductCard*) dipakai di puluhan halaman (Beranda, Pencarian, Flash Sale, Wishlist). Memisahkan `ProductCard` menjadi komponen presentasional murni dengan kontrak TypeScript Props yang ketat memungkinkan tim UI dan tim Checkout berkolaborasi paralel tanpa saling merusak tampilan.",
    cheatSheet2026: [
      "**One-Way Data Flow**: Data turun dari Parent ke Child melalui `props`; aksi/event naik dari Child ke Parent melalui *callback props* (`onAddToCart(id)`).",
      "**Hindari `key={index}` pada List Dinamis**: Memakai `index` saat item disisipkan di awal daftar menyebabkan state internal anak menempel pada item yang salah.",
      "**Gunakan `children` untuk Wrapper Reusable**: Modal, Card, dan Layout Shell sebaiknya menerima `children: React.ReactNode` agar fleksibel.",
    ],
    commonTraps2026: [
      "**Memutasi Props Secara Langsung**: Menulis `props.items.sort()` di dalam komponen merusak array milik Parent; salin dulu dengan `[...props.items].sort()`.",
      "**Conditional Rendering dengan `count && <Badge />`**: Jika `count === 0`, React akan merender angka `0` di layar! Gunakan `count > 0 && <Badge />` atau ternary.",
    ],
    templateTitle2026: "Komponen ProductCard Reusable dengan TypeScript Strict Props",
    templateLanguage: "tsx",
    workTemplate2026: `interface ProductCardProps {
  id: string;
  title: string;
  priceIdr: number;
  stock: number;
  onAddToCart: (productId: string) => void;
}

export function ProductCard({ id, title, priceIdr, stock, onAddToCart }: ProductCardProps) {
  const isAvailable = stock > 0;
  return (
    <article className="rounded-xl border border-zinc-200 p-4 flex flex-col justify-between gap-3">
      <div>
        <h3 className="font-semibold text-sm text-zinc-900 line-clamp-2">{title}</h3>
        <p className="text-emerald-600 font-bold mt-1">
          Rp {priceIdr.toLocaleString("id-ID")}
        </p>
      </div>
      <button
        type="button"
        disabled={!isAvailable}
        onClick={() => onAddToCart(id)}
        className="w-full py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold disabled:opacity-50"
      >
        {isAvailable ? "Tambah ke Keranjang" : "Stok Habis"}
      </button>
    </article>
  );
}`,
    stepByStepGuide2026: [
      "Definisikan `interface Props` secara eksplisit di atas setiap komponen tanpa menggunakan tipe `any`.",
      "Pastikan setiap `.map()` menggunakan `key` unik dari ID data, bukan index array.",
      "Pecah komponen yang melebihi ~150 baris menjadi sub-komponen presentasional yang fokus pada satu tanggung jawab.",
    ],
  },

  t2: {
    deepCoreMarkdown: `### 🎨 Sistem Layout Responsif Mobile-First & Dark Mode dengan Tailwind CSS
Tailwind CSS mengadopsi pendekatan **Mobile-First**: class tanpa prefix (\`grid-cols-1 p-4\`) berlaku untuk layar kecil, lalu diperluas secara progresif pada breakpoint lebih lebar (\`sm:640px\`, \`md:768px\`, \`lg:1024px\`, \`xl:1280px\`):

| Kebutuhan Layout | Pattern Utility Tailwind | Kapan Digunakan |
|---|---|---|
| **Grid Katalog Adaptif** | \`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4\` | Kartu kursus, produk, atau lowongan kerja |
| **Navbar Sticky Glass** | \`sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md\` | Navigasi atas agar tetap terbaca saat scroll |
| **Teks Tidak Meluber** | \`min-w-0 truncate\` pada flex child | Mencegah teks panjang merusak lebar kartu di mobile |
| **Aksesibilitas Fokus** | \`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500\` | Navigasi keyboard & WCAG AA compliance |

#### Prinsip Konsistensi Design Token
Gunakan skala warna netral yang seragam (\`zinc\` atau \`slate\`) + 1 warna aksen primer (\`emerald\`) + dukungan \`dark:\` di setiap permukaan kartu, border, dan teks agar transisi Light/Dark Mode mulus tanpa kontras mati.`,
    caseStudy2026:
      "Lebih dari 78% trafik e-commerce dan EdTech Indonesia di 2026 berasal dari layar mobile (<430px). Menggunakan pendekatan *Mobile-First* Tailwind mencegah overflow horizontal, tombol terpotong, dan skor **Core Web Vitals (CLS & INP)** yang buruk saat pengguna berpindah orientasi layar.",
    cheatSheet2026: [
      "**Aturan `min-w-0` di Dalam Flex**: Class `truncate` tidak akan memotong teks di dalam container `flex` kecuali parent-nya diberi `min-w-0`.",
      "**Jangan Merakit Nama Class Dinamis Secara Parsial**: Menulis `` `bg-${color}-500` `` akan gagal di-purge saat production build Tailwind! Selalu petakan nama class utuh lewat objek kamus (`Record<Status, string>`).",
      "**Gunakan `tabular-nums` untuk Angka**: Harga, timer, dan skor leaderboard wajib memakai `tabular-nums` agar lebar angka tidak bergeser saat berubah.",
    ],
    commonTraps2026: [
      "**Class Dinamis Terhapus saat Build**: `` `text-${size}` `` tidak terdeteksi scanner statis Tailwind sehingga style hilang di produksi.",
      "**Lupa Kontras Dark Mode**: Memberi `bg-white text-slate-900` tanpa pasangan `dark:bg-zinc-900 dark:text-zinc-100` membuat kartu menyilaukan atau teks tak terbaca di tema gelap.",
    ],
    templateTitle2026: "Pola Mapping Status Class Aman + Responsive Card Grid Tailwind",
    templateLanguage: "tsx",
    workTemplate2026: `const STATUS_BADGE: Record<"active" | "pending" | "closed", string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
  pending: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
  closed: "bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700",
};

export function ResponsiveGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {children}
    </section>
  );
}`,
    stepByStepGuide2026: [
      "Rancang tampilan pada lebar 375px (mobile) terlebih dahulu, baru tambahkan breakpoint `sm:`, `md:`, dan `lg:`.",
      "Ganti seluruh string class dinamis dengan lookup map agar aman dari purging CSS produksi.",
      "Uji seluruh halaman pada Light Mode dan Dark Mode untuk memastikan kontras teks dan border tetap tajam.",
    ],
  },

  t3: {
    deepCoreMarkdown: `### 🔄 Siklus State Immutability, Derived State, & Cleanup \`useEffect\`
Sebagian besar bug tersembunyi di aplikasi React berasal dari penyalahgunaan \`useState\` dan \`useEffect\`. Terapkan 3 prinsip arsitektur modern berikut:

1. **Derived State > Duplikasi State**
   - ❌ Menyimpan \`filteredItems\` di \`useState\` lalu menyinkronkannya lewat \`useEffect\` setiap kali \`search\` berubah (menimbulkan render ganda & bug sinkronisasi).
   - ✅ Hitung langsung saat render (atau bungkus \`useMemo\` jika komputasi berat): \`const filtered = items.filter(...)\`.
2. **Functional State Update untuk Aksi Beruntun**
   - Gunakan \`setCount(prev => prev + 1)\` ketika nilai baru bergantung pada nilai sebelumnya agar aman dari *stale closure* saat event cepat atau WebSocket.
3. **Cleanup Wajib pada \`useEffect\`**
   - Setiap \`setInterval\`, \`addEventListener\`, \`WebSocket\`, atau \`fetch\` asinkron wajib memiliki fungsi pembersih (\`return () => controller.abort()\`) guna mencegah *memory leak* dan *race condition* antar request!`,
    caseStudy2026:
      "Pada halaman pencarian katalog produk berskala besar, ketika pengguna mengetik cepat (`'re'` → `'rea'` → `'react'`), response untuk `'re'` bisa tiba lebih lambat daripada `'react'` dan menimpa hasil terbaru! Menggunakan **`AbortController` di dalam cleanup `useEffect`** (atau TanStack Query) menghentikan bug *out-of-order response* secara tuntas.",
    cheatSheet2026: [
      "**Kapan Pakai `useEffect`?**: Hanya untuk menyinkronkan komponen dengan **sistem eksternal** (API fetch, timer, WebSocket, DOM title, localStorage)—bukan untuk menghitung data turunan atau menangani klik tombol!",
      "**Selalu Sertakan `AbortController`**: Batalkan request lama di fungsi cleanup `return () => controller.abort()` setiap kali query pencarian berubah.",
      "**Update Array/Objek Secara Imutabel**: Tambah (`[...prev, item]`), Hapus (`prev.filter(...)`), Ubah (`prev.map(...)`).",
    ],
    commonTraps2026: [
      "**Infinite Re-Render Loop**: Memanggil `setState` di dalam `useEffect` tanpa dependency array yang tepat atau memasukkan objek/fungsi baru yang selalu berubah referensi di setiap render.",
      "**Stale Closure pada `setInterval`**: Membaca variabel state langsung di dalam interval dengan dependency `[]` hanya akan membaca nilai awal selamanya; gunakan `setSeconds(prev => prev - 1)`.",
    ],
    templateTitle2026: "Pola Fetch Aman dengan AbortController Cleanup di useEffect",
    templateLanguage: "tsx",
    workTemplate2026: `import { useEffect, useState } from "react";

export function useCourseSearch(query: string) {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch(\`/api/v1/courses?q=\${encodeURIComponent(query)}\`, { signal: controller.signal })
      .then((res) => res.json())
      .then((payload) => setResults(payload.data || []))
      .catch((err) => {
        if (err.name !== "AbortError") console.error("Search failed:", err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [query]);

  return { results, loading };
}`,
    stepByStepGuide2026: [
      "Audit semua `useEffect` di proyek Anda dan hapus yang hanya menyalin props/state ke state lain (ubah jadi derived variable).",
      "Tambahkan fungsi cleanup pada setiap timer, event listener, dan fetch asinkron.",
      "Gunakan bentuk updater `setState(prev => ...)` untuk counter, toggle, dan antrean pesan real-time.",
    ],
  },

  t4: {
    deepCoreMarkdown: `### 📝 Form Handling Profesional, Validasi Inline, & Custom Hooks
Form adalah jembatan interaksi utama antara pengguna dan backend (registrasi, checkout, submit proyek, CV builder). Desain form yang andal mencakup:

1. **Controlled Input + Validasi Terstruktur**
   - Simpan state input dan peta error per field (\`errors: Partial<Record<keyof FormValues, string>>\`).
   - Tampilkan pesan error yang jelas tepat di bawah field terkait (\`aria-invalid\`, \`role="alert"\`).
2. **Double-Submit Protection**
   - Selalu gunakan state \`submitting\` yang menonaktifkan tombol submit saat request sedang berjalan untuk mencegah transaksi/lamaran ganda.
3. **Ekstraksi Logika ke Custom Hook**
   - Ketika logika form, debounce, atau fetch dipakai di >1 tempat, ekstrak menjadi custom hook (\`useDebounce\`, \`useFormValidation\`) agar komponen JSX tetap bersih dan mudah diuji.`,
    caseStudy2026:
      "Pada formulir pengajuan kredit & checkout e-commerce Indonesia 2026, pengguna sering menekan tombol *Kirim* dua kali saat koneksi 4G melambat. Menggabungkan **state `isSubmitting` di frontend** dengan **validasi schema + idempotency di backend** menghilangkan duplikasi order hingga 99,9%.",
    cheatSheet2026: [
      "**Validasi di Frontend (UX) + Backend (Keamanan)**: Validasi frontend memberi umpan balik instan tanpa reload; validasi backend wajib ada karena request HTTP bisa dimodifikasi langsung.",
      "**Gunakan `e.preventDefault()` pada `onSubmit`**: Selalu ikat aksi ke `<form onSubmit={handleSubmit}>` agar tombol `Enter` di keyboard berfungsi alami.",
      "**Debounce Input Pencarian (300ms)**: Hindari memanggil API pada setiap ketikan huruf; gunakan custom hook `useDebounce`.",
    ],
    commonTraps2026: [
      "**Lupa Reset `submitting` pada Blok `catch`**: Selalu letakkan `setSubmitting(false)` di dalam blok `finally` agar tombol tidak terkunci permanen saat terjadi error jaringan.",
      "**Validasi Hanya Lewat `required` HTML**: Atribut HTML tidak cukup untuk format khusus (URL `https://`, panjang karakter setelah `.trim()`, atau rentang angka).",
    ],
    templateTitle2026: "Custom Hook useDebounce + Validasi Form Aman Double-Submit",
    templateLanguage: "tsx",
    workTemplate2026: `import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

export function validateProjectForm(url: string, notes: string) {
  const errors: Record<string, string> = {};
  if (!/^https?:\\/\\//i.test(url.trim())) {
    errors.url = "URL proyek harus diawali http:// atau https://";
  }
  if (notes.trim().length < 20) {
    errors.notes = "Jelaskan arsitektur proyek minimal 20 karakter.";
  }
  return errors;
}`,
    stepByStepGuide2026: [
      "Bungkus setiap grup input dengan tag `<form onSubmit={...}>` dan hubungkan `<label htmlFor>` demi aksesibilitas.",
      "Tambahkan state `submitting` + `finally { setSubmitting(false) }` pada setiap form yang memanggil API POST/PUT.",
      "Ekstrak logika validasi murni ke fungsi terpisah agar dapat diuji langsung dengan Vitest.",
    ],
  },

  // ======================== NODE GOTO ========================
  g1: {
    deepCoreMarkdown: `### 🚀 Arsitektur Berlapis Express.js & Kontrak RESTful API
Backend produksi yang mudah dipelihara memisahkan tanggung jawab menjadi **Route → Controller → Service → Repository**:

| Lapisan | Tanggung Jawab | Yang TIDAK Boleh Dilakukan |
|---|---|---|
| **Route** | Mendefinisikan path HTTP, middleware auth, rate limit | Menulis query SQL langsung |
| **Controller** | Parse \`req.params/body/query\`, validasi input, format HTTP status | Menyimpan logika bisnis kompleks |
| **Service** | Aturan bisnis, transaksi, integrasi pihak ketiga | Mengakses objek \`req\` / \`res\` Express |
| **Repository** | Query database (Drizzle/SQL) & pemetaan entitas | Mengembalikan format error HTTP |

#### Standar HTTP Status Code REST API
- \`200 OK\` (GET/PUT berhasil), \`201 Created\` (POST membuat resource baru), \`204 No Content\` (DELETE berhasil).
- \`400 Bad Request\` (input tidak valid), \`401 Unauthorized\` (belum login/token invalid), \`403 Forbidden\` (login tapi tidak punya izin), \`404 Not Found\`, \`409 Conflict\` (duplikat unik), \`429 Too Many Requests\`, \`500 Internal Server Error\`.`,
    caseStudy2026:
      "Pada layanan API skala jutaan request seperti GoTo/Tokopedia, konsistensi format respons (`{ success, data, error: { code, message } }`) dan pemisahan Service dari Express Controller membuat logika bisnis inti dapat diuji lewat unit test dalam milidetik tanpa perlu menyalakan server HTTP penuh.",
    cheatSheet2026: [
      "**Gunakan Kata Benda Jamak di URL**: `/api/v1/courses`, `/api/v1/jobs/:id/apply`—biarkan HTTP method (`GET, POST, PUT, DELETE`) yang menyatakan aksinya.",
      "**Global Error Handler di Urutan Terakhir**: Pasang middleware `(err, req, res, next)` di akhir Express dan **sembunyikan stack trace / SQL error mentah** ketika `NODE_ENV === 'production'`.",
      "**Selalu Batasi Ukuran Payload**: Konfigurasi `express.json({ limit: '1mb' })` untuk mencegah serangan memory exhaustion.",
    ],
    commonTraps2026: [
      "**Mengembalikan HTTP 200 untuk Error Bisnis**: Membingungkan klien, monitoring, dan CDN cache; selalu pakai `400/401/403/404/409` yang sesuai.",
      "**Lupa `return` Setelah `res.status(400).json(...)`**: Menyebabkan Express lanjut mengeksekusi baris di bawahnya dan memicu crash `ERR_HTTP_HEADERS_SENT`.",
    ],
    templateTitle2026: "Struktur Route + Controller + Global Error Handler Express",
    templateLanguage: "ts",
    workTemplate2026: `import { Router, Request, Response, NextFunction } from "express";

const router = Router();

router.post("/orders", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || !Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", message: "productId dan quantity positif wajib diisi." },
      });
    }
    const order = await OrderService.create(productId, quantity);
    return res.status(201).json({ success: true, data: order });
  } catch (err) {
    return next(err);
  }
});`,
    stepByStepGuide2026: [
      "Pisahkan logika validasi HTTP (Controller) dari logika bisnis (Service) dan query DB (Repository).",
      "Gunakan format amplop JSON konsisten (`success`, `data`, `error.code`, `error.message`) di seluruh endpoint.",
      "Pastikan setiap handler `async` meneruskan error tak terduga ke global error middleware.",
    ],
  },

  g2: {
    deepCoreMarkdown: `### 🔒 Autentikasi JWT, RBAC, & Pertahanan Middleware Produksi
**JSON Web Token (JWT)** terdiri dari 3 bagian yang dipisah titik: \`Header.Payload.Signature\`.

1. **Verifikasi Kriptografis Wajib di Server**: Payload JWT hanyalah Base64URL (siapa pun bisa membacanya!). Jangan pernah percaya isi payload sebelum **Signature** diverifikasi dengan secret/public key server (mis. \`adminAuth.verifyIdToken(token)\`).
2. **Pemisahan Authentication (401) vs Authorization (403)**:
   - \`requireAuth\`: Memastikan pengguna memiliki token sah (\`401\` jika kosong/kedaluwarsa).
   - \`requireAccountRole("mentor", "admin")\`: Memastikan peran akun dari database mengizinkan akses (\`403\` jika tidak berhak).
3. **Proteksi Mass Assignment / Role Escalation**:
   - Jangan pernah meneruskan \`req.body\` mentah langsung ke \`db.update(users).set(req.body)\`—selalu *allowlist* field yang boleh diubah pengguna agar penyerang tidak bisa menyuntikkan \`{ accountRole: "admin", gems: 999999 }\`!`,
    caseStudy2026:
      "Salah satu temuan audit keamanan paling sering di startup Indonesia 2026 adalah **IDOR (Insecure Direct Object Reference)** dan **Privilege Escalation** lewat endpoint `PUT /profile`. Penyerang yang sudah login secara sah tetap bisa memodifikasi data milik user lain jika middleware hanya mengecek `requireAuth` tanpa mengecek kepemilikan resource (`resource.userId === req.user.id`).",
    cheatSheet2026: [
      "**Jangan Simpan Data Sensitif di Payload JWT**: Payload mudah di-decode; simpan hanya `uid`, `iat`, `exp`, lalu muat role & status terbaru dari DB/cache.",
      "**Helm + CORS + Rate Limiter**: Kombinasikan `helmet()`, whitelist `cors({ origin })`, dan `express-rate-limit` pada endpoint sensitif (`/auth`, `/ai`, `/billing`).",
      "**Timing-Safe Comparison untuk Webhook Secret**: Gunakan `crypto.timingSafeEqual` saat membandingkan HMAC signature agar kebal terhadap *timing attack*.",
    ],
    commonTraps2026: [
      "**Menggunakan `jwt.decode()` Alih-Alih `jwt.verify()`**: `decode()` TIDAK memverifikasi tanda tangan kriptografis sehingga token palsu apa pun akan lolos!",
      "**Mengecek Role Hanya di Frontend**: Menyembunyikan menu Admin di React tidak mengamankan endpoint; server wajib memvalidasi role pada setiap request.",
    ],
    templateTitle2026: "Middleware RBAC & Allowlist Sanitizer Anti-Privilege Escalation",
    templateLanguage: "ts",
    workTemplate2026: `export function requireRole(...allowed: Array<"student" | "mentor" | "recruiter" | "admin">) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.userId || !req.accountRole) {
      return res.status(401).json({ success: false, error: { code: "UNAUTHORIZED", message: "Login diperlukan." } });
    }
    if (!allowed.includes(req.accountRole)) {
      return res.status(403).json({ success: false, error: { code: "FORBIDDEN", message: "Akses ditolak." } });
    }
    return next();
  };
}`,
    stepByStepGuide2026: [
      "Audit seluruh route mutasi (`POST/PUT/DELETE`) untuk memastikan middleware autentikasi & peran terpasang.",
      "Gunakan daftar field eksplisit (allowlist) saat memperbarui profil atau entitas dari `req.body`.",
      "Tulis minimal 2 test Supertest untuk setiap endpoint sensitif: akses tanpa token (`401`) dan akses peran salah (`403`).",
    ],
  },

  node_2: {
    deepCoreMarkdown: `### 🏦 Transaksi ACID, Row-Level Locking (\`FOR UPDATE\`), & Idempotency Key
Pada sistem fintech, dompet digital, maupun toko poin, dua request paralel yang tiba pada milidetik yang sama dapat menyebabkan **Race Condition (Double-Spend)** jika saldo dibaca lalu diperbarui secara terpisah:

#### Masalah Read-Modify-Write Tanpa Lock
1. Request A baca saldo = \`100\`, Request B baca saldo = \`100\`.
2. Keduanya lolos cek \`saldo >= 80\`.
3. Keduanya menulis \`100 - 80 = 20\` → pengguna membelanjakan \`160\` padahal saldo hanya \`100\`!

#### Solusi Produksi (PostgreSQL + Drizzle)
1. **Bungkus dalam \`db.transaction(async (tx) => { ... })\`**: Menjamin **Atomicity**—jika penulisan \`wallet_ledger\` gagal, pengurangan saldo otomatis di-*rollback*.
2. **Kunci Baris dengan \`.for("update")\`**: Memaksa Request B menunggu sampai transaksi Request A selesai *commit*, baru membaca saldo terbaru (\`20\`) dan menolak dengan error saldo tidak cukup.
3. **Idempotency Key / Unique Reference**: Simpan \`order_code\` atau \`reference_id\` unik agar retry webhook pembayaran tidak pernah mengkreditkan saldo dua kali!`,
    caseStudy2026:
      "Pada sistem pembayaran QRIS & e-wallet Indonesia (GoPay/OVO/DANA) di 2026, jaringan seluler yang tidak stabil menyebabkan payment gateway mengirim ulang webhook konfirmasi (*at-least-once delivery*). Tanpa pengecekan status order di dalam **`SELECT ... FOR UPDATE`** dan constraint unik pada `order_code`, satu pembayaran bisa menggandakan saldo pelanggan.",
    cheatSheet2026: [
      "**Prinsip Append-Only Ledger**: Jangan hanya mengubah kolom `balance`; catat setiap mutasi (+ / -) di tabel `wallet_ledger` lengkap dengan `balance_after` dan `reference_id` untuk jejak audit.",
      "**Baca Profil Terbaru SETELAH Transaction Commit**: Jangan memanggil query read memakai koneksi `db` (di luar `tx`) dari dalam blok `db.transaction`, karena data yang belum commit belum terlihat di koneksi lain!",
      "**Urutan Lock Konsisten**: Jika mengunci 2 baris (mis. pengirim & penerima transfer), selalu kunci berurutan berdasarkan `id ASC` untuk mencegah *deadlock*.",
    ],
    commonTraps2026: [
      "**Memanggil API Eksternal di Dalam DB Transaction**: Menunggu HTTP external API selama 5 detik sambil menahan row lock `FOR UPDATE` akan memacetkan seluruh connection pool database.",
      "**Cek Saldo di Luar Transaksi**: Mengecek `if (user.gems < cost)` sebelum masuk `db.transaction` tetap rentan terhadap serangan klik paralel.",
    ],
    templateTitle2026: "Transaksi Pengurangan Saldo Aman Race-Condition (Drizzle + PostgreSQL)",
    templateLanguage: "ts",
    workTemplate2026: `await db.transaction(async (tx) => {
  const [userRow] = await tx
    .select()
    .from(users)
    .where(eq(users.uid, uid))
    .for("update");

  if (!userRow || userRow.gems < itemPrice) {
    throw new Error("Saldo Gems tidak mencukupi.");
  }

  const nextGems = userRow.gems - itemPrice;
  await tx.update(users).set({ gems: nextGems, updatedAt: new Date() }).where(eq(users.id, userRow.id));
  await tx.insert(walletLedger).values({
    userId: userRow.id,
    currency: "gems",
    delta: -itemPrice,
    balanceAfter: nextGems,
    reason: "Pembelian Item",
    referenceId: idempotencyKey,
  });
});`,
    stepByStepGuide2026: [
      "Identifikasi seluruh endpoint yang mengubah saldo, kuota, atau status sekali-pakai, lalu bungkus dengan `db.transaction`.",
      "Tambahkan `.for('update')` pada query pembacaan baris yang akan dimutasi.",
      "Pindahkan semua panggilan pembacaan ulang profil (`getFullProfile`) ke luar blok transaksi setelah commit sukses.",
    ],
  },

  node_3: {
    deepCoreMarkdown: `### 📡 Observability, Structured Logging, Health Check, & Keamanan Produksi
Menjalankan backend Node.js di produksi membutuhkan visibilitas penuh agar insiden terdeteksi dalam hitungan detik, bukan berjam-jam kemudian dari keluhan pengguna:

#### 3 Pilar Observability
1. **Logs (Structured JSON)**: Gunakan format JSON dengan \`timestamp\`, \`level\`, \`requestId\`, \`route\`, \`statusCode\`, dan \`durationMs\`—hindari \`console.log\` teks bebas tanpa konteks, dan **jangan pernah log token, password, atau PII**.
2. **Metrics (RED Method)**: Pantau **R**ate (req/detik), **E**rrors (rasio 5xx), dan **D**uration (latensi p50, p95, p99).
3. **Traces (Correlation ID)**: Teruskan header \`X-Request-Id\` dari API gateway hingga query database agar alur satu request lambat mudah dilacak.

#### Graceful Shutdown & Health Probes
- Sediakan endpoint \`GET /api/health\` yang mengecek koneksi PostgreSQL (\`SELECT 1\`) untuk *readiness probe* Cloud Run / Kubernetes.
- Tangani sinyal \`SIGTERM\` / \`SIGINT\` untuk menghentikan penerimaan koneksi baru, menuntaskan request berjalan, lalu menutup \`pg.Pool\` secara bersih.`,
    caseStudy2026:
      "Saat trafik promo Harbolnas atau pendaftaran massal CPNS/BUMN melonjak 10x di Cloud Run/GKE 2026, container yang tidak memiliki *graceful shutdown* dan *DB pool timeout* akan memutus transaksi pembayaran di tengah jalan ketika auto-scaler melakukan scale-in.",
    cheatSheet2026: [
      "**P95 & P99 Lebih Jujur dari Rata-Rata**: Latensi rata-rata 80ms bisa menyembunyikan 5% pengguna yang menunggu 4 detik (`p95 = 4000ms`).",
      "**Masking Data Sensitif di Log**: Selalu redaksi header `Authorization`, `Cookie`, kata sandi, dan nomor identitas sebelum menulis log.",
      "**Aktifkan Kompresi & Cache Header**: Gunakan middleware `compression()` untuk mengecilkan payload JSON/HTML hingga 70%.",
    ],
    commonTraps2026: [
      "**Health Check Tanpa Verifikasi DB**: Mengembalikan `200 OK` statis padahal PostgreSQL sedang putus membuat load balancer terus mengirim trafik ke instance yang rusak.",
      "**Lupa Timeout pada Koneksi DB/HTTP**: Tanpa `connectionTimeoutMillis` dan `AbortSignal.timeout()`, satu layanan lambat bisa menggantung seluruh worker Node.js.",
    ],
    templateTitle2026: "Middleware Correlation Request-ID & Structured Access Logger",
    templateLanguage: "ts",
    workTemplate2026: `import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";

export function requestObservability(req: Request, res: Response, next: NextFunction) {
  const reqId = (req.headers["x-request-id"] as string) || crypto.randomUUID();
  const start = Date.now();
  res.setHeader("X-Request-Id", reqId);

  res.on("finish", () => {
    const entry = {
      ts: new Date().toISOString(),
      reqId,
      method: req.method,
      path: req.path,
      status: res.statusCode,
      durationMs: Date.now() - start,
    };
    if (res.statusCode >= 500) console.error(JSON.stringify(entry));
    else if (entry.durationMs > 1000) console.warn(JSON.stringify(entry));
  });
  next();
}`,
    stepByStepGuide2026: [
      "Pastikan endpoint `/api/health` melakukan ping ringan ke database dan mengembalikan status `503` jika koneksi gagal.",
      "Tambahkan logging terstruktur untuk error 5xx dan request lambat (>1000ms) tanpa mencetak token/password.",
      "Verifikasi handler `SIGTERM` menutup server HTTP dan `pool.end()` sebelum proses keluar.",
    ],
  },

  // ======================== DATA TRAVELOKA ========================
  d1: {
    deepCoreMarkdown: `### 🐼 Alur Kerja Eksplorasi Data (EDA): SQL + Python Pandas
Seorang Data Analyst profesional menggabungkan **SQL** (untuk agregasi berat di database/BigQuery) dan **Pandas** (untuk pembersihan lanjutan, visualisasi, & analisis statistik):

#### Urutan Eksekusi Query SQL yang Wajib Dipahami
\`FROM / JOIN\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → \`SELECT\` → \`ORDER BY\` → \`LIMIT\`.
*Inilah alasan mengapa \`WHERE\` tidak bisa memfilter hasil \`COUNT(*)\` atau \`SUM()\`, melainkan harus memakai \`HAVING\`!*

#### Checklist EDA 5 Menit dengan Pandas
1. **Inspeksi Struktur**: \`df.info()\`, \`df.shape\`, \`df.head()\`.
2. **Audit Nilai Kosong & Duplikat**: \`df.isna().sum()\`, \`df.duplicated(subset=['order_id']).sum()\`.
3. **Deteksi Outlier & Distribusi**: \`df.describe(percentiles=[0.25, 0.5, 0.75, 0.95])\`.
4. **Normalisasi Tipe Data**: Konversi tanggal dengan \`pd.to_datetime()\` dan bersihkan whitespace/huruf besar kategori.`,
    caseStudy2026:
      "Di tim analitik Traveloka & e-commerce Indonesia 2026, data transaksi mentah sering memiliki **duplikasi webhook, nilai `NULL` pada kode promo, dan transaksi dibatalkan (`status = 'cancelled'`)**. Analis yang langsung menghitung `SUM(amount)` tanpa memfilter `status = 'paid'` dan deduplikasi `order_id` dapat menggelembungkan laporan GMV hingga 15%.",
    cheatSheet2026: [
      "**`WHERE` vs `HAVING`**: Filter baris mentah SEBELUM agregasi di `WHERE` (lebih cepat & hemat biaya query); filter hasil agregasi (`SUM`, `COUNT`) di `HAVING`.",
      "**`COUNT(*)` vs `COUNT(col)`**: `COUNT(*)` menghitung semua baris termasuk `NULL`; `COUNT(col)` hanya menghitung baris yang tidak `NULL`.",
      "**Hindari Loop `for` di Pandas**: Gunakan operasi vektorisasi (`df['margin'] = df['rev'] - df['cost']`) yang 50–100x lebih cepat daripada `iterrows()`.",
    ],
    commonTraps2026: [
      "**Fan-Out Join (Penggandaan Angka)**: Melakukan `LEFT JOIN` dari tabel `orders` (1 baris) ke `order_items` (3 baris) lalu menjumlahkan `orders.shipping_fee` membuat ongkir terhitung 3 kali lipat!",
      "**Menggunakan Mean Saat Data Skewed**: Pada data pendapatan/nilai transaksi yang punya outlier ekstrem, **Median (`p50`)** jauh lebih representatif daripada Mean.",
    ],
    templateTitle2026: "Template Query SQL Agregasi Bersih + EDA Pandas",
    templateLanguage: "sql",
    workTemplate2026: `-- Audit GMV & AOV per Kota (Hanya Transaksi Lunas & Anti-Duplikat)
SELECT
  city,
  COUNT(DISTINCT order_id) AS total_orders,
  SUM(net_amount_idr) AS total_gmv_idr,
  ROUND(AVG(net_amount_idr), 0) AS avg_order_value
FROM transactions
WHERE status = 'paid'
  AND created_at >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY city
HAVING COUNT(DISTINCT order_id) >= 50
ORDER BY total_gmv_idr DESC
LIMIT 10;`,
    stepByStepGuide2026: [
      "Selalu cek duplikat primary key (`COUNT(*) vs COUNT(DISTINCT id)`) sebelum melakukan `JOIN`.",
      "Filter status transaksi valid (`paid/completed`) dan rentang tanggal di klausa `WHERE` terlebih dahulu.",
      "Bandingkan nilai `mean` dan `median` untuk mendeteksi apakah distribusi data condong oleh outlier.",
    ],
  },

  data_2: {
    deepCoreMarkdown: `### 🪟 SQL Window Functions, Cohort Retention, & Optimasi Query
**Window Functions** memungkinkan kita menghitung peringkat, akumulasi berjalan (*running total*), dan perbandingan antar periode **tanpa menciutkan jumlah baris** seperti \`GROUP BY\`:

| Fungsi Window | Perilaku | Contoh Kasus Bisnis |
|---|---|---|
| \`ROW_NUMBER()\` | Urutan unik \`1, 2, 3, 4\` (meski nilai sama) | Mengambil **transaksi pertama** tiap user (deduplikasi) |
| \`RANK()\` | Nilai sama dapat peringkat sama, lompat (\`1, 1, 3\`) | Papan klasemen kompetisi |
| \`DENSE_RANK()\` | Nilai sama dapat peringkat sama, tidak lompat (\`1, 1, 2\`) | Top-3 produk terlaris per kategori |
| \`LAG() / LEAD()\` | Mengambil nilai baris sebelumnya / sesudahnya | Menghitung pertumbuhan MoM (*Month-over-Month*) |
| \`SUM() OVER (...)\` | Akumulasi berjalan (*running total*) | Kurva pertumbuhan pendapatan kumulatif |

#### Optimasi Query Skala Besar
1. Hindari membungkus kolom terindeks dengan fungsi di \`WHERE\` (❌ \`WHERE YEAR(created_at) = 2026\` mematikan index; ✅ \`WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'\`).
2. Gunakan **CTE (\`WITH ...\`)** agar query analitik multi-tahap (seperti *Cohort Retention*) terbaca jelas dan mudah di-debug.`,
    caseStudy2026:
      "Tim Growth di Traveloka dan aplikasi subscription Indonesia menggunakan **Cohort Retention Matrix** berbasis SQL CTE + `DATE_TRUNC` untuk membedakan apakah pertumbuhan pengguna aktif berasal dari akuisisi iklan baru semata atau dari retensi sehat di Bulan ke-1 dan ke-3 (*Month-1 & Month-3 Retention*).",
    cheatSheet2026: [
      "**Sintaks Emas Window**: `FUNC() OVER (PARTITION BY kelompok ORDER BY urutan)`.",
      "**Filter Hasil Window Pakai CTE**: Anda tidak bisa menulis `WHERE ROW_NUMBER() OVER (...) = 1` langsung di PostgreSQL; bungkus dalam CTE lalu filter di query luar.",
      "**SARGable Filter**: Selalu jaga kolom tanggal tetap murni di sisi kiri operator (`created_at >= ...`) agar index B-Tree / partisi BigQuery bekerja optimal.",
    ],
    commonTraps2026: [
      "**Lupa `PARTITION BY`**: Tanpa `PARTITION BY category`, fungsi `DENSE_RANK()` akan merangking seluruh tabel menjadi satu, bukan per kategori.",
      "**`SELECT *` di BigQuery/Data Warehouse**: Memindai seluruh kolom yang tidak dipakai meningkatkan biaya scan data berlipat ganda.",
    ],
    templateTitle2026: "Query SQL MoM Growth (LAG) & Top-3 Produk per Kategori (DENSE_RANK)",
    templateLanguage: "sql",
    workTemplate2026: `WITH monthly_rev AS (
  SELECT
    DATE_TRUNC('month', created_at) AS rev_month,
    SUM(net_amount_idr) AS revenue
  FROM transactions
  WHERE status = 'paid'
  GROUP BY 1
)
SELECT
  rev_month,
  revenue,
  LAG(revenue) OVER (ORDER BY rev_month) AS prev_month_rev,
  ROUND(
    (revenue - LAG(revenue) OVER (ORDER BY rev_month)) * 100.0
    / NULLIF(LAG(revenue) OVER (ORDER BY rev_month), 0),
    2
  ) AS mom_growth_pct
FROM monthly_rev
ORDER BY rev_month;`,
    stepByStepGuide2026: [
      "Gunakan `NULLIF(denominator, 0)` pada setiap pembagian rasio di SQL untuk mencegah error division-by-zero.",
      "Pecah query Cohort atau Ranking menjadi 2–3 blok CTE bernama deskriptif.",
      "Jalankan `EXPLAIN ANALYZE` pada query lambat untuk melihat apakah terjadi Sequential Scan penuh.",
    ],
  },

  data_3: {
    deepCoreMarkdown: `### 🧪 A/B Testing, Signifikansi Statistik, & Executive Data Storytelling
Keputusan produk modern diuji melalui **eksperimen terkontrol (A/B Testing)** agar tim tidak tertipu kebetulan musiman:

#### 4 Parameter Wajib Sebelum Meluncurkan A/B Test
1. **Primary Metric & Guardrail Metric**: Misal Primary = *Checkout Conversion Rate*, Guardrail = *Page Load Time (p95)* & *Refund Rate* (memastikan kenaikan konversi tidak merusak kualitas!).
2. **Minimum Detectable Effect (MDE) & Sample Size**: Tentukan ukuran sampel minimum sebelum tes dimulai berdasarkan *significance level* ($\\alpha = 0,05$) dan *statistical power* ($1 - \\beta = 0,80$).
3. **Sample Ratio Mismatch (SRM) Check**: Jika pembagian trafik seharusnya 50/50 tetapi hasilnya 54/46, eksperimen **tidak valid** (ada bug assignment/bot).
4. **Interpretasi $p$-value & Confidence Interval**: $p < 0,05$ berarti peluang melihat selisih sebesar ini murni karena kebetulan adalah di bawah 5%—tetap cek apakah **dampak bisnisnya (rupiah/margin)** sepadan dengan biaya pengembangan!

#### Kerangka Executive Storytelling (SCQA)
- **Situation**: Kondisi metrik saat ini.
- **Complication**: Masalah atau peluang yang ditemukan di data.
- **Question**: Keputusan apa yang perlu diambil manajemen?
- **Answer**: Rekomendasi konkret + proyeksi dampak + langkah berikutnya.`,
    caseStudy2026:
      "Sebuah tim growth di aplikasi travel Indonesia menguji warna tombol checkout baru dan melihat kenaikan +8% pada hari ke-2 ($p = 0,04$), lalu langsung menghentikan tes (*Peeking Problem*). Setelah dirilis penuh, konversi justru turun karena hari ke-2 bertepatan dengan promo gajian akhir bulan. Menjalankan tes penuh selama **minimal 1–2 siklus mingguan (7–14 hari)** mencegah keputusan keliru.",
    cheatSheet2026: [
      "**Statistically Significant ≠ Business Significant**: Kenaikan konversi `+0,05%` bisa signifikan secara statistik pada 5 juta user, tapi belum tentu menutup biaya maintenance fitur.",
      "**Hindari Peeking Problem**: Jangan menghentikan A/B test lebih awal hanya karena $p$-value sempat menyentuh `< 0,05` di hari ke-2; tunggu hingga sample size target dan siklus akhir pekan terpenuhi.",
      "**Lead with the Recommendation**: Eksekutif membaca dari atas ke bawah—tampilkan keputusan & dampak di slide pertama, bukan setelah 10 slide metodologi.",
    ],
    commonTraps2026: [
      "**Novelty Effect**: Pengguna lama mengklik fitur baru hanya karena penasaran di 3 hari pertama, lalu kembali normal di minggu kedua.",
      "**Mengabaikan Guardrail Metric**: Diskon agresif menaikkan konversi +20%, tetapi menjatuhkan margin kontribusi menjadi negatif.",
    ],
    templateTitle2026: "Template Laporan Hasil A/B Test & Rekomendasi Eksekutif",
    templateLanguage: "markdown",
    workTemplate2026: `## Ringkasan Eksperimen: [Nama Eksperimen, mis. One-Tap QRIS Checkout]
- **Keputusan Rekomendasi**: [SHIP / ITERATE / ROLLBACK]
- **Durasi & Sampel**      : 14 Hari | Control (n=42.100) vs Variant (n=42.050) | SRM Check: PASS
- **Primary Metric**       : Checkout Conversion 11,2% -> 12,4% (+10,7% relatif, p = 0,004)
- **Guardrail Metrics**    : p95 Latency (stabil 280ms), Payment Failure Rate (turun -0,3%)
- **Estimasi Dampak Bisnis**: +Rp 420 Juta GMV bulanan
- **Langkah Berikutnya**   : Rollout 100% bertahap (25% -> 50% -> 100%) minggu depan.`,
    stepByStepGuide2026: [
      "Tentukan hipotesis, Primary Metric, Guardrail Metric, dan ukuran sampel minimum sebelum eksperimen berjalan.",
      "Lakukan pengecekan SRM (rasio 50/50) di hari pertama untuk memastikan pembagian trafik tidak bias.",
      "Sajikan hasil akhir dengan struktur rekomendasi dulu (Answer-First), baru detail data pendukung.",
    ],
  },

  // ======================== CLOUD DEVOPS & SECURITY ========================
  dev_1: {
    deepCoreMarkdown: `### 🐳 Multi-Stage Docker Build, Layer Caching, & Prinsip Least Privilege
Image Docker yang buruk (berukuran >1 GB, berjalan sebagai \`root\`, dan memuat \`devDependencies\` serta kredensial \`.env\`) adalah sumber utama lambatnya deployment dan celah keamanan container:

#### 4 Standar Emas Dockerfile Produksi
1. **Multi-Stage Build**: Stage 1 (\`builder\`) mengompilasi TypeScript/Vite dengan seluruh toolchain; Stage 2 (\`runner\`) berbasis \`node:22-alpine\` hanya menyalin artefak \`dist/\` dan \`node_modules\` produksi—memangkas ukuran image hingga **70–85%**.
2. **Optimasi Layer Caching**: Salin \`package.json\` & \`package-lock.json\` lalu jalankan \`npm ci\` **SEBELUM** menyalin kode sumber (\`COPY . .\`). Dengan begitu, perubahan 1 baris kode tidak memicu install ulang ratusan paket!
3. **Prinsip Least Privilege (Non-Root User)**: Jalankan proses dengan user non-root (\`USER node\`) sehingga jika aplikasi ditembus, penyerang tidak langsung menguasai hak akses root container.
4. **Gunakan \`.dockerignore\`**: Kecualikan \`node_modules\`, \`.git\`, \`.env\`, dan \`dist\` dari build context agar tidak bocor ke dalam layer image.`,
    caseStudy2026:
      "Pada pipeline CI/CD Cloud Run & GKE di perusahaan teknologi Indonesia 2026, memperkecil image Docker dari `1,2 GB` menjadi `145 MB` lewat *Multi-Stage Build* memangkas waktu **cold-start auto-scaling** dari 11 detik menjadi di bawah 2 detik saat lonjakan trafik tiba-tiba.",
    cheatSheet2026: [
      "**Gunakan `npm ci --omit=dev`**: Lebih cepat, deterministik (patuh `package-lock.json`), dan tidak menyertakan paket test/dev di image produksi.",
      "**Pin Versi Base Image**: Gunakan tag spesifik seperti `node:22-alpine` bukan `node:latest` agar build tidak tiba-tiba rusak saat rilis mayor baru keluar.",
      "**Jangan Pernah `COPY .env` ke Image**: Suntikkan rahasia/secrets hanya saat runtime melalui Secret Manager / environment variable orchestrator.",
    ],
    commonTraps2026: [
      "**Menjalankan Container Sebagai `root`**: Default Docker adalah user `root`; tanpa deklarasi `USER node`, kerentanan RCE di aplikasi langsung memberi akses penuh di dalam container.",
      "**Urutan `COPY . .` Sebelum `npm ci`**: Menghancurkan Docker build cache di setiap commit sehingga waktu CI membengkak 5x lipat.",
    ],
    templateTitle2026: "Dockerfile Multi-Stage Produksi Node.js + TypeScript (Hardened)",
    templateLanguage: "dockerfile",
    workTemplate2026: `# Stage 1: Build artifacts
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# Stage 2: Minimal hardened runtime
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.cjs"]`,
    stepByStepGuide2026: [
      "Buat file `.dockerignore` yang memuat `.env*`, `.git`, `node_modules`, dan `*.log`.",
      "Pisahkan stage `builder` dan `runner` dengan base image minimal (`alpine`) dan jalankan sebagai `USER node`.",
      "Uji ukuran image hasil build dengan `docker images` dan scan kerentanan CVE dengan `trivy image`.",
    ],
  },

  dev_2: {
    deepCoreMarkdown: `### 🛡️ Pertahanan OWASP Top 10 di Aplikasi Web Modern
Empat kerentanan OWASP berikut adalah penyebab >75% kebocoran data pada aplikasi web modern beserta mitigasi konkretnya:

| Kerentanan OWASP | Mekanisme Serangan | Mitigasi Wajib di Kode |
|---|---|---|
| **A01: Broken Access Control (IDOR)** | Mengubah URL \`/orders/105\` menjadi \`/orders/106\` milik user lain | Selalu cek kepemilikan di query DB: \`WHERE id = $1 AND user_id = $2\` |
| **A03: Injection (SQLi)** | Menyuntikkan \`' OR 1=1 --\` ke input login/pencarian | Wajib pakai **Parameterized Query / ORM** (Drizzle/Prisma), dilarang string concatenation SQL |
| **XSS (Cross-Site Scripting)** | Menyisipkan \`<script>\` atau link \`javascript:alert(1)\` di profil/komentar | Escape HTML, validasi protokol URL (\`http:/https:\` saja), dan aktifkan **CSP Header** |
| **Brute Force & DoS API** | Mengirim ribuan request login/AI per menit | Terapkan **Rate Limiting** per IP/user + timeout + batasan ukuran body |`,
    caseStudy2026:
      "Pada audit keamanan aplikasi fintech dan SaaS Indonesia 2026, celah paling mahal bukan berasal dari algoritma enkripsi, melainkan **IDOR sederhana pada endpoint unduh invoice/dokumen** serta **tautan `javascript:` pada field portofolio/website** yang tidak divalidasi protokolnya di server.",
    cheatSheet2026: [
      "**Defense in Depth**: Gabungkan validasi input (allowlist), parameterized query, pengecekan kepemilikan resource, HTTP security headers (`Helmet`), dan rate limiter.",
      "**Validasi URL Eksternal**: Selalu parse dengan `new URL(raw)` dan izinkan HANYA protokol `http:` atau `https:`—tolak `javascript:`, `data:`, dan `vbscript:`.",
      "**Prinsip Fail-Closed**: Jika verifikasi token atau konfigurasi secret gagal, selalu tolak akses (`401/403`), jangan pernah jatuh ke mode izinkan semua.",
    ],
    commonTraps2026: [
      "**Mengandalkan Validasi Client-Side**: Penyerang menggunakan `curl` atau Postman untuk memanggil API langsung melewati validasi React.",
      "**Menggunakan `dangerouslySetInnerHTML` Tanpa Sanitasi**: Satu konten user yang masuk ke `dangerouslySetInnerHTML` dapat mencuri sesi seluruh pengguna lain.",
    ],
    templateTitle2026: "Helper Validasi URL Aman + Query Anti-IDOR (TypeScript)",
    templateLanguage: "ts",
    workTemplate2026: `export function assertSafeHttpUrl(raw: string): string {
  const parsed = new URL(raw.trim());
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("URL hanya boleh menggunakan protokol http:// atau https://");
  }
  return parsed.toString();
}

// Anti-IDOR: Selalu ikat query dengan userId terautentikasi dari token server
const [invoice] = await db
  .select()
  .from(orders)
  .where(and(eq(orders.orderCode, req.params.code), eq(orders.userId, req.dbUserId)));
if (!invoice) return res.status(404).json({ error: "Invoice tidak ditemukan." });`,
    stepByStepGuide2026: [
      "Audit setiap endpoint `GET/PUT/DELETE /:id` untuk memastikan kepemilikan `userId` atau role diverifikasi di server.",
      "Pastikan tidak ada query SQL raw yang menggabungkan variabel user memakai template literal tanpa parameter binding.",
      "Aktifkan `helmet()`, CORS allowlist ketat, dan rate limiting pada seluruh endpoint sensitif.",
    ],
  },

  dev_3: {
    deepCoreMarkdown: `### 🚨 SRE Fundamentals: SLI, SLO, Error Budget, & Blameless Post-Mortem
Keandalan (*reliability*) bukan mengejar 100% uptime yang mustahil dan sangat mahal, melainkan mengelola risiko secara terukur lewat **SLI, SLO, dan Error Budget**:

- **SLI (Service Level Indicator)**: Metrik nyata pengalaman pengguna, mis. *% request HTTP non-5xx* atau *% request selesai < 300ms*.
- **SLO (Service Level Objective)**: Target keandalan internal yang disepakati, mis. **99,9% availability per 30 hari**.
- **Error Budget**: Jatah kegagalan yang masih ditoleransi $= 100\\% - \\text{SLO}$.
  - SLO **99,9%** dalam 30 hari (43.200 menit) = Error Budget **43,2 menit** downtime!
  - SLO **99,95%** = Error Budget **21,6 menit**.
  - Jika Error Budget habis, tim **membekukan rilis fitur baru** sementara dan fokus pada stabilitas/perbaikan utang teknis.

#### Budaya Blameless Post-Mortem
Saat insiden terjadi, fokus post-mortem adalah **memperbaiki sistem, guardrails, dan otomasi**, bukan menyalahkan individu (*"Mengapa sistem mengizinkan deploy tanpa migrasi kolom?"*, bukan *"Siapa yang lupa menjalankan migrasi?"*).`,
    caseStudy2026:
      "Tim Platform Engineering di e-commerce & bank digital Indonesia 2026 menggunakan **Multi-Window Burn-Rate Alerting**: alert hanya membangunkan engineer on-call di tengah malam jika kecepatan konsumsi *Error Budget* mengancam habis dalam 1–6 jam, sehingga mengakhiri *alert fatigue* akibat notifikasi CPU spike sesaat yang tidak berdampak ke pengguna.",
    cheatSheet2026: [
      "**Alert pada Gejala (User Impact), Bukan Sekadar Penyebab**: CPU 85% tapi latensi normal cukup jadi tiket besok pagi; Error 5xx > 2% selama 5 menit wajib membangunkan on-call sekarang.",
      "**MTTR > MTBF**: Fokus mempercepat *Mean Time To Recovery* (rollback 1-klik, feature flags) sering jauh lebih berdampak daripada mencoba mencegah 100% bug.",
      "**Tindak Lanjut Post-Mortem Wajib Punya PIC & Tenggat**: Post-mortem tanpa action item terukur hanya menjadi dokumen arsip yang membuat insiden sama terulang.",
    ],
    commonTraps2026: [
      "**Alert Fatigue**: Memasang 50 alert terlalu sensitif membuat tim kebal dan justru melewatkan insiden kritis yang sebenarnya.",
      "**Post-Mortem Menyalahkan Manusia**: Menyimpulkan akar masalah sebagai *'Human error'* menghentikan investigasi sebelum menemukan celah otomasi/validasi yang hilang.",
    ],
    templateTitle2026: "Template Blameless Post-Mortem Insiden Produksi (Standar SRE)",
    templateLanguage: "markdown",
    workTemplate2026: `# Post-Mortem Insiden: [INC-2026-014 — Lonjakan 500 pada Checkout API]
- **Tanggal & Durasi**: 18 Nov 2026, 14:05 – 14:27 WIB (22 menit)
- **Dampak Pengguna** : 6,4% request checkout gagal; Error Budget bulanan terpakai 51%.

## 1. Kronologi Singkat (WIB)
- 14:05: Rilis v2.14 di-deploy; burn-rate alert 5xx menyala di Slack on-call.
- 14:11: On-call mengidentifikasi kolom baru belum memiliki nilai default di DB produksi.
- 14:18: Eksekusi rollback ke v2.13 + perbaikan migrasi idempoten.
- 14:27: Error rate kembali ke 0,02% (insiden dinyatakan selesai).

## 2. Akar Masalah Sistemik (5-Whys)
- Pipeline CI tidak menjalankan uji integrasi skema terhadap snapshot DB staging sebelum promosi.

## 3. Rencana Pencegahan (Action Items)
- [ ] Tambah gate CI validasi migrasi schema otomatis (PIC: Tim DevOps, Tenggat: +5 hari)
- [ ] Aktifkan canary rollout 10% sebelum 100% trafik (PIC: Tim Platform, Tenggat: +10 hari)`,
    stepByStepGuide2026: [
      "Tentukan 2 SLI utama (Availability & p95 Latency) beserta SLO 30-hari untuk layanan kritis Anda.",
      "Pastikan prosedur rollback produksi bisa dijalankan dalam waktu kurang dari 3 menit.",
      "Biasakan menulis ringkasan Blameless Post-Mortem setiap kali terjadi gangguan layanan >5 menit.",
    ],
  },
};
