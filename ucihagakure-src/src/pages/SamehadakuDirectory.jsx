import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3, Flame } from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { EmptyPanel, ErrorPanel } from "../components/States";
import { getSamehadakuAnimeList } from "../lib/api";
import { cleanTitle } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

function AnimeCardMini({ item }) {
  return (
    <Link to={`/samehadaku/anime/${item.slug}`} className="group card card-hover block overflow-hidden">
      <div className="relative aspect-[2/3] overflow-hidden bg-panel">
        <Poster src={item.poster} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80" />
        {item.type ? <span className="badge absolute left-2 top-2">{item.type}</span> : null}
        {item.episode ? <span className="absolute bottom-2 right-2 rounded-md bg-ink/85 px-2 py-0.5 text-[11px] font-bold text-white">Eps {item.episode}</span> : null}
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-white transition group-hover:text-brand">{cleanTitle(item.title)}</h3>
        {item.status ? <p className="mt-1 text-[11px] text-muted">{item.status}</p> : null}
      </div>
    </Link>
  );
}

export default function SamehadakuDirectory() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState(null);
  const { data, loading, error, refresh } = useAsync(() => getSamehadakuAnimeList(page, status), [page, status]);
  const list = data?.animeList || [];
  const pagination = data || {};

  return (
    <div className="container-page space-y-6 pt-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="badge border-brand-2/40 bg-brand-2/10 text-brand-2"><Flame className="h-3.5 w-3.5" /> Samehadaku</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Daftar Anime Samehadaku</h1>
          <p className="mt-1 text-sm text-muted">Katalog lengkap dari sumber Samehadaku.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[["Semua", null], ["Ongoing", "ongoing"], ["Completed", "completed"]].map(([label, value]) => (
            <button key={label} type="button" onClick={() => { setStatus(value); setPage(1); }}
              className={status === value ? "btn btn-primary" : "btn btn-ghost"}>{label}</button>
          ))}
        </div>
      </div>

      {loading ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">{Array.from({ length: 18 }).map((_, i) => (<div key={i} className="skeleton aspect-[2/3] w-full" />))}</div> : null}
      {error ? <ErrorPanel error={error} onRetry={refresh} /> : null}
      {!loading && !error && list.length === 0 ? <EmptyPanel title="Tidak ada anime" description="Coba halaman atau filter lain." /> : null}

      {!loading && !error && list.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {list.map((item) => (<AnimeCardMini key={item.slug} item={item} />))}
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={!pagination.hasPrevPage} className="btn btn-ghost disabled:opacity-40">Sebelumnya</button>
            <span className="text-sm text-muted">Halaman {pagination.currentPage || page}</span>
            <button type="button" onClick={() => setPage((p) => p + 1)} disabled={!pagination.hasNextPage} className="btn btn-ghost disabled:opacity-40">Selanjutnya</button>
          </div>
        </>
      ) : null}
    </div>
  );
}
