// js/pages/villas.js
// Halaman daftar villa dengan pencarian, filter, pengurutan, dan two-way binding ke state.

import { VillaCard } from "../components/VillaCard.js";
import { getState, setState, subscribe } from "../state.js";
import { h } from "../utils.js";

const OPSI_SORT = [
  { value: "default", label: "Urutan bawaan" },
  { value: "harga-asc", label: "Harga terendah" },
  { value: "harga-desc", label: "Harga tertinggi" },
  { value: "rating-desc", label: "Rating tertinggi" },
  { value: "rating-asc", label: "Rating terendah" },
];

function buatFilterDefault() {
  return {
    q: "",
    kota: "",
    kategori: "",
    hargaMax: null,
    kapasitas: 0,
    fasilitas: [],
    sort: "default",
  };
}

function kapitalAwal(teks) {
  const bersih = String(teks ?? "").trim();
  if (!bersih) return "";
  return bersih.charAt(0).toUpperCase() + bersih.slice(1);
}

function buatSlug(teks) {
  return String(teks ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function ambilNilaiUnik(daftar, pemilih) {
  const peta = new Map();
  for (const item of daftar) {
    const nilai = String(pemilih(item) ?? "").trim();
    if (!nilai) continue;
    const kunci = nilai.toLowerCase();
    if (!peta.has(kunci)) peta.set(kunci, nilai);
  }
  return [...peta.values()].sort((a, b) => a.localeCompare(b, "id"));
}

function ambilSemuaFasilitas(villas) {
  const peta = new Map();
  for (const villa of villas) {
    for (const item of villa.fasilitas ?? []) {
      const nilai = String(item ?? "").trim();
      if (!nilai) continue;
      const kunci = nilai.toLowerCase();
      if (!peta.has(kunci)) peta.set(kunci, nilai);
    }
  }
  return [...peta.values()].sort((a, b) => a.localeCompare(b, "id"));
}

function parseAngkaPositif(nilai, kosong) {
  const teks = String(nilai ?? "").trim();
  if (!teks) return kosong;
  const angka = Number(teks);
  if (!Number.isFinite(angka) || angka <= 0) return kosong;
  return angka;
}

/** Saring dan urutkan daftar villa sesuai objek filters tanpa mengubah array asli. */
export function saringDanUrutkanVilla(villas, filters) {
  const kataKunci = String(filters?.q ?? "").trim().toLowerCase();
  const kotaDipilih = String(filters?.kota ?? "").trim().toLowerCase();
  const kategoriDipilih = String(filters?.kategori ?? "").trim().toLowerCase();
  const hargaMax =
    typeof filters?.hargaMax === "number" && Number.isFinite(filters.hargaMax) && filters.hargaMax > 0
      ? filters.hargaMax
      : null;
  const kapasitasMin =
    typeof filters?.kapasitas === "number" && Number.isFinite(filters.kapasitas) && filters.kapasitas > 0
      ? filters.kapasitas
      : 0;
  const fasilitasWajib = Array.isArray(filters?.fasilitas)
    ? filters.fasilitas.map((item) => String(item).toLowerCase())
    : [];

  const tersaring = villas.filter((villa) => {
    if (kataKunci) {
      const nama = String(villa.nama ?? "").toLowerCase();
      const kota = String(villa.kota ?? "").toLowerCase();
      if (!nama.includes(kataKunci) && !kota.includes(kataKunci)) return false;
    }

    if (kotaDipilih && String(villa.kota ?? "").toLowerCase() !== kotaDipilih) {
      return false;
    }

    if (kategoriDipilih && String(villa.kategori ?? "").toLowerCase() !== kategoriDipilih) {
      return false;
    }

    if (hargaMax !== null && Number(villa.hargaPerMalam) > hargaMax) {
      return false;
    }

    if (kapasitasMin > 0 && Number(villa.kapasitas) < kapasitasMin) {
      return false;
    }

    if (fasilitasWajib.length > 0) {
      const fasilitasVilla = (villa.fasilitas ?? []).map((item) => String(item).toLowerCase());
      const cocokSemua = fasilitasWajib.every((item) => fasilitasVilla.includes(item));
      if (!cocokSemua) return false;
    }

    return true;
  });

  const hasil = [...tersaring];
  switch (filters?.sort) {
    case "harga-asc":
      hasil.sort((a, b) => (Number(a.hargaPerMalam) || 0) - (Number(b.hargaPerMalam) || 0));
      break;
    case "harga-desc":
      hasil.sort((a, b) => (Number(b.hargaPerMalam) || 0) - (Number(a.hargaPerMalam) || 0));
      break;
    case "rating-desc":
      hasil.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
      break;
    case "rating-asc":
      hasil.sort((a, b) => (Number(a.rating) || 0) - (Number(b.rating) || 0));
      break;
    default:
      break;
  }

  return hasil;
}

/** VillasPage(ctx) dengan ctx = { villas, params } dari app.js. */
export function VillasPage({ villas = [] } = {}) {
  const daftarKota = ambilNilaiUnik(villas, (villa) => villa.kota);
  const daftarKategori = ambilNilaiUnik(villas, (villa) => villa.kategori);
  const daftarFasilitas = ambilSemuaFasilitas(villas);

  const perbaruiFilter = (patch) => {
    const filterSekarang = getState().filters;
    setState({ filters: { ...filterSekarang, ...patch } });
  };

  const resetFilter = () => {
    setState({ filters: buatFilterDefault() });
  };

  // --- Elemen input filter ---
  const inputCari = h("input", {
    id: "filter-q",
    name: "q",
    type: "search",
    placeholder: "Cari nama villa atau kota...",
    autocomplete: "off",
    onInput: (event) => perbaruiFilter({ q: event.target.value }),
  });

  const selectKota = h(
    "select",
    {
      id: "filter-kota",
      name: "kota",
      onChange: (event) => perbaruiFilter({ kota: event.target.value }),
    },
    h("option", { value: "" }, "Semua kota"),
    daftarKota.map((kota) => h("option", { value: kota }, kota)),
  );

  const selectKategori = h(
    "select",
    {
      id: "filter-kategori",
      name: "kategori",
      onChange: (event) => perbaruiFilter({ kategori: event.target.value }),
    },
    h("option", { value: "" }, "Semua kategori"),
    daftarKategori.map((kategori) => h("option", { value: kategori }, kapitalAwal(kategori))),
  );

  const inputHargaMax = h("input", {
    id: "filter-harga-max",
    name: "hargaMax",
    type: "number",
    min: "0",
    step: "100000",
    placeholder: "Contoh: 2000000",
    onInput: (event) =>
      perbaruiFilter({ hargaMax: parseAngkaPositif(event.target.value, null) }),
  });

  const inputKapasitas = h("input", {
    id: "filter-kapasitas",
    name: "kapasitas",
    type: "number",
    min: "0",
    step: "1",
    placeholder: "Semua kapasitas",
    onInput: (event) =>
      perbaruiFilter({ kapasitas: parseAngkaPositif(event.target.value, 0) }),
  });

  const selectSort = h(
    "select",
    {
      id: "filter-sort",
      name: "sort",
      onChange: (event) => perbaruiFilter({ sort: event.target.value }),
    },
    OPSI_SORT.map((opsi) => h("option", { value: opsi.value }, opsi.label)),
  );

  const checkboxFasilitas = daftarFasilitas.map((fasilitas, indeks) => {
    const id = `filter-fasilitas-${buatSlug(fasilitas) || indeks}`;
    const checkbox = h("input", {
      id,
      type: "checkbox",
      name: "fasilitas",
      value: fasilitas,
      onChange: () => {
        const terpilih = checkboxFasilitas
          .filter((item) => item.input.checked)
          .map((item) => item.value);
        perbaruiFilter({ fasilitas: terpilih });
      },
    });
    return { value: fasilitas, input: checkbox, id };
  });

  const fieldsetFasilitas = h(
    "fieldset",
    { class: "filter-fasilitas" },
    h("legend", {}, "Fasilitas"),
    daftarFasilitas.length > 0
      ? h(
          "div",
          { class: "filter-fasilitas__daftar" },
          checkboxFasilitas.map((item) =>
            h(
              "div",
              { class: "filter-fasilitas__item" },
              item.input,
              h("label", { for: item.id }, kapitalAwal(item.value)),
            ),
          ),
        )
      : h("p", {}, "Belum ada data fasilitas."),
  );

  const formFilter = h(
    "form",
    {
      class: "villa-filter",
      role: "search",
      "aria-label": "Pencarian dan filter villa",
      onSubmit: (event) => event.preventDefault(),
    },
    h("div", { class: "form-group" }, h("label", { for: "filter-q" }, "Cari nama atau kota"), inputCari),
    h("div", { class: "form-group" }, h("label", { for: "filter-kota" }, "Kota"), selectKota),
    h("div", { class: "form-group" }, h("label", { for: "filter-kategori" }, "Kategori"), selectKategori),
    h(
      "div",
      { class: "form-group" },
      h("label", { for: "filter-harga-max" }, "Harga maksimal (Rp / malam)"),
      inputHargaMax,
    ),
    h(
      "div",
      { class: "form-group" },
      h("label", { for: "filter-kapasitas" }, "Kapasitas minimum (tamu)"),
      inputKapasitas,
    ),
    h("div", { class: "form-group" }, h("label", { for: "filter-sort" }, "Urutkan"), selectSort),
    fieldsetFasilitas,
    h(
      "div",
      { class: "form-actions" },
      h("button", { type: "button", class: "filter-reset", onClick: resetFilter }, "Reset filter"),
    ),
  );

  // --- Bagian hasil (hanya bagian ini yang dirender ulang saat filter berubah) ---
  const jumlahHasil = h("p", {
    class: "villa-hasil__jumlah",
    role: "status",
    "aria-live": "polite",
  });
  const wadahHasil = h("div", { class: "villa-hasil__daftar" });

  function sinkronkanInput(filters, paksa = false) {
    if (paksa || document.activeElement !== inputCari) {
      inputCari.value = filters.q ?? "";
    }
    selectKota.value = daftarKota.includes(filters.kota) ? filters.kota : "";
    selectKategori.value = daftarKategori.includes(filters.kategori) ? filters.kategori : "";

    const teksHarga =
      typeof filters.hargaMax === "number" && filters.hargaMax > 0 ? String(filters.hargaMax) : "";
    if (paksa || document.activeElement !== inputHargaMax) {
      inputHargaMax.value = teksHarga;
    }

    const teksKapasitas =
      typeof filters.kapasitas === "number" && filters.kapasitas > 0 ? String(filters.kapasitas) : "";
    if (paksa || document.activeElement !== inputKapasitas) {
      inputKapasitas.value = teksKapasitas;
    }

    const sortValid = OPSI_SORT.some((opsi) => opsi.value === filters.sort)
      ? filters.sort
      : "default";
    selectSort.value = sortValid;

    const fasilitasAktif = new Set(
      (filters.fasilitas ?? []).map((item) => String(item).toLowerCase()),
    );
    for (const item of checkboxFasilitas) {
      item.input.checked = fasilitasAktif.has(item.value.toLowerCase());
    }
  }

  function renderHasil(state) {
    const hasil = saringDanUrutkanVilla(villas, state.filters);
    jumlahHasil.textContent = `Menampilkan ${hasil.length} dari ${villas.length} villa`;

    if (villas.length === 0) {
      wadahHasil.replaceChildren(
        h(
          "div",
          { class: "empty-state", role: "status" },
          h("h2", {}, "Belum ada villa tersedia"),
          h("p", {}, "Data villa masih kosong. Coba muat ulang halaman beberapa saat lagi."),
        ),
      );
      return;
    }

    if (hasil.length === 0) {
      wadahHasil.replaceChildren(
        h(
          "div",
          { class: "empty-state", role: "status" },
          h("h2", {}, "Tidak ada villa yang cocok"),
          h(
            "p",
            {},
            "Coba ubah kata kunci pencarian, longgarkan filter harga atau kapasitas, atau reset semua filter.",
          ),
          h("button", { type: "button", onClick: resetFilter }, "Reset filter"),
        ),
      );
      return;
    }

    const favoritSet = new Set(state.favorites ?? []);
    wadahHasil.replaceChildren(
      h(
        "div",
        { class: "villa-grid" },
        hasil.map((villa) => VillaCard(villa, { isFavorite: favoritSet.has(villa.id) })),
      ),
    );
  }

  const halaman = h(
    "section",
    { class: "halaman-villa" },
    h("h1", {}, "Daftar Villa"),
    h("p", {}, "Cari dan saring villa sesuai kota, kategori, anggaran, kapasitas, dan fasilitas pilihanmu."),
    formFilter,
    h(
      "section",
      { class: "villa-hasil", "aria-label": "Hasil daftar villa" },
      jumlahHasil,
      wadahHasil,
    ),
  );

  // Pulihkan filter terakhir dari state/Local Storage dan render hasil awal.
  const stateAwalHalaman = getState();
  sinkronkanInput(stateAwalHalaman.filters, true);
  renderHasil(stateAwalHalaman);

  // Two-way binding: perubahan state memperbarui daftar hasil (dan input saat reset).
  // Berhenti berlangganan otomatis saat halaman sudah dilepas dari DOM.
  const berhentiLangganan = subscribe((stateBaru) => {
    if (!halaman.isConnected) {
      berhentiLangganan();
      return;
    }
    sinkronkanInput(stateBaru.filters);
    renderHasil(stateBaru);
  });

  return halaman;
}
