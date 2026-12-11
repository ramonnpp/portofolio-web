# Product Requirements Document (PRD) — Personal Engineering Portfolio

## "Anti-Slop Edition" — Ramon Putro Prakoso (`ramonnpp`)

| Atribut Dokumen | Detail | 
| :--- | :--- | 
| **Pemilik Produk** | Ramon Putro Prakoso (`@ramonnpp`) | 
| **Tujuan Produk** | Website Portofolio Rekayasa Perangkat Lunak (Mobile, Web & Full-Stack Systems) yang autentik, cepat, dan bebas pola generik AI (*Anti-Slop*). | 
| **Tech Stack** | **Next.js** (App Router + Static Export) + **Tailwind CSS** + **Framer Motion** | 
| **Hosting & Deploy** | **Firebase Hosting** (`output: 'export'`) | 
| **Warna Identitas** | Primary Blue (`#034694`) & High-Contrast Orange (`#FF8000`) di atas kanvas netral (`#FAFAFA` / `#090B10`) | 

---

## 1. Filosofi Desain "Anti-Slop" & Aturan Main

Website ini dirancang untuk menonjolkan **bukti rekayasa teknis nyata** (*engineering craft*) dan menjauhi pola klise portofolio hasil *template* AI generik:

1. **Tanpa Bar Persentase Skill:** Tidak ada metrik fiktif seperti *"Flutter 90%"* atau *"React 85%"*. Kemampuan disajikan dalam **Technical Stack Matrix** berdasarkan peran arsitektur sistem di produksi.
2. **Tanpa Kalimat Klise AI:** Menghindari frasa kosong seperti *"passionate developer who turns coffee into code"* atau *"cutting-edge solutions"*. Copywriting ditulis lugas, teknis, dan langsung menjelaskan masalah yang diselesaikan.
3. **Bukti Nyata di Atas Klaim:** Setiap proyek memuat konteks masalah, arsitektur sistem, tantangan teknis yang dipecahkan, tautan kode sumber (`GitHub`), dan demo visual (`YouTube` / Live App).
4. **Tipografi Presisi:** Memadukan font *Sans-Serif* geometris tajam (`Plus Jakarta Sans` atau `Inter`) untuk narasi dengan font *Monospace* (`JetBrains Mono`) untuk tag teknologi, metrik, dan metadata teknis.

---

## 2. Sistem Warna & Design Tokens (`#034694` & `#FF8000`)

Untuk menjaga keterbacaan tingkat tinggi (WCAG AAA) dan menghindari bentrokan visual antara biru pekat dan oranye terang, digunakan **aturan proporsi 80 / 15 / 5** di atas kanvas netral:

| Peran Warna | Nama Token | Kode HEX | Penggunaan Spesifik di UI |
| :--- | :--- | :--- | :--- |
| **Canvas Utama (Light)** | `surface-light` | `#FAFAFA` | Latar belakang utama halaman (bersih, kontras tinggi untuk teks). |
| **Card / Panel (Light)** | `card-light` | `#FFFFFF` | Kartu studi kasus proyek, panel Tech Matrix, dan dialog dengan border `#E4E4E7`. |
| **Canvas Utama (Dark)** | `surface-dark` | `#090B10` | Latar belakang alternatif mode gelap (*deep slate-black*). |
| **Primary Brand / Structural** | `brand-blue` | **`#034694`** | Identitas utama, header/section badge, tombol sekunder, link aktif, dan aksen arsitektur sistem. |
| **High-Contrast Accent / CTA** | `brand-orange` | **`#FF8000`** | Tombol aksi utama (*Primary CTA* seperti "Lihat Studi Kasus" / "Salin Email"), indikator status aktif (`● Available`), dan highlight metrik penting. |
| **Teks Utama** | `text-primary` | `#111827` | Judul utama (`H1–H3`) dan isi studi kasus. |
| **Teks Sekunder / Metadata** | `text-muted` | `#52525B` | Sub-judul, deskripsi singkat, dan label *monospace*. |

