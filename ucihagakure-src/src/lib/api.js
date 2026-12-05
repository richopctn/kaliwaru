const RAW_BASE =
  import.meta.env.VITE_WAJIK_API_URL || "https://ucihagakure-api.vercel.app";

export const API_BASE = String(RAW_BASE).replace(/\/+$/, "");

const cache = new Map();
const DEFAULT_TTL = 60_000;

async function request(path, { ttl = DEFAULT_TTL } = {}) {
  const url = `${API_BASE}${path}`;
  const cached = cache.get(url);
  if (cached && cached.expires > Date.now()) return cached.data;

  let res;
  try {
    res = await fetch(url, { headers: { Accept: "application/json" } });
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke wajik-anime-api. Periksa koneksi internet kamu.",
    );
  }

  const text = await res.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(
      `API mengembalikan respons tidak valid (HTTP ${res.status}). Coba lagi beberapa saat.`,
    );
  }

  if (!res.ok || (payload?.statusCode && payload.statusCode >= 400)) {
    throw new Error(
      payload?.statusMessage === "Forbidden"
        ? "Sumber sedang memblokir permintaan (403). Coba lagi nanti atau gunakan judul lain."
        : payload?.message || `Permintaan gagal (HTTP ${res.status}).`,
    );
  }

  cache.set(url, { data: payload.data, expires: Date.now() + ttl });
  return payload.data;
}

/** Halaman utama: populer hari ini + rilis terbaru */
export function getHome() {
  return request("/oploverz/home");
}

/** Jadwal rilis per hari */
export function getSchedule() {
  return request("/oploverz/schedule", { ttl: 5 * 60_000 });
}

/** Detail anime berdasarkan slug */
export function getAnime(slug) {
  return request(`/oploverz/anime/${encodeURIComponent(slug)}`);
}

/** Detail episode berdasarkan slug episode */
export function getEpisode(slug) {
  return request(`/oploverz/episode/${encodeURIComponent(slug)}`);
}

/** Pencarian anime */
export function searchAnime(query) {
  return request(`/oploverz/search?q=${encodeURIComponent(query)}`, {
    ttl: 30_000,
  });
}

/** Daftar semua anime (A-Z) */
export function getDirectory() {
  return request("/oploverz/anime", { ttl: 30 * 60_000 });
}

/** Update batch download terbaru (Kusonime) */
export function getBatchHome(page = 1) {
  return request(`/kusonime/home?page=${page}`, { ttl: 10 * 60_000 });
}

/** Pencarian batch download (Kusonime) */
export function searchBatch(query) {
  return request(`/kusonime/search?q=${encodeURIComponent(query)}`, {
    ttl: 5 * 60_000,
  });
}

/** Detail batch + link download (Kusonime) */
export function getBatch(slug) {
  return request(`/kusonime/anime/${encodeURIComponent(slug)}`, {
    ttl: 6 * 60 * 60_000,
  });
}
