---
name: state-localstorage
description: Mengelola state aplikasi (favorit, booking, filter, draft form) dengan pola subscribe dan persist ke Local Storage, plus data binding one-way dan two-way. Gunakan saat mengerjakan state.js atau fitur yang menyimpan data.
---

## `js/state.js`
```js
const KEY = "luxstay:v1";
const defaultState = { favorites: [], bookings: [], filters: {}, draftBooking: null, pesanKontak: [] };
let state = load();
const listeners = new Set();

function load() {
  try { return { ...defaultState, ...JSON.parse(localStorage.getItem(KEY)) }; }
  catch { return structuredClone(defaultState); }   // data rusak -> mulai bersih
}
export const getState = () => state;
export function setState(patch) {
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage penuh/diblokir */ }
  listeners.forEach((fn) => fn(state));
}
export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
```

## Data binding
- **One-way**: perubahan state -> UI. Contoh: badge jumlah favorit di Navbar memakai `subscribe`.
- **Two-way**: input pengguna -> state -> UI. Contoh: kolom search/filter memanggil `setState({filters})`
  pada event `input`, daftar villa dirender ulang langsung; ringkasan harga booking update saat tanggal berubah.
- Saat komponen di-unmount (ganti halaman), panggil fungsi unsubscribe agar tidak bocor.

## Aturan
- Jangan mutasi state langsung, selalu lewat `setState` dengan object baru.
- Simpan hanya id (mis. `favorites: ["v01"]`), data villa tetap diambil dari JSON.
- Setelah refresh: favorit, booking, filter terakhir, dan draft form harus tetap ada.
- Jangan simpan data pribadi asli. Pakai data dummy saat testing.

## Checklist
- [ ] Refresh halaman -> data tetap
- [ ] Buka di incognito -> mulai bersih tanpa error
- [ ] Bisa jelaskan beda one-way vs two-way dengan contoh di Luxstay
