import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronLeft, ListVideo, MonitorPlay, Play, ShieldCheck } from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { EmptyPanel, ErrorPanel } from "../components/States";
import { getSamehadakuAnime, getSamehadakuEpisode, samehadakuPlayerUrl } from "../lib/api";
import { cleanTitle, samehadakuEpisodeSlug, samehadakuSlugFromUrl } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

export default function SamehadakuWatch() {
  const { slug } = useParams();
  const episodeRequest = useAsync(() => getSamehadakuEpisode(slug), [slug]);
  const episode = episodeRequest.data?.details;

  const seriesSlug = episode?.seriesSlug;
  const seriesRequest = useAsync(
    () => (seriesSlug ? getSamehadakuAnime(seriesSlug) : Promise.resolve(null)),
    [seriesSlug],
  );
  const series = seriesRequest.data?.details;

  const [frameLoaded, setFrameLoaded] = useState(false);

  useEffect(() => {
    setFrameLoaded(false);
  }, [slug]);

  if (episodeRequest.loading) {
    return (
      <div className="container-page space-y-4 pt-8">
        <div className="skeleton h-5 w-52" />
        <div className="skeleton aspect-video w-full rounded-2xl" />
        <div className="skeleton h-8 w-2/3" />
      </div>
    );
  }

  if (episodeRequest.error || !episode) {
    return (
      <div className="container-page pt-10">
        <ErrorPanel error={episodeRequest.error || new Error("Episode tidak ditemukan.")} onRetry={episodeRequest.refresh} title="Gagal memuat episode" />
        <div className="mt-4 text-center">
          <Link to="/samehadaku" className="btn btn-ghost"><ArrowLeft className="h-4 w-4" /> Kembali</Link>
        </div>
      </div>
    );
  }

  const prevSlug = episode.prevEpisode?.url ? samehadakuEpisodeSlug(episode.prevEpisode.url) : null;
  const nextSlug = episode.nextEpisode?.url ? samehadakuEpisodeSlug(episode.nextEpisode.url) : null;
  const playerSrc = episode.streamingUrl ? samehadakuPlayerUrl(episode.streamingUrl) : null;
  const episodes = series?.episodeList || [];

  return (
    <div className="container-page space-y-6 pt-6">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link to="/samehadaku" className="transition hover:text-white">Samehadaku</Link>
        <span>/</span>
        {episode.seriesSlug ? (
          <>
            <Link to={`/samehadaku/anime/${episode.seriesSlug}`} className="line-clamp-1 transition hover:text-white">{cleanTitle(episode.seriesName)}</Link>
            <span>/</span>
          </>
        ) : null}
        <span className="text-white">Episode {episode.episodeNumber || ""}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-black shadow-2xl shadow-black/50">
            <div className="aspect-video w-full">
              {playerSrc ? (
                <>
                  {!frameLoaded ? (
                    <div className="absolute inset-0 z-10 grid place-items-center bg-ink">
                      <div className="flex flex-col items-center gap-3 text-muted">
                        <span className="grid h-12 w-12 animate-pulse place-items-center rounded-full brand-gradient"><Play className="h-5 w-5 fill-white" /></span>
                        <p className="text-sm">Memuat pemutar…</p>
                      </div>
                    </div>
                  ) : null}
                  <iframe
                    key={playerSrc}
                    src={playerSrc}
                    title={episode.title}
                    className="h-full w-full"
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="origin"
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
                    onLoad={() => setFrameLoaded(true)}
                  />
                </>
              ) : (
                <div className="grid h-full place-items-center p-6">
                  <EmptyPanel icon={<MonitorPlay className="h-5 w-5" />} title="Tautan video tidak tersedia" description="Sumber tidak menyediakan tautan streaming untuk episode ini." />
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {prevSlug ? (
              <Link to={`/samehadaku/watch/${prevSlug}`} className="btn btn-ghost"><ChevronLeft className="h-4 w-4" /> Sebelumnya</Link>
            ) : (
              <button className="btn btn-ghost opacity-40" disabled><ChevronLeft className="h-4 w-4" /> Sebelumnya</button>
            )}
            {episode.seriesSlug ? (
              <Link to={`/samehadaku/anime/${episode.seriesSlug}`} className="btn btn-ghost"><ListVideo className="h-4 w-4" /> Semua episode</Link>
            ) : null}
            {nextSlug ? (
              <Link to={`/samehadaku/watch/${nextSlug}`} className="btn btn-primary ml-auto">Selanjutnya <ArrowRight className="h-4 w-4" /></Link>
            ) : null}
          </div>

          <div className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge border-brand/40 bg-brand/10 text-brand">Episode {episode.episodeNumber || ""}</span>
              <span className="badge border-brand-2/40 bg-brand-2/10 text-brand-2"><ShieldCheck className="h-3.5 w-3.5" /> Tanpa iklan</span>
              {episode.releasedOn ? <span className="badge">{new Date(episode.releasedOn).toLocaleString("id-ID")}</span> : null}
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight md:text-3xl">{cleanTitle(episode.title)}</h1>
            <p className="mt-2 text-sm text-muted">{cleanTitle(episode.seriesName)} • Subtitle Indonesia</p>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
              Pemutar bersih: iklan pihak ketiga, popunder, dan redirect diblokir. Jika video tidak muncul, muat ulang halaman.
            </p>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-4">
            <div className="flex gap-3">
              <Poster src={series?.poster || episode.poster} alt={episode.seriesName} className="h-28 w-20 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0">
                <h2 className="line-clamp-2 font-display text-base font-bold">{cleanTitle(series?.title || episode.seriesName)}</h2>
                {episode.seriesSlug ? (
                  <Link to={`/samehadaku/anime/${episode.seriesSlug}`} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-2">
                    Detail anime <ArrowRight className="h-3 w-3" />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
              <h2 className="font-display text-sm font-bold">Daftar Episode</h2>
              <span className="text-xs text-muted">{episodes.length}</span>
            </div>
            <div className="max-h-[520px] overflow-y-auto p-2">
              {seriesRequest.loading ? (
                <div className="space-y-2 p-2">{Array.from({ length: 8 }).map((_, i) => (<div key={i} className="skeleton h-10 w-full" />))}</div>
              ) : episodes.length ? (
                <div className="space-y-1">
                  {episodes.map((item) => {
                    const itemSlug = samehadakuEpisodeSlug(item.url);
                    const isActive = itemSlug === slug;
                    return (
                      <Link key={itemSlug} to={`/samehadaku/watch/${itemSlug}`} className={isActive ? "flex items-center gap-2 rounded-lg brand-gradient px-3 py-2 text-sm font-bold text-white" : "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-panel hover:text-white"}>
                        <span className={isActive ? "grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/20 text-[10px] font-extrabold" : "grid h-6 w-6 shrink-0 place-items-center rounded-md bg-panel-2 text-[10px] font-extrabold text-brand"}>
                          {String(item.episode || "").padStart(2, "0") || "•"}
                        </span>
                        <span className="line-clamp-1">Episode {item.episode}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : <p className="p-3 text-sm text-muted">Daftar episode tidak tersedia.</p>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