### Aturan Ketat Penggunaan Warna
* **Dilarang Gradasi `#034694` ke `#FF8000`:** Jangan mencampur biru dan oranye ke dalam satu gradasi latar belakang. Gunakan keduanya sebagai **blok warna solid** atau garis tepi (`1px border`).
* **Kontras Teks pada `#FF8000`:** Gunakan teks gelap pekat (`#111827`) di atas elemen berlatar `#FF8000` agar tetap tajam dan mudah dibaca.
* **Kontras Teks pada `#034694`:** Gunakan teks putih bersih (`#FFFFFF`) di atas elemen berlatar `#034694`.

### Variabel Tema CSS (`globals.css` / Tailwind)
```css
@theme {
  --color-brand-blue: #034694;
  --color-brand-blue-hover: #023573;
  --color-brand-orange: #FF8000;
  --color-brand-orange-hover: #E67300;
  --color-surface-light: #FAFAFA;
  --color-surface-dark: #090B10;
}
```

---

## 3. Identitas & Tautan Sosial Terintegrasi

Seluruh tautan kontak ditampilkan dengan ikon vektor tajam di *Navigation Bar*, *Hero Section*, dan *Footer*, dilengkapi fitur **One-Click Copy Email** dengan umpan balik animasi Framer Motion:

* **Email Utama:** `ramonnpp22@gmail.com` (Tombol *Copy to Clipboard* + `mailto:ramonnpp22@gmail.com`)
* **GitHub:** `https://github.com/ramonnpp/`
* **LinkedIn:** `https://www.linkedin.com/in/ramonnpp/`
* **YouTube:** `https://www.youtube.com/@ramonnpp`
* **Instagram:** `https://www.instagram.com/ramonnpp_/`

---

## 4. Arsitektur Halaman & Bagian Utama

### 4.1. Minimalist Sticky Navbar
* **Kiri:** Identitas `ramonnpp` dengan indikator status ketersediaan proyek/kolaborasi (`● Available for Work` dengan titik aksen `#FF8000`).
* **Kanan:** Navigasi lompat bagian (`Work`, `Stack`, `Media`, `Contact`) serta tombol cepat salin email `ramonnpp22@gmail.com`.

### 4.2. Hero Section (Direct Value Proposition)
* **Headline Utama:** Pernyataan ringkas dan presisi mengenai fokus pengembangan aplikasi mobile & sistem web siap produksi.
* **Sub-headline:** Penjelasan singkat kapabilitas membangun sistem end-to-end (aplikasi POS operasional real-time, integrasi database, hingga aplikasi web interaktif).
* **Tombol Aksi (CTA):**
  * **Primary CTA (`#FF8000`):** *Lihat Studi Kasus* (scroll halus ke daftar proyek).
  * **Secondary CTA (`#034694`):** *GitHub (`@ramonnpp`)* dan tombol salin email.

### 4.3. Featured Engineering Case Studies (`Work`)
Menampilkan proyek-proyek unggulan dalam kartu berstruktur editorial dengan halaman/modal detail teknis (`/work/[slug]`):
* **Proyek Unggulan 1 — FudOps (Enterprise F&B POS & Dynamic QR Self-Order System):**
  * **Konteks & Masalah:** Kebutuhan sistem operasional restoran terintegrasi antara kasir, layar dapur (KDS), dan pemesanan mandiri tamu via QR meja tanpa instalasi aplikasi.
  * **Arsitektur & Solusi:** Aplikasi POS kasir & KDS dibangun dengan **Flutter** (Tablet & Mobile), halaman order tamu menggunakan **Flutter Web** di Firebase Hosting, serta sinkronisasi real-time dan keamanan sesi berbasis **Supabase PostgreSQL & RLS**.
  * **Tantangan Teknis yang Dipecahkan:** Penguncian sesi akun staf pada satu perangkat (*Single-Device Lock*), validasi token QR sesi meja dinamis berbasis waktu, dan *deferred cart persistence* saat transaksi kasir.
* **Proyek Unggulan 2 & 3 (Proyek Web / Mobile dari GitHub `ramonnpp`):**
  * Setiap kartu menampilkan: *Ringkasan Masalah*, *Keputusan Teknis*, *Tag Tech Stack (`JetBrains Mono`)*, serta tautan langsung ke repositori **GitHub** dan video demo **YouTube**.

