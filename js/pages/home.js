// js/pages/home.js
// Halaman beranda: hero + pencarian cepat + villa unggulan (rating tertinggi).

import { VillaCard } from "../components/VillaCard.js";
import { h } from "../utils.js";

const JUMLAH_UNGGULAN = 4;

function buatHero() {
  const input = h("input", {
    id: "cari-villa",
    name: "q",
    type: "search",
    placeholder: "Misalnya: Ubud atau pantai",
    autocomplete: "off",
  });

  const form = h(
    "form",
    { class: "hero-search", role: "search", "aria-label": "Pencarian cepat villa" },
    h("div", { class: "form-group" }, h("label", { for: "cari-villa" }, "Cari villa"), input),
    h("button", { type: "submit" }, "Cari villa"),
  );

  // Filter detail dikerjakan di halaman villa (T2.1); di sini cukup pindah rute.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.hash = "#/villa";
  });

  return h(
    "section",
    { class: "hero" },
    h("h1", {}, "Luxstay"),
    h("p", {}, "Booking villa privat di Bali dan sekitarnya. Temukan penginapan yang tenang, nyaman, dan siap dipesan."),
    form,
  );
}

function buatVillaUnggulan(villas) {
  const section = h(
    "section",
    { class: "villa-unggulan" },
    h("h2", {}, "Villa unggulan"),
    h("p", { class: "villa-unggulan__keterangan" }, "Pilihan dengan rating tertinggi dari tamu."),
  );

  const unggulan = [...villas]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, JUMLAH_UNGGULAN);

  if (unggulan.length === 0) {
    section.append(h("p", {}, "Belum ada villa yang bisa ditampilkan."));
    return section;
  }

  section.append(h("div", { class: "villa-grid" }, unggulan.map((villa) => VillaCard(villa))));
  return section;
}

/** HomePage(ctx) dengan ctx = { villas, params } dari app.js. */
export function HomePage({ villas = [] } = {}) {
  return h("div", { class: "halaman-beranda" }, buatHero(), buatVillaUnggulan(villas));
}
