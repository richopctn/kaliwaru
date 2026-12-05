import { Link } from "react-router-dom";
import { Clock3, Flame } from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { EmptyPanel, ErrorPanel } from "../components/States";
import { getSamehadakuSchedule } from "../lib/api";
import { cleanTitle, samehadakuEpisodeSlug, samehadakuSlugFromUrl } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

export default function SamehadakuSchedule() {
  const { data, loading, error, refresh } = useAsync(getSamehadakuSchedule, []);
  const scheduleList = data?.scheduleList || [];

  return (
    <div className="container-page space-y-6 pt-8">
      <div>
        <span className="badge border-brand-2/40 bg-brand-2/10 text-brand-2"><Flame className="h-3.5 w-3.5" /> Samehadaku</span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Jadwal Rilis Anime</h1>
        <p className="mt-1 text-sm text-muted">Perkiraan hari rilis anime yang masih tayang (WIB).</p>
      </div>

      {loading ? <div className="space-y-4">{Array.from({ length: 4 }).map((_, i) => (<div key={i} className="skeleton h-28 w-full rounded-xl" />))}</div> : null}
      {error ? <ErrorPanel error={error} onRetry={refresh} /> : null}
      {!loading && !error && scheduleList.length === 0 ? <EmptyPanel title="Jadwal tidak tersedia" /> : null}

      {!loading && !error ? (
        <div className="space-y-6">
          {scheduleList.map((day, dayIndex) => (
            <section key={day.day || dayIndex}>
              <h2 className="mb-3 font-display text-lg font-extrabold text-brand">{day.day}</h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {day.animeList.map((item) => {
                  const slug = item.slug;
                  const epSlug = item.url?.includes("/nonton/") ? samehadakuEpisodeSlug(item.url) : null;
                  const inner = (
                    <>
                      <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-panel">
                        <Poster src={item.poster} alt={item.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-1 font-display text-sm font-bold text-white">{cleanTitle(item.title)}</h3>
                        <p className="mt-1 flex items-center gap-2 text-[11px] text-muted">
                          {item.time ? <span className="flex items-center gap-1"><Clock3 className="h-3 w-3" /> {item.time} WIB</span> : null}
                          <span className="font-semibold text-brand-3">Episode {item.episode}</span>
                        </p>
                      </div>
                    </>
                  );
                  return epSlug ? (
                    <Link key={item.url} to={`/samehadaku/watch/${epSlug}`} className="card card-hover flex items-center gap-3 p-3">{inner}</Link>
                  ) : (
                    <Link key={item.url} to={`/samehadaku/anime/${slug}`} className="card card-hover flex items-center gap-3 p-3">{inner}</Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}
