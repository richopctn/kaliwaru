import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Download, Search as SearchIcon, Sparkles } from "lucide-react";
import AnimeCard from "../components/AnimeCard";
import BatchCard from "../components/BatchCard";
import { EmptyPanel, ErrorPanel, GridSkeleton } from "../components/States";
import { searchAnime, searchBatch } from "../lib/api";
import { useAsync } from "../hooks/useAsync";

const SUGGESTIONS = [
  "One Piece",
  "Solo Leveling",
  "Jujutsu Kaisen",
  "Spy x Family",
  "Blue Lock",
  "Shangri-La Frontier",
];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").trim();
  const [input, setInput] = useState(q);

  useEffect(() => {
    setInput(q);
  }, [q]);

  const result = useAsync(
    () => (q ? searchAnime(q) : Promise.resolve({ animeList: [] })),
    [q],
  );

  const batchResult = useAsync(
    () => (q ? searchBatch(q) : Promise.resolve({ postList: [] })),
    [q],
  );

  const list = result.data?.animeList || [];
  const batchList = (batchResult.data?.postList || []).slice(0, 6);

  function submit(event) {
    event.preventDefault();
    const value = input.trim();
    if (value) setParams({ q: value });
  }

  return (
    <div className="container-page space-y-7 pt-8">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/40 p-6 md:p-9">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative">
          <span className="badge border-brand/40 bg-brand/10 text-brand">
            <Sparkles className="h-3.5 w-3.5" /> Pencarian
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Cari anime favoritmu
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted md:text-base">
            Ketik judul anime — kami akan mencarikannya di katalog Oploverz
            melalui wajik-anime-api.
          </p>

          <form onSubmit={submit} className="mt-5 flex max-w-2xl gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-line bg-ink/70 px-4 py-3 transition focus-within:border-brand/70">
              <SearchIcon className="h-5 w-5 text-muted" />
              <input
                autoFocus
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Contoh: Solo Leveling"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted/70 md:text-base"
                aria-label="Kata kunci pencarian"
              />
            </div>
            <button type="submit" className="btn btn-primary px-5">
              Cari
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Populer:
            </span>
            {SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setParams({ q: item })}
                className="rounded-full border border-line bg-panel px-3 py-1 text-xs font-semibold text-muted transition hover:border-brand/60 hover:text-white"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {q ? (
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">
              Hasil untuk <span className="text-brand">“{q}”</span>
            </h2>
            {!result.loading && !result.error ? (
              <span className="text-sm text-muted">{list.length} anime</span>
            ) : null}
          </div>

          {result.loading ? <GridSkeleton count={10} /> : null}
          {result.error ? (
            <ErrorPanel
              error={result.error}
              onRetry={result.refresh}
              title="Pencarian gagal"
            />
          ) : null}
          {!result.loading && !result.error && list.length === 0 ? (
            <EmptyPanel
              icon={<SearchIcon className="h-5 w-5" />}
              title="Tidak ada hasil"
              description="Coba kata kunci lain, gunakan judul bahasa Inggris, atau periksa ejaan."
            />
          ) : null}
          {!result.loading && !result.error && list.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {list.map((item) => (
                <AnimeCard
                  key={item.slug}
                  to={`/anime/${item.slug}`}
                  title={item.title}
                  poster={item.poster}
                  type={item.type}
                  status={item.status}
                  genres={item.genres}
                />
              ))}
            </div>
          ) : null}

          {batchResult.loading ? (
            <div className="mt-8">
              <div className="skeleton h-6 w-40" />
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="skeleton aspect-[2/3] w-full" />
                ))}
              </div>
            </div>
          ) : null}

          {!batchResult.loading && batchList.length > 0 ? (
            <div className="mt-9">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Download className="h-4 w-4 text-brand-3" /> Batch Download
                </h2>
                <Link
                  to={`/batch?q=${encodeURIComponent(q)}`}
                  className="text-sm font-semibold text-brand transition hover:text-brand-2"
                >
                  Lihat semua
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {batchList.map((item) => (
                  <BatchCard key={item.slug} item={item} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <EmptyPanel
          icon={<SearchIcon className="h-5 w-5" />}
          title="Mulai mencari"
          description="Masukkan judul anime di atas untuk melihat hasil pencarian."
        />
      )}
    </div>
  );
}