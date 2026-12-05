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

/** Ambil slug post Kusonime dari URL, mis. .../solo-leveling-batch/ -> solo-leveling-batch */
export function batchSlugFromUrl(url = "") {
  try {
    const path = new URL(url).pathname;
    const segments = path.replace(/^\/|\/$/g, "").split("/");
    return segments[segments.length - 1] || "";
  } catch {
    return String(url).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/|\/$/g, "");
  }
}

const MATCH_STOPWORDS = new Set([
  "batch",
  "subtitle",
  "indonesia",
  "sub",
  "indo",
  "bd",
  "tv",
  "movie",
  "ova",
  "ona",
  "special",
  "complete",
  "end",
  "season",
  "part",
  "the",
  "no",
  "to",
  "wa",
  "ga",
  "wo",
  "ni",
  "de",
  "vs",
]);

function matchTokens(input = "") {
  return String(input)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((token) => token && !MATCH_STOPWORDS.has(token) && !/^\d+$/.test(token));
}

/** Skor kecocokan judul (0..1.5) untuk mencocokkan anime dengan batch Kusonime */
export function titleMatchScore(query, title) {
  const queryTokenList = matchTokens(query);
  const titleTokenSet = new Set(matchTokens(title));

  if (!queryTokenList.length || !titleTokenSet.size) return 0;

  const hitCount = queryTokenList.filter((token) => titleTokenSet.has(token)).length;
  const fullMatch = queryTokenList.every((token) => titleTokenSet.has(token));

  return hitCount / queryTokenList.length + (fullMatch ? 0.5 : 0);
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

/** Ambil slug seri anime dari URL, mis. .../anime/solo-leveling/ -> solo-leveling */
export function animeSlugFromHref(href = "") {
  try {
    const segments = new URL(href).pathname.replace(/^\/|\/$/g, "").split("/").filter(Boolean);
    const animeIndex = segments.indexOf("anime");
    if (animeIndex >= 0 && segments[animeIndex + 1]) return segments[animeIndex + 1];
    return segments[segments.length - 1] || "";
  } catch {
    const clean = String(href).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/|\/$/g, "");
    const segments = clean.split("/").filter(Boolean);
    const animeIndex = segments.indexOf("anime");
    if (animeIndex >= 0 && segments[animeIndex + 1]) return segments[animeIndex + 1];
    return segments[segments.length - 1] || "";
  }
}

/** Arahkan link Oploverz ke route yang benar: /anime/<slug> atau /watch/<episode-slug> */
export function animeOrEpisodeRoute(href = "") {
  try {
    const segments = new URL(href).pathname.replace(/^\/|\/$/g, "").split("/").filter(Boolean);
    const animeIndex = segments.indexOf("anime");
    if (animeIndex >= 0 && segments[animeIndex + 1]) return `/anime/${segments[animeIndex + 1]}`;
    const slug = segments[segments.length - 1] || "";
    return slug ? `/watch/${slug}` : "";
  } catch {
    const clean = String(href).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/|\/$/g, "");
    const segments = clean.split("/").filter(Boolean);
    const animeIndex = segments.indexOf("anime");
    if (animeIndex >= 0 && segments[animeIndex + 1]) return `/anime/${segments[animeIndex + 1]}`;
    const slug = segments[segments.length - 1] || "";
    return slug ? `/watch/${slug}` : "";
  }
}
