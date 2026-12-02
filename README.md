# Portofolio Cherrylll Fayola Grizzel Setiawan

Website portofolio pribadi bergaya **Modern Editorial** dengan palet **biru &
putih** yang didominasi biru. Dibangun dengan **React + Vite** dan CSS murni
(tanpa library UI tambahan).

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Perintah lain:

```bash
npm run build    # build untuk produksi (folder dist/)
npm run preview  # pratinjau hasil build
npm run lint     # cek kualitas kode
```

## Mengubah konten

Semua teks dan data ada di **satu file**: `src/data/portfolio.js`.

- `profile` — nama, panggilan, peran, tagline, bio, lokasi, status, email,
  WhatsApp, tautan CV, statistik.
- `navLinks` — menu navigasi.
- `marquee` — kata-kata yang berjalan di bawah hero.
- `education` — riwayat pendidikan.
- `skills` — daftar keahlian beserta level (0–100).
- `experience` — pengalaman & organisasi.
- `achievements` — prestasi & sertifikasi.
- `gallery` — daftar foto galeri (path + caption).
- `socials` — ikon/tautan sosial media.
- `contactFormEndpoint` — endpoint form kontak (lihat bagian di bawah).

> Ganti nilai placeholder seperti `Cherrylll@example.com`, `6281200000000`, dan
> tautan Instagram/LinkedIn dengan data asli.

## Form kontak

Secara default form memakai **mailto fallback**: saat dikirim, aplikasi email
pengunjung terbuka dengan isi pesan yang sudah terisi. Tidak butuh backend.

Untuk mengirim langsung ke email tanpa membuka aplikasi email, daftar gratis di
[Formspree](https://formspree.io) lalu isi `contactFormEndpoint` di
`src/data/portfolio.js`:

```js
export const contactFormEndpoint = 'https://formspree.io/f/XXXXXXXX';
```

Selama endpoint kosong, fallback mailto tetap dipakai.

## Mengganti foto & CV

Foto placeholder ada di `public/images/`, CV placeholder di `public/cv/`.

1. Siapkan foto (JPG/PNG/WebP) dan CV asli (PDF).
2. Simpan ke folder tersebut (mis. `public/images/Cherrylll.jpg`,
   `public/cv/cv-Cherrylll.pdf`).
3. Perbarui path di `src/data/portfolio.js`:
   - `profile.portrait` → `/images/Cherrylll.jpg`
   - `profile.cvUrl` → `/cv/cv-Cherrylll.pdf`
   - item di `gallery` → `/images/nama-file.jpg`

Rasio foto yang disarankan: **3:4** atau **4:5** (portrait) untuk foto profil dan
galeri.

Foto profil saat ini memakai `public/images/portrait.png` — PNG transparan yang
di-resize dari `assets-source/foto1.png`. Latar transparan dibiarkan agar foto
menyatu dengan latar biru. File sumber disimpan di `assets-source/` agar tidak
ikut ter-build.

## Mengubah warna & font

- Warna, radius, font, dan spacing ada di `src/styles/variables.css`. Palet
  default: latar biru `--paper: #0a2a8f`, teks putih `--ink: #f2f6ff`, aksen
  biru terang `--accent: #7fb0ff`. Ubah token tersebut untuk mengganti tema.
- Section dengan latar putih memakai class `.section--white`, yang juga
  membalik token lokal menjadi teks biru agar tetap kontras.
- Font dimuat dari Google Fonts di `index.html`
  (Space Grotesk + Inter + JetBrains Mono).

## Deploy

Build menghasilkan folder `dist/` yang siap di-hosting statis.

- **Netlify** — drag & drop folder `dist/`, atau hubungkan repo dengan
  *build command* `npm run build` dan *publish directory* `dist`.
- **Vercel** — import repo, framework terdeteksi otomatis sebagai Vite.
- **GitHub Pages** — jalankan `npm run build`, lalu publish isi `dist/`.

## Struktur singkat

```
src/
├─ data/portfolio.js     # semua konten
├─ styles/               # design tokens + global styles
├─ components/           # section & komponen UI
├─ App.jsx
└─ main.jsx
public/
├─ images/               # foto profil & galeri
└─ cv/                   # CV (PDF)
```
