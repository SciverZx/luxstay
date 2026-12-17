---
name: github-workflow-pages
description: Alur Git kolaboratif (branch, commit, pull request, konflik) dan deploy GitHub Pages dengan GitHub Actions untuk proyek Luxstay, termasuk checklist batas akhir 5 Januari 2027. Gunakan saat commit, membuat PR, atau men-deploy.
---

## Alur harian
1. `git switch main && git pull`
2. `git switch -c feat/nama-fitur`
3. Kerjakan, commit kecil: `git add <file>` lalu `git commit -m "feat: tambah komponen VillaCard"`
4. `git push -u origin feat/nama-fitur`, buka Pull Request ke `main`, minta satu anggota review.
5. Merge, lalu semua anggota `git pull` sebelum lanjut.

## Aturan commit (dinilai per anggota)
- Dari akun GitHub sendiri (cek `git config user.name/email` cocok dengan akun GitHub).
- Awalan: `feat:`, `fix:`, `style:`, `docs:`, `refactor:`. Pesan deskriptif, bukan "update".
- >= 3 commit per anggota, di hari berbeda, >= 10 commit total. Tiap anggota >= 1 PR yang di-merge.
- Jangan commit `.env`, token, data pribadi. Jangan push langsung rusak ke `main`.

## Konflik
- `git pull origin main` ke branch fitur, buka file bertanda `<<<<<<<`, pilih/gabungkan isi yang benar,
  hapus penanda, `git add`, `git commit`. Catat satu contoh konflik nyata untuk laporan.

## Deploy
- Settings > Pages > Source: **GitHub Actions**. Workflow ada di `.github/workflows/deploy.yml`.
- Tab Actions harus centang hijau di commit terakhir `main`.
- URL: `https://<username>.github.io/<nama-repo>/` -> salin ke README dan About repo.

## Checklist final (sebelum 5 Jan 2027, 23.59 WITA = 15.59 UTC)
- [ ] Semua branch fitur sudah merge, tidak ada PR penting terbuka
- [ ] Run terakhir di `main` hijau
- [ ] Pages terbuka di incognito: semua halaman, gambar, JSON termuat
- [ ] Tidak ada path absolut / huruf besar-kecil salah (`Media/` vs `media/`)
- [ ] README berisi URL Pages yang benar
- [ ] Tidak ada commit setelah batas waktu (tidak dinilai)
