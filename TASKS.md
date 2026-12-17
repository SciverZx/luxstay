# TASKS - Luxstay

Aturan kerja: SATU task per sesi, urut dari atas. Baca `AGENTS.md` dan skill yang disebut di judul fase.
Centang task setelah jalan di Live Server dan Console bersih. Tag `[A]`/`[B]`/`[C]` = pemilik task
(kelompok 2 orang: C dibagi ke A dan B). Setiap anggota WAJIB punya task JavaScript.

Peran: **A** struktur + routing + halaman, **B** CSS + responsif + animasi + aksesibilitas,
**C** komponen + data + state + logika booking.

## Jadwal kasar (hari ini 17 Des 2026, deadline 5 Jan 2027)
| Tanggal | Target |
|---|---|
| 17-19 Des | Fase 0 (repo, deploy hijau, data, token CSS) |
| 20-24 Des | Fase 1 (router, state, komponen inti) |
| 25 Des-1 Jan | Fase 2 (fitur utama) + Fase 3 (visual) paralel |
| 2-3 Jan | Fase 4 (uji, bug, dokumentasi) |
| **4 Jan** | **FREEZE fitur. Hanya perbaikan bug dan dokumen.** |
| 5 Jan | Cek final: Actions hijau, Pages terbuka di incognito, README benar |

## Fase 0 - Setup (skill: github-workflow-pages)
- [ ] T0.1 [A] Buat repo publik `luxstay-spa`, tambah semua anggota sebagai collaborator,
      buat struktur folder, `index.html` semantik kosong, README awal.
- [ ] T0.2 [A] Pasang `.github/workflows/deploy.yml`, Settings > Pages > Source: GitHub Actions,
      pastikan run hijau dan URL Pages terbuka. Salin URL ke README dan About repo.
- [ ] T0.3 [C] `data/villas.json` (8-10 villa dummy sesuai skema di AGENTS.md) + gambar placeholder di `media/`.
- [ ] T0.4 [B] `css/styles.css`: design tokens (warna, font, spacing), reset, layout dasar. (skill: responsive-css-luxstay)

## Fase 1 - Inti SPA (skill: spa-routing-components, state-localstorage)
- [ ] T1.1 [A] `router.js`: hash routing, parameter (`#/villa/:id`), halaman 404, back/forward jalan.
- [ ] T1.2 [A] `app.js`: load data (`fetch` + `async/await`), mount router ke `<main id="app">`,
      tandai link nav aktif, tampilkan loading dan error state saat fetch.
- [ ] T1.3 [C] `state.js`: state object, `getState/setState/subscribe`, persist ke Local Storage
      (try/catch, versi key).
- [ ] T1.4 [C] Komponen `Navbar()` (dengan badge jumlah favorit, one-way binding) dan `Footer()`.
- [ ] T1.5 [C] `utils.js` (`formatRupiah`, `formatTanggal`) + komponen `VillaCard(villa)`.
- [ ] T1.6 [A] Halaman `home.js`: hero, villa unggulan memakai `VillaCard`, kotak pencarian cepat.

## Fase 2 - Fitur (skill: villa-booking-logic)
- [ ] T2.1 [A] `villas.js`: daftar + pencarian teks dan filter (kota, kategori, harga maks, kapasitas,
      fasilitas) + sort. Two-way binding (hasil update saat mengetik). Filter diingat di Local Storage.
- [ ] T2.2 [C] Komponen `Gallery(images)`: slider galeri (tombol prev/next, keyboard, thumbnail).
- [ ] T2.3 [A] `villa-detail.js`: galeri, fasilitas, deskripsi, peta Leaflet, tombol "Pesan sekarang".
- [ ] T2.4 [C] Favorit: tombol hati di `VillaCard`, simpan di state, halaman `favorites.js`.
- [ ] T2.5 [C] `bookingLogic.js`: hitung malam, subtotal, biaya layanan, pajak, total; validasi tanggal
      (check-in tidak di masa lalu, check-out > check-in, min malam, kapasitas tamu).
- [ ] T2.6 [C] Komponen `FormBooking(villa)`: validasi lengkap (nama wajib, email, telepon, tanggal, tamu)
      + ringkasan harga live (two-way).
- [ ] T2.7 [A] `booking.js`: pakai `FormBooking`, konfirmasi (SweetAlert2 atau `Modal`), simpan ke
      `state.bookings`, redirect ke `#/pesanan`. Draft form diingat bila di-refresh.
- [ ] T2.8 [A] `my-bookings.js`: riwayat booking, status, tombol batalkan (dengan konfirmasi).
- [ ] T2.9 [B] Komponen `Modal()` dan `Toast()` (JS), dipakai di booking, batal, favorit.
- [ ] T2.10 [A] `contact.js`: form kontak dengan validasi, pesan tersimpan di Local Storage.
- [ ] T2.11 [A] `not-found.js` + tautan kembali ke beranda.
- [ ] T2.12 OPSIONAL: cek ketersediaan tanggal (data dummy tanggal terisi), Chart.js, testimoni.

## Fase 3 - Visual (skill: responsive-css-luxstay)
- [ ] T3.1 [B] Responsif semua halaman: <= 576px (mobile), tablet, desktop. Grid kartu villa, navbar mobile.
- [ ] T3.2 [B] Animasi/transition yang bermakna (modal buka, hover kartu, slider, tombol favorit).
      Hormati `prefers-reduced-motion`.
- [ ] T3.3 [B] Aksesibilitas: focus terlihat, kontras, skip link, `alt` gambar, `label` input, aria pada modal.
- [ ] T3.4 [B] Polish identitas Luxstay: tipografi, palet, hero, gambar. (Jangan sekadar template default.)

## Fase 4 - Kualitas dan dokumentasi (skill: docs-and-ai-log, github-workflow-pages)
- [ ] T4.1 Uji skenario (tabel di laporan) + uji responsif 375/768/1280. Console bersih.
- [ ] T4.2 Cek path case-sensitive, semua gambar dan JSON termuat di Pages (buka di incognito).
- [ ] T4.3 Cek kontribusi Git: tiap anggota >= 3 commit, hari berbeda, >= 1 PR merged. Tutup PR penting.
- [ ] T4.4 README lengkap + screenshot desktop dan mobile.
- [ ] T4.5 Laporan mini PDF (A4, maks 15 hal, tanpa sampul) + log AI + refleksi + pernyataan integritas.
- [ ] T4.6 Latihan presentasi (10 menit + demo dari Pages). Tiap anggota latihan menjelaskan router, komponen,
      dan state TANPA AI.
- [ ] T4.7 FREEZE 4 Jan. Final check 5 Jan sebelum 15.59 UTC.
