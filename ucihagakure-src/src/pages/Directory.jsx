import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Library, Search } from "lucide-react";
import { ErrorPanel } from "../components/States";
import { getDirectory } from "../lib/api";
import { cleanTitle } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

export default function Directory() {
  const { data, loading, error, refresh } = useAsync(getDirectory, []);
  const sections = data?.sectionList || [];
  const [letter, setLetter] = useState("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return sections
      .filter((section) => letter === "ALL" || section.letter === letter)
      .map((section) => ({
        ...section,
        animeList: term
          ? section.animeList.filter((anime) =>
              anime.title.toLowerCase().includes(term),
            )
          : section.animeList,
      }))
      .filter((section) => section.animeList.length > 0);
  }, [sections, letter, query]);

  const total = sections.reduce((sum, section) => sum + section.animeList.length, 0);
  const shown = filtered.reduce((sum, section) => sum + section.animeList.length, 0);

  return (
    <div className="container-page space-y-6 pt-8">
      <div>
        <span className="badge border-brand/40 bg-brand/10 text-brand">
          <Library className="h-3.5 w-3.5" /> Katalog
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
          Semua Anime
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted md:text-base">
          {loading ? "Memuat katalog…" : `${total} judul anime tersedia`} — cari
          berdasarkan huruf awal atau kata kunci.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-line bg-panel/80 px-4 py-2.5 transition focus-within:border-brand/70">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter cepat berdasarkan judul…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
            aria-label="Filter judul anime"
          />
        </div>
        <span className="text-sm text-muted">{shown} ditampilkan</span>
      </div>

      {!loading && !error ? (
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setLetter("ALL")}
            className={
              letter === "ALL"
                ? "rounded-lg brand-gradient px-3 py-1.5 text-xs font-bold text-white"
                : "rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-white"
            }
          >
            Semua
          </button>
          {sections.map((section) => (
            <button
              key={section.letter}
              type="button"
              onClick={() => setLetter(section.letter)}
              className={
                letter === section.letter
                  ? "rounded-lg brand-gradient px-3 py-1.5 text-xs font-bold text-white"
                  : "rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-white"
              }
            >
              {section.letter}
            </button>
          ))}
        </div>
      ) : null}

      {loading ? (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 18 }).map((_, index) => (
            <div key={index} className="skeleton h-12 w-full" />
          ))}
        </div>
      ) : error ? (
        <ErrorPanel error={error} onRetry={refresh} title="Katalog gagal dimuat" />
      ) : (
        <div className="space-y-8">
          {filtered.map((section) => (
            <section key={section.letter}>
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg brand-gradient font-display text-sm font-extrabold text-white">
                  {section.letter}
                </span>
                <span className="text-sm text-muted">
                  {section.animeList.length} judul
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {section.animeList.map((anime) => (
                  <Link
                    key={anime.slug}
                    to={`/anime/${anime.slug}`}
                    className="card card-hover flex items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <span className="line-clamp-1 text-sm font-medium text-white/85">
                      {cleanTitle(anime.title)}
                    </span>
                    <span className="text-xs text-muted">›</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {filtered.length === 0 ? (
            <p className="card p-6 text-sm text-muted">
              Tidak ada judul yang cocok dengan filter kamu.
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
