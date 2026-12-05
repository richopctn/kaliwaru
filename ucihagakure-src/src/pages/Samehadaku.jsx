import { Link } from "react-router-dom";
import { CalendarDays, Flame, Star } from "lucide-react";
import { Poster } from "../components/AnimeCard";
import SectionHeader from "../components/SectionHeader";
import { ErrorPanel, GridSkeleton } from "../components/States";
import { getSamehadakuHome } from "../lib/api";
import { cleanTitle, samehadakuSlugFromUrl } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function Samehadaku() {
  const { data, loading, error, refresh } = useAsync(getSamehadakuHome, []);
  const topAiring = data?.topAiring || [];
  const latestEpisodes = data?.latestEpisodes || [];

  return (
    <div className="container-page space-y-8 pt-8">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/40 p-6 md:p-9">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-2/15 blur-3xl" />
        <div className="relative">
          <span className="badge border-brand-2/40 bg-brand-2/10 text-brand-2">
            <Flame className="h-3.5 w-3.5" /> Sumber Samehadaku
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Konten <span className="brand-text">Samehadaku</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted md:text-base">
            Rilis terbaru, top 10 mingguan, jadwal, dan katalog lengkap dari sumber
            Samehadaku — diputar tanpa iklan lewat pemutar bersih kami.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/samehadaku/directory" className="btn btn-primary">Semua Anime</Link>
            <Link to="/samehadaku/schedule" className="btn btn-ghost">Jadwal Rilis</Link>
            <Link to="/search?q=&source=samehadaku" className="btn btn-ghost">Cari di Samehadaku</Link>
          </div>
        </div>
      </div>

      {error ? <ErrorPanel error={error} onRetry={refresh} /> : null}

      <section>
        <SectionHeader title="Top 10 Minggu Ini" href="/samehadaku/directory" />
        {loading ? <GridSkeleton count={5} className="md:grid-cols-4 lg:grid-cols-5" /> : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {topAiring.map((item) => (
              <Link key={item.slug} to={`/samehadaku/anime/${item.slug}`} className="group card card-hover block overflow-hidden">
                <div className="relative aspect-[2/3] overflow-hidden bg-panel">
                  <Poster src={item.poster} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80" />
                  {item.rating ? (
                    <span className="badge absolute left-2 top-2 border-amber-400/40 bg-ink/80 text-amber-300">
                      <Star className="h-3 w-3 fill-amber-300" /> {String(item.rating).replace(/\s*\/\s*10/, "")}
                    </span>
                  ) : null}
                </div>
                <div className="p-3">
                  <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-white transition group-hover:text-brand">
                    {cleanTitle(item.title)}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeader title="Episode Terbaru" href="/samehadaku/directory" />
        {loading ? <GridSkeleton count={6} /> : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {latestEpisodes.slice(0, 9).map((item) => {
              const slug = samehadakuSlugFromUrl(item.url);
              const seriesSlug = samehadakuSlugFromUrl(item.url.replace(/\/nonton\//, "/anime/"));
              const date = formatDate(item.releasedOn);
              return (
                <Link key={item.url} to={`/samehadaku/watch/${slug}`} className="group card card-hover flex gap-3 overflow-hidden p-3">
                  <div className="relative aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-lg bg-panel">
                    <Poster src={item.poster} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-white transition group-hover:text-brand">
                      {cleanTitle(item.seriesName || item.title)}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-brand-3">Episode {item.episode}</p>
                    {date ? (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-muted">
                        <CalendarDays className="h-3 w-3" /> {date}
                      </p>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
