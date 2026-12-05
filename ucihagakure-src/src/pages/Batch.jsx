import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Download, Loader2, Search, Sparkles } from "lucide-react";
import BatchCard from "../components/BatchCard";
import { EmptyPanel, ErrorPanel, GridSkeleton } from "../components/States";
import { getBatchHome, searchBatch } from "../lib/api";

export default function Batch() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").trim();

  const [input, setInput] = useState(q);
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    setInput(q);
  }, [q]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    setPage(1);
    setHasMore(false);

    const load = q ? () => searchBatch(q) : () => getBatchHome(1);

    Promise.resolve()
      .then(load)
      .then((data) => {
        if (!alive) return;
        const postList = data?.postList || [];
        setList(postList);
        setHasMore(!q && postList.length >= 12);
        setLoading(false);
      })
      .catch((err) => {
        if (!alive) return;
        setError(err);
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [q]);

  async function loadMore() {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const data = await getBatchHome(page + 1);
      const postList = data?.postList || [];
      setList((prev) => [...prev, ...postList]);
      setPage((prev) => prev + 1);
      setHasMore(postList.length >= 12);
    } catch {
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const value = input.trim();
    setParams(value ? { q: value } : {});
  }

  return (
    <div className="container-page space-y-7 pt-8">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/40 p-6 md:p-9">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-3/15 blur-3xl" />
        <div className="relative">
          <span className="badge border-brand-3/40 bg-brand-3/10 text-brand-3">
            <Sparkles className="h-3.5 w-3.5" /> Batch Download
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Download anime <span className="brand-text">batch</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted md:text-base">
            Koleksi batch subtitle Indonesia dari Kusonime — pilihan 360p sampai
            1080p, Google Drive, Mega, Pixeldrain, dan host lainnya.
          </p>

          <form onSubmit={submit} className="mt-5 flex max-w-2xl gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-line bg-ink/70 px-4 py-3 transition focus-within:border-brand/70">
              <Search className="h-5 w-5 text-muted" />
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Cari judul batch…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted/70 md:text-base"
                aria-label="Cari batch anime"
              />
            </div>
            <button type="submit" className="btn btn-primary px-5">
              Cari
            </button>
          </form>
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">
            {q ? (
              <>
                Hasil batch untuk <span className="text-brand">“{q}”</span>
              </>
            ) : (
              "Batch terbaru"
            )}
          </h2>
          {!loading && !error ? (
            <span className="text-sm text-muted">{list.length} batch</span>
          ) : null}
        </div>

        {loading ? <GridSkeleton count={12} /> : null}

        {error ? (
          <ErrorPanel
            error={error}
            onRetry={() => setParams(q ? { q } : {})}
            title="Batch gagal dimuat"
          />
        ) : null}

        {!loading && !error && list.length === 0 ? (
          <EmptyPanel
            icon={<Search className="h-5 w-5" />}
            title="Tidak ada batch"
            description="Coba kata kunci lain. Kusonime memakai judul Jepang, jadi coba juga judul alternatifnya."
          />
        ) : null}

        {!loading && !error && list.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {list.map((item, index) => (
                <BatchCard key={`${item.slug}-${index}`} item={item} />
              ))}
            </div>

            {!q && hasMore ? (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="btn btn-ghost"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Memuat…
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" /> Muat lebih banyak
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </>
        ) : null}
      </div>

      <p className="pb-2 text-center text-xs leading-relaxed text-muted/70">
        Tautan download diarahkan ke host eksternal (Google Drive, Mega, Pixeldrain,
        dan lainnya). Kami tidak meng-host file apa pun.
      </p>
    </div>
  );
}
