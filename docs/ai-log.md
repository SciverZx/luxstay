# Log Penggunaan AI (masuk ke laporan mini)
Catat hanya penggunaan yang penting (memengaruhi fitur, struktur kode, atau desain).

| No | Tanggal | Anggota | Tool AI | Bagian / fitur | Ringkasan prompt | Hasil yang dipakai dan perubahan oleh kelompok |
|---|---|---|---|---|---|---|
| 1 | 17 Des 2026 | SciverZx | OpenCode (SubQ Savant 1.4 Free) | T0.3 data/villas.json | Minta 2 villa contoh beda kota/kategori sesuai skema AGENTS.md, tanpa file gambar, lalu verifikasi | Struktur dan isi 2 villa contoh dipakai apa adanya. Sudah dicek: JSON valid, semua field sesuai skema di AGENTS.md. |
| 2 | 17 Des 2026 | SciverZx | OpenCode (SubQ Savant 1.4 Free) | T0.4 CSS baseline | Minta CSS baseline minimal (reset, container, grid kartu, form, navbar), tautkan ke index.html, lalu verifikasi | Reset, container, dan grid kartu dipakai. Breakpoint 576px saya tambahkan sendiri karena belum ada. Warna sementara dibiarkan karena nanti diganti B. |
| 3 | 17 Des 2026 | SciverZx | OpenCode (SubQ Savant 1.4 Free) | T1.1 router hash | Minta js/router.js dengan hash routing, parameter #/villa/:id, 404, back/forward, ditautkan lewat app.js minimal dan diverifikasi | Dipakai apa adanya, belum ada perubahan manual dari anggota. Verifikasi headless Chrome: render parameter v01, 404, back/forward lulus, Console bersih. |
| 4 | 17 Des 2026 | SciverZx | OpenCode (SubQ Savant 1.4 Free) | T1.2 app.js data + mounting | Minta app.js memuat data/villas.json dengan fetch async/await, loading/error state, mount router ke #app, nav aktif, ctx data villa, dan 404 id villa, lalu verifikasi | Dipakai apa adanya, belum ada perubahan manual dari anggota. Verifikasi headless Chrome: loading, ctx, nav aktif, 404, back/forward, error state + tombol Coba lagi lulus, Console bersih. |
