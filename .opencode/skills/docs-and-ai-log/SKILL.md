---
name: docs-and-ai-log
description: Menyusun README.md, laporan mini PDF, log penggunaan AI, refleksi, dan pernyataan integritas sesuai format dosen. Gunakan saat mengerjakan dokumentasi atau menyiapkan presentasi Luxstay.
---

## README.md (wajib, urutan ini)
1. Judul Luxstay + tautan GitHub Pages
2. Deskripsi singkat
3. Anggota: nama, NIM, username GitHub, peran
4. Teknologi dan library (Leaflet/SweetAlert2/dll + CDN-nya)
5. Fitur utama + daftar halaman/route
6. Struktur folder
7. Cara menjalankan lokal (Live Server, bukan `file://`)
8. Screenshot desktop dan mobile (simpan di `media/` atau `docs/`)

## Laporan mini (PDF, A4, maks 15 hal, TANPA sampul), urutan:
1. Judul project 2. Anggota (NIM, nama, GitHub) 3. Pembagian tugas 4. Link repo + Pages
5. Analisis kebutuhan fungsional dan non-fungsional 6. Workflow Git (branch, contoh PR, cara selesaikan konflik)
7. Hasil uji: tabel skenario uji fitur + uji responsif beberapa ukuran layar
8. Log penggunaan AI (`docs/ai-log.md`, hanya yang penting)
9. Refleksi tiap anggota 10. Pernyataan integritas tiap anggota (nama, NIM, tanggal, tanda tangan)

### Contoh kebutuhan
- Fungsional: lihat daftar villa, cari/filter, detail, booking dengan hitung total, favorit, riwayat, kontak.
- Non-fungsional: responsif, data tetap setelah refresh, termuat < 3 detik, aksesibel (keyboard, alt, label),
  tanpa error Console.

### Tabel uji (format)
| No | Skenario | Langkah | Hasil diharapkan | Hasil | Status |
|---|---|---|---|---|---|

## Refleksi (tiap anggota, jujur dan pakai bahasa sendiri)
1. Apa yang paling banyak saya pelajari? 2. Di mana AI paling membantu dan kenapa?
3. Di mana AI salah/kurang tepat/tidak aman, dan bagaimana saya tahu? 4. Apa yang sekarang bisa saya kerjakan tanpa AI?

## Persiapan presentasi (10 menit + demo dari GitHub Pages + tanya jawab individu)
Alur: latar belakang -> alur aplikasi -> desain komponen -> routing dan state -> riwayat commit dan PR -> hasil uji.
Latihan: tiap anggota menjelaskan `router.js`, satu komponen, dan `state.js`, serta berani mengubah 1 baris
kode langsung tanpa AI.

## Log AI: siapa yang menulis
- Agent menulis baris log langsung ke `docs/ai-log.md` di akhir task (lihat "Aturan penutup task" di `AGENTS.md`),
  berdasarkan fakta sesi dan `git diff`. Tidak boleh mengarang perubahan.
- Manusia membaca baris itu sebelum commit, mengoreksi bila tidak sesuai, dan meng-commit dari akunnya.
- Catat bug/kesalahan AI dan koreksi kalian saat kejadian. Itu bahan refleksi nomor 3 dan pertanyaan dosen.
- Cek berkala sebelum 2 Jan: tiap baris log cocok dengan commit/PR yang ada.