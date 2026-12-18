// js/state.js
// State global aplikasi + persist ke Local Storage.
// Aturan: jangan mutasi state langsung. Selalu kirim object baru lewat setState,
// mis. setState({ filters: { ...getState().filters, q: "ubud" } }).

const KEY = "luxstay:v1";

const stateAwal = {
  favorites: [],
  bookings: [],
  filters: {
    q: "",
    kota: "",
    kategori: "",
    hargaMax: null,
    kapasitas: 0,
    fasilitas: [],
    sort: "default",
  },
  draftBooking: null,
  pesanKontak: [],
};

const pendengar = new Set();

function salin(nilai) {
  if (typeof structuredClone === "function") return structuredClone(nilai);
  return JSON.parse(JSON.stringify(nilai));
}

function normalisasiFilters(nilai) {
  const data = nilai && typeof nilai === "object" && !Array.isArray(nilai) ? nilai : {};
  const dasar = stateAwal.filters;

  return {
    q: typeof data.q === "string" ? data.q : dasar.q,
    kota: typeof data.kota === "string" ? data.kota : dasar.kota,
    kategori: typeof data.kategori === "string" ? data.kategori : dasar.kategori,
    hargaMax: typeof data.hargaMax === "number" ? data.hargaMax : dasar.hargaMax,
    kapasitas: typeof data.kapasitas === "number" ? data.kapasitas : dasar.kapasitas,
    fasilitas: Array.isArray(data.fasilitas)
      ? data.fasilitas.filter((item) => typeof item === "string")
      : [...dasar.fasilitas],
    sort: typeof data.sort === "string" ? data.sort : dasar.sort,
  };
}

function normalisasiState(nilai) {
  const data = nilai && typeof nilai === "object" && !Array.isArray(nilai) ? nilai : {};

  return {
    favorites: Array.isArray(data.favorites)
      ? [...new Set(data.favorites.filter((id) => typeof id === "string"))]
      : [...stateAwal.favorites],
    bookings: Array.isArray(data.bookings) ? salin(data.bookings) : [...stateAwal.bookings],
    filters: normalisasiFilters(data.filters),
    draftBooking:
      data.draftBooking && typeof data.draftBooking === "object" && !Array.isArray(data.draftBooking)
        ? salin(data.draftBooking)
        : stateAwal.draftBooking,
    pesanKontak: Array.isArray(data.pesanKontak)
      ? salin(data.pesanKontak)
      : [...stateAwal.pesanKontak],
  };
}

function muatState() {
  try {
    const tersimpan = localStorage.getItem(KEY);
    if (!tersimpan) return normalisasiState(stateAwal);
    return normalisasiState(JSON.parse(tersimpan));
  } catch (error) {
    console.warn("State tidak bisa dimuat, mulai dari awal.", error);
    return normalisasiState(stateAwal);
  }
}

let state = muatState();

function simpanState(nilai) {
  try {
    localStorage.setItem(KEY, JSON.stringify(nilai));
  } catch (error) {
    console.warn("State tidak bisa disimpan ke Local Storage.", error);
  }
}

export function getState() {
  return state;
}

export function setState(patch) {
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    throw new TypeError("setState butuh object patch, mis. setState({ favorites: ['v01'] })");
  }

  state = { ...state, ...patch };
  simpanState(state);
  pendengar.forEach((fn) => fn(state));
  return state;
}

export function subscribe(fn) {
  if (typeof fn !== "function") throw new TypeError("subscribe butuh fungsi");
  pendengar.add(fn);
  return () => pendengar.delete(fn);
}
