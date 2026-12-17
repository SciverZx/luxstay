// js/router.js
// Router hash sederhana untuk SPA Luxstay.
// Alur: hashchange -> cocokkan pola rute -> render view ke outlet.

const daftarRute = [];

let renderTidakDitemukan = buatHalamanTidakDitemukan;
let outlet = null;
let namaSitus = "Luxstay";
let konteksAplikasi = {};
let setelahRender = null;
let hashSudahDidengar = false;

/** Daftarkan satu rute, mis. tambahRute("/villa/:id", (params) => view). */
export function tambahRute(pola, render, opsi = {}) {
  daftarRute.push({
    pola,
    segmen: pisahSegmen(pola),
    render,
    judul: opsi.judul ?? null,
  });
}

/** Ganti tampilan 404 bawaan bila halaman punya desain sendiri. */
export function aturHalamanTidakDitemukan(render) {
  renderTidakDitemukan = render;
}

/** Ambil path dari hash, mis. "#/villa/v01" -> "/villa/v01". */
export function bacaPath(hash = window.location.hash) {
  const tanpaTagar = hash.replace(/^#/, "");
  const path = tanpaTagar === "" ? "/" : tanpaTagar;
  return path.startsWith("/") ? path : `/${path}`;
}

function pisahSegmen(path) {
  return path.split("/").filter(Boolean);
}

function dekode(nilai) {
  try {
    return decodeURIComponent(nilai);
  } catch {
    return nilai;
  }
}

function cocokkanRute(path) {
  const bagianPath = pisahSegmen(path);

  for (const rute of daftarRute) {
    if (rute.segmen.length !== bagianPath.length) continue;

    const params = {};
    let cocok = true;

    for (let i = 0; i < rute.segmen.length; i++) {
      const segmen = rute.segmen[i];
      if (segmen.startsWith(":")) {
        params[segmen.slice(1)] = dekode(bagianPath[i]);
      } else if (segmen !== bagianPath[i]) {
        cocok = false;
        break;
      }
    }

    if (cocok) return { rute, params };
  }

  return null;
}

function buatHalamanTidakDitemukan({ path }) {
  const section = document.createElement("section");
  section.className = "not-found";

  const judul = document.createElement("h1");
  judul.textContent = "404 - Halaman tidak ditemukan";

  const pesan = document.createElement("p");
  pesan.textContent = `Rute "${path}" tidak tersedia.`;

  const tautan = document.createElement("a");
  tautan.href = "#/";
  tautan.textContent = "Kembali ke beranda";

  section.append(judul, pesan, tautan);
  return section;
}

/** Render rute yang sedang aktif. Dipanggil saat load dan setiap hashchange. */
export function renderRute() {
  if (!outlet) return;

  const path = bacaPath();
  const hasil = cocokkanRute(path);
  const ctx = { ...konteksAplikasi, params: hasil ? hasil.params : {} };
  const view = hasil ? hasil.rute.render(ctx) : null;

  // Rute tidak cocok ATAU halaman mengembalikan null (mis. id villa tidak ada).
  const tidakDitemukan = !hasil || !view;

  outlet.replaceChildren(tidakDitemukan ? renderTidakDitemukan({ path }) : view);
  window.scrollTo(0, 0);

  const judul = tidakDitemukan ? "Halaman tidak ditemukan" : (hasil.rute.judul ?? namaSitus);
  document.title = `${judul} | ${namaSitus}`;

  setelahRender?.({ path, params: hasil?.params ?? {}, tidakDitemukan });
}

/** Pasang router ke outlet (default <main id="app">) dan mulai mendengarkan hash. */
export function mulaiRouter({
  elemen,
  situs = "Luxstay",
  konteks = {},
  setelahRender: callback = null,
} = {}) {
  outlet = elemen ?? document.querySelector("#app");
  namaSitus = situs;
  konteksAplikasi = konteks;
  setelahRender = callback;

  if (!hashSudahDidengar) {
    window.addEventListener("hashchange", renderRute);
    hashSudahDidengar = true;
  }

  renderRute();
}
