// js/components/Navbar.js
// Navbar utama. Badge favorit memakai one-way binding: state berubah -> badge ikut berubah.

import { getState, subscribe } from "../state.js";

const MENU = [
  { href: "#/", label: "Beranda" },
  { href: "#/villa", label: "Villa" },
  { href: "#/favorit", label: "Favorit", pakaiBadge: true },
  { href: "#/pesanan", label: "Pesanan Saya" },
  { href: "#/kontak", label: "Kontak" },
];

/** Tandai link nav yang cocok dengan path aktif. Dipanggil router setelah render. */
export function tandaiNavAktif({ path, tidakDitemukan = false }) {
  const tautan = document.querySelectorAll(".site-header nav a");

  for (const a of tautan) {
    const ruteTautan = (a.getAttribute("href") ?? "").replace(/^#/, "") || "/";
    const aktif =
      !tidakDitemukan &&
      (ruteTautan === "/"
        ? path === "/"
        : path === ruteTautan || path.startsWith(`${ruteTautan}/`));

    if (aktif) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
}

export function Navbar() {
  const header = document.createElement("header");
  header.className = "site-header";

  const brand = document.createElement("a");
  brand.className = "brand";
  brand.href = "#/";
  brand.textContent = "Luxstay";
  brand.setAttribute("aria-label", "Luxstay, kembali ke beranda");

  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Navigasi utama");

  const daftar = document.createElement("ul");
  let tautanFavorit = null;
  let badge = null;

  for (const item of MENU) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.label;

    if (item.pakaiBadge) {
      tautanFavorit = a;
      badge = document.createElement("span");
      badge.className = "nav-badge";
      badge.setAttribute("aria-hidden", "true");
      a.append(" ", badge);
    }

    li.append(a);
    daftar.append(li);
  }

  nav.append(daftar);
  header.append(brand, nav);

  if (badge && tautanFavorit) {
    const perbaruiBadge = () => {
      const jumlah = getState().favorites.length;
      badge.textContent = String(jumlah);
      badge.hidden = jumlah === 0;
      tautanFavorit.setAttribute(
        "aria-label",
        jumlah > 0 ? `Favorit, ${jumlah} villa tersimpan` : "Favorit",
      );
    };

    perbaruiBadge();
    subscribe(perbaruiBadge);
  }

  return header;
}
