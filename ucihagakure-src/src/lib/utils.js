export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/** Ambil slug episode dari URL oploverz, mis. .../solo-leveling-episode-01-.../ */
export function episodeSlugFromHref(href = "") {
  try {
    const path = new URL(href).pathname;
    return path.replace(/^\/|\/$/g, "");
  } catch {
    return String(href).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/|\/$/g, "");
  }
}

/** Ubah judul episode menjadi judul seri yang enak dibaca */
export function seriesTitleFromEpisode(title = "") {
  return String(title)
    .replace(/\s*[-–—]?\s*Episode\s+\d+.*$/i, "")
    .replace(/\s*Subtitle\s+Indonesia.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function cleanTitle(title = "") {
  return String(title).replace(/\s+/g, " ").trim();
}

export function formatScore(score) {
  const value = String(score || "").trim();
  if (!value) return null;
  const num = Number(value.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return num.toFixed(2).replace(/\.?0+$/, "");
}

export function padEpisode(value) {
  const num = parseInt(String(value || "").replace(/\D/g, ""), 10);
  return Number.isFinite(num) ? String(num) : String(value || "");
}

/** "Ep 09" / "Episode 09" / "09" -> "09" */
export function normalizeEpisode(value) {
  return String(value || "")
    .replace(/^\s*(episode|ep)\.?\s*/i, "")
    .trim();
}

const CONTINUE_KEY = "ucihagakure:continue";

export function getContinueWatching() {
  try {
    const raw = localStorage.getItem(CONTINUE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveContinueWatching(entry) {
  try {
    localStorage.setItem(CONTINUE_KEY, JSON.stringify(entry));
  } catch {
    /* storage penuh / private mode */
  }
}

export function clearContinueWatching() {
  try {
    localStorage.removeItem(CONTINUE_KEY);
  } catch {
    /* noop */
  }
}