### 4.4. Technical Stack Matrix (`Stack`)
Disusun dalam 4 kategori kolom terstruktur tanpa skor persentase:
1. **Mobile & Cross-Platform:** Flutter, Dart, Responsive Tablet/Mobile Layout, Bluetooth Thermal Printing.
2. **Frontend & Web:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Flutter Web.
3. **Backend & Database:** Supabase (PostgreSQL, Auth, Realtime, RPC, Row Level Security), Firebase Hosting, REST API.
4. **Engineering & Workflow:** Git/GitHub, System Architecture & PRD Documentation, Automated Static Deployment.

### 4.5. Media, Konten & Open Source (`Media`)
* Kartu sorotan yang menghubungkan pengunjung ke kanal **YouTube (`@ramonnpp`)** untuk melihat demo aplikasi/pembahasan teknis serta profil **GitHub (`ramonnpp`)** untuk meninjau kode sumber secara langsung.

### 4.6. Footer & Direct Contact (`Contact`)
* Blok ajakan kontak langsung dengan latar kontras tinggi (`#034694` atau `#090B10`).
* Kartu interaktif **Salin Email (`ramonnpp22@gmail.com`)** yang berubah status menjadi *"Tersalin!"* dengan aksen `#FF8000` saat diklik.
* Deretan tautan sosial lengkap: **GitHub**, **LinkedIn**, **YouTube**, dan **Instagram**.

---

## 5. Spesifikasi Teknis Next.js, Framer Motion & Firebase Hosting

### 5.1. Struktur Direktori Proyek
```text
src/
├── app/
│   ├── layout.tsx            # Konfigurasi font (Plus Jakarta Sans & JetBrains Mono) + Metadata SEO
│   ├── page.tsx              # Halaman utama portofolio
│   └── work/[slug]/page.tsx  # Halaman detail studi kasus statis (generateStaticParams)
├── components/
│   ├── Navbar.tsx            # Navigasi atas & tombol salin email cepat
│   ├── Hero.tsx              # Bagian pembuka dengan warna identitas #034694 & #FF8000
│   ├── ProjectCard.tsx       # Kartu proyek studi kasus
│   ├── TechMatrix.tsx        # Grid keahlian teknis terstruktur
│   ├── CopyEmailButton.tsx   # Tombol salin ramonnpp22@gmail.com dengan feedback animasi
│   ├── SocialLinks.tsx       # Komponen ikon & tautan GitHub, LinkedIn, YouTube, Instagram
│   └── MotionPrimitives.tsx  # Komponen pembungkus Framer Motion (FadeIn, Stagger)
├── data/
│   └── portfolio.ts          # Sumber data terpusat proyek, tech stack, dan link sosial
└── styles/
    └── globals.css           # Token warna #034694 & #FF8000
```

### 5.2. Konfigurasi Static Export untuk Firebase Hosting (`next.config.ts`)
```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```
* **Build Output:** Perintah `npm run build` menghasilkan file statis siap tayang di folder **`out/`**.
* **Konfigurasi `firebase.json`:**
```json
{
  "hosting": {
    "public": "out",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "cleanUrls": true
  }
}
```

### 5.3. Standar Animasi Framer Motion
* Menggunakan `viewport={{ once: true, amount: 0.2 }}` agar elemen tampil mulus satu kali saat masuk layar tanpa berkedip saat scroll naik-turun.
* Kurva transisi cepat dan presisi (`duration: 0.4`, `ease: [0.22, 1, 0.36, 1]`).
* Mendukung preferensi aksesibilitas perangkat dengan `<MotionConfig reducedMotion="user">`.

---

## 6. Kriteria Penerimaan (Acceptance Criteria)
* [ ] Palet warna `#034694` dan `#FF8000` diterapkan konsisten sesuai aturan kontras tanpa gradasi bertabrakan.
* [ ] Seluruh tautan sosial (`github.com/ramonnpp/`, `linkedin.com/in/ramonnpp/`, `youtube.com/@ramonnpp`, `instagram.com/ramonnpp_/`) serta fitur salin email `ramonnpp22@gmail.com` berfungsi di desktop maupun mobile.
* [ ] Skor Google Lighthouse mencapai **95–100** untuk *Performance*, *Accessibility*, dan *SEO*.
* [ ] Berhasil di-export ke folder `out/` dan ter-deploy aktif di **Firebase Hosting** tanpa error routing.