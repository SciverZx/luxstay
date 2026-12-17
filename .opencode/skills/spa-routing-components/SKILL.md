---
name: spa-routing-components
description: Membuat hash router, halaman (view), dan komponen UI reusable berbasis fungsi JavaScript native untuk SPA Luxstay. Gunakan saat mengerjakan router.js, app.js, components/ atau pages/.
---

## Router (`js/router.js`)
- Daftar rute: array `{ pattern: "/villa/:id", render: (params) => HTMLElement }`.
- Baca `location.hash`, buang `#`, default `/`. Cocokkan pattern, ekstrak params (`:id`).
- Dengarkan `hashchange` dan panggil sekali saat load. Back/forward jalan otomatis.
- Tidak ada rute cocok -> render `not-found`. Id villa tidak ada di data -> juga tampilkan "tidak ditemukan".
- Setelah render: kosongkan `#app`, append view baru, `window.scrollTo(0,0)`, update link nav aktif
  (`aria-current="page"`), set `document.title`.
- Gunakan hash routing agar jalan di GitHub Pages (tanpa server rewrite).

## Komponen
- Fungsi murni yang return `HTMLElement`: `VillaCard(villa, { onFavorite })`.
- Bikin elemen dengan helper kecil `h(tag, props, ...children)` di `utils.js`.
- Data dari JSON ditulis dengan `textContent`, bukan `innerHTML` (hindari XSS).
- Setiap komponen dipakai >1 kali / di >1 halaman (syarat dosen). Minimal: `Navbar`, `Footer`, `VillaCard`,
  `FormBooking`, `Modal`, `Gallery`.
- Event handler dipasang di dalam komponen. Komponen tidak mengakses state global langsung kecuali
  lewat `state.js` (`getState`, `setState`, `subscribe`).

## Halaman (`js/pages/*.js`)
- Satu file satu halaman, `export function HomePage(ctx) { return element }`.
- Halaman yang butuh data menerima `ctx = { villas, params }` dari `app.js`. Fetch dilakukan SEKALI di `app.js`
  (`async/await`, try/catch, tampilkan error state bila gagal).

## Checklist
- [ ] Navigasi berfungsi di semua halaman, back/forward OK
- [ ] 404 tampil untuk `#/ngawur`
- [ ] Tidak ada error Console
- [ ] Bisa jelaskan alur: `hashchange` -> match -> render, tanpa AI
