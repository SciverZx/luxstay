// js/utils.js
// Helper kecil yang dipakai banyak halaman dan komponen.

const FORMAT_RUPIAH = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const FORMAT_TANGGAL = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** 1850000 -> "Rp 1.850.000". Nilai yang bukan angka -> "-". */
export function formatRupiah(nilai) {
  const angka = Number(nilai);
  if (!Number.isFinite(angka)) return "-";
  return FORMAT_RUPIAH.format(angka);
}

function keTanggal(nilai) {
  if (nilai instanceof Date) return nilai;

  const teks = String(nilai ?? "").trim();
  if (!teks) return null;

  // "2026-12-18" dibaca sebagai tanggal lokal, bukan UTC, supaya tidak bergeser sehari.
  const iso = teks.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));

  return new Date(teks);
}

/** Tanggal (Date atau string) -> "18 Desember 2026". Tidak valid -> "-". */
export function formatTanggal(nilai) {
  const tanggal = keTanggal(nilai);
  if (!tanggal || Number.isNaN(tanggal.getTime())) return "-";
  return FORMAT_TANGGAL.format(tanggal);
}

function tambahAnak(induk, anak) {
  if (anak == null || anak === false) return;

  if (Array.isArray(anak)) {
    for (const item of anak) tambahAnak(induk, item);
    return;
  }

  if (anak instanceof Node) {
    induk.append(anak);
    return;
  }

  induk.append(document.createTextNode(String(anak)));
}

/**
 * h("a", { href: "#/villa", class: "tautan" }, "Lihat villa")
 *
 * Props khusus: class/className, dataset, style (object), textContent,
 * dan on* untuk event (mis. onClick). Props lain jadi atribut elemen.
 * Anak yang berupa teks selalu dibuat sebagai text node, bukan HTML,
 * jadi data dari JSON aman ditampilkan tanpa innerHTML.
 */
export function h(tag, props = {}, ...children) {
  const elemen = document.createElement(tag);

  for (const [kunci, nilai] of Object.entries(props ?? {})) {
    if (nilai == null || nilai === false) continue;

    if (kunci === "class" || kunci === "className") {
      elemen.className = Array.isArray(nilai) ? nilai.filter(Boolean).join(" ") : String(nilai);
    } else if (kunci === "dataset") {
      Object.assign(elemen.dataset, nilai);
    } else if (kunci === "style" && typeof nilai === "object") {
      Object.assign(elemen.style, nilai);
    } else if (kunci === "textContent") {
      elemen.textContent = String(nilai);
    } else if (/^on[A-Z]/.test(kunci) && typeof nilai === "function") {
      elemen.addEventListener(kunci.slice(2).toLowerCase(), nilai);
    } else if (nilai === true) {
      elemen.setAttribute(kunci, "");
    } else {
      elemen.setAttribute(kunci, String(nilai));
    }
  }

  tambahAnak(elemen, children);
  return elemen;
}
