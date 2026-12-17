# Luxstay

Website booking villa berbentuk Single Page Application (SPA).

**Live demo:** https://sciverzx.github.io/luxstay/

## Deskripsi

Luxstay adalah website untuk mencari dan memesan villa. Pengguna bisa menelusuri daftar villa,
memfilter berdasarkan kota, harga, kapasitas, dan fasilitas, melihat detail dan lokasi villa di peta,
lalu memesan dengan perhitungan total harga otomatis. Favorit dan riwayat pesanan tersimpan di
browser (Local Storage). Data villa berupa data dummy dalam file JSON, tanpa backend.

Proyek akhir mata kuliah Front-end Web Development (TI253307), Semester III.

## Anggota

| Nama | NIM | Username GitHub | Peran |
|---|---|---|---|
| Putu Ananda Hary Saputra | 250040027 | SciverZx | Struktur, routing, halaman |
| Gede Indrawan | 250040045 | sdgede | CSS, responsif, animasi |
| Mohammad Ariandra Ravino | 250040029 | 4R1anDr4 | Komponen, data, state |

## Teknologi dan library

- HTML5 semantik, CSS3 (Flexbox, Grid, media query, animasi), JavaScript ES6+ (ES modules)
- Tanpa framework. Routing, komponen, dan state dibuat sendiri
- GitHub Pages + GitHub Actions untuk deploy
- Library via CDN: [ISI, misalnya Leaflet (peta), SweetAlert2 (notifikasi)]

## Fitur utama

- Daftar villa dengan pencarian dan filter langsung (kota, kategori, harga, kapasitas, fasilitas) serta pengurutan
- Detail villa: galeri slider, fasilitas, peta lokasi
- Booking dengan validasi form dan ringkasan harga otomatis (malam, biaya layanan, pajak)
- Favorit (wishlist) dan riwayat pesanan, tersimpan di Local Storage
- Form kontak dengan validasi
- Responsif untuk mobile (<= 576 px) dan desktop

### Daftar halaman (route)

| Route | Halaman |
|---|---|
| `#/` | Beranda |
| `#/villa` | Daftar villa |
| `#/villa/:id` | Detail villa |
| `#/booking/:id` | Form booking |
| `#/favorit` | Villa favorit |
| `#/pesanan` | Pesanan saya |
| `#/kontak` | Kontak |
| (lainnya) | Halaman tidak ditemukan |

## Struktur folder

```
luxstay-spa/
├── index.html
├── README.md
├── css/styles.css
├── js/
│   ├── app.js
│   ├── router.js
│   ├── state.js
│   ├── utils.js
│   ├── bookingLogic.js
│   ├── components/
│   └── pages/
├── data/
├── media/
├── docs/
└── .github/workflows/deploy.yml
```

## Cara menjalankan secara lokal

1. Clone repositori:
   ```bash
   git clone https://github.com/sciverzx/luxstay.git
   cd luxstay
   ```
2. Buka di VS Code, install ekstensi **Live Server**.
3. Klik kanan `index.html`, pilih **Open with Live Server**.

> Jangan membuka `index.html` langsung (`file://`) karena `fetch()` ke file JSON tidak berjalan dari file lokal.

## Tangkapan layar

| Desktop | Mobile |
|---|---|
| ![Example](docs/screenshot-home-desktop.png) | ![Example](docs/screenshot-home-mobile.png) |