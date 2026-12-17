---
name: responsive-css-luxstay
description: Menulis CSS Luxstay (design tokens, Flexbox, Grid, media query mobile 576px, animasi, aksesibilitas) dengan identitas visual yang khas untuk brand villa. Gunakan saat mengerjakan css/styles.css atau menata tampilan halaman.
---

Baca juga panduan umum `frontend-design` bila tersedia. Intinya: buat pilihan visual yang spesifik untuk
brand villa premium, hindari tampilan template generik.

## Arah visual (usulan, boleh diubah kelompok)
- Rasa: tenang, hangat, premium tapi ramah. Foto villa yang besar adalah pemeran utama, UI di sekitarnya diam.
- Palet 4-6 warna bernama sebagai CSS variable (`--ink`, `--sand`, `--lagoon`, `--accent`, `--surface`).
  Hindari default cream + terracotta dan gradient ungu generik.
- Tipografi: 1-2 font (Google Fonts/CDN), skala jelas, line-length < 80 karakter, kontras teks cukup.
- Boleh satu momen yang memorable (mis. hero dengan kotak pencarian tanggal), sisanya sederhana.

## Syarat teknis dosen
- **Flexbox**: navbar, baris tombol, footer. **Grid**: grid kartu villa (`repeat(auto-fill, minmax(260px, 1fr))`),
  layout detail villa.
- **Media query**: breakpoint mobile `max-width: 576px`, tablet sekitar 768px, desktop di atas itu. Mobile-first.
- **Animasi/transition** minimal 1, yang menjawab aksi pengguna: modal buka, tombol favorit, slider galeri.
  Wajib `@media (prefers-reduced-motion: reduce)` yang mematikan animasi.
- Semua CSS di `css/styles.css` ditulis sendiri (Bootstrap opsional, bukan pengganti).

## Aksesibilitas
- `:focus-visible` terlihat jelas, skip link "Lewati ke konten", target sentuh >= 44px.
- Gambar punya `alt` bermakna ("Kolam renang Villa Senja Ubud"), bukan "gambar1".
- Modal: `role="dialog"`, `aria-modal`, fokus terkunci, Esc menutup.

## Organisasi CSS
- Urutan: tokens -> reset -> layout -> komponen (`.villa-card`, `.navbar`, ...) -> halaman -> utilitas -> media query.
- Pakai class, hindari selector ber-ID dan specificity berlebihan agar tidak saling menimpa.

## Checklist
- [ ] Tampil rapi di 375px, 768px, 1280px (DevTools device mode)
- [ ] Tidak ada scroll horizontal di mobile
- [ ] Bisa dioperasikan penuh dengan keyboard
