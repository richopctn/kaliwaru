import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Download,
  ExternalLink,
  Info,
  ListVideo,
  MonitorPlay,
  Play,
  Star,
} from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { ErrorPanel, EmptyPanel } from "../components/States";
import { getAnime, getEpisode } from "../lib/api";
import {
  cleanTitle,
  episodeSlugFromHref,
  formatScore,
  padEpisode,
  saveContinueWatching,
} from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

function DownloadList({ downloads = [] }) {
  if (!downloads.length) return null;
  return (
    <section>
      <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
        <Download className="h-5 w-5 text-brand" /> Download
      </h2>
      <div className="mt-3 space-y-2">
        {downloads.map((format) => (
          <details key={format.title} className="card group overflow-hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-bold uppercase tracking-wide">
              <span>{format.title}</span>
              <span className="text-xs font-semibold text-muted">
                {format.qualityList?.length || 0} kualitas
              </span>
            </summary>
            <div className="space-y-3 border-t border-line/70 p-4">
              {(format.qualityList || []).map((quality) => (
                <div key={quality.title}>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand">
                    {quality.title}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(quality.urlList || []).map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2.5 py-1.5 text-xs font-semibold text-white/80 transition hover:border-brand/60 hover:text-white"
                      >
                        {link.title} <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Watch() {
  const { slug } = useParams();
  const episodeRequest = useAsync(() => getEpisode(slug), [slug]);
  const episode = episodeRequest.data?.details;
  const seriesSlug = episode?.seriesSlug;

  const seriesRequest = useAsync(
    () => (seriesSlug ? getAnime(seriesSlug) : Promise.resolve(null)),
    [seriesSlug],
  );
  const series = seriesRequest.data?.details;

  const [frameLoaded, setFrameLoaded] = useState(false);
  const [frameError, setFrameError] = useState(false);

  const episodes = useMemo(
    () =>
      [...(series?.episodeList || [])].sort(
        (a, b) => parseInt(a.episode, 10) - parseInt(b.episode, 10),
      ),
    [series],
  );

  useEffect(() => {
    if (!episode || !series) return;
    saveContinueWatching({
      slug,
      title: episode.title,
      episodeNumber: padEpisode(episode.episodeNumber),
      seriesName: cleanTitle(series.title || episode.seriesName),
      poster: series.poster,
      seriesSlug: episode.seriesSlug,
    });
  }, [episode, series, slug]);

  useEffect(() => {
    setFrameLoaded(false);
    setFrameError(false);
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
        <ErrorPanel
          error={episodeRequest.error || new Error("Episode tidak ditemukan.")}
          onRetry={episodeRequest.refresh}
          title="Gagal memuat episode"
        />
        <div className="mt-4 text-center">
          <Link to="/" className="btn btn-ghost">
            <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  const prevSlug = episode.prevEpisode?.href
    ? episodeSlugFromHref(episode.prevEpisode.href)
    : null;
  const nextSlug = episode.nextEpisode?.href
    ? episodeSlugFromHref(episode.nextEpisode.href)
    : null;
  const rating = formatScore(series?.rating);

  return (
    <div className="container-page space-y-6 pt-6">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link to="/" className="transition hover:text-white">
          Beranda
        </Link>
        <span>/</span>
        {episode.seriesSlug ? (
          <>
            <Link
              to={`/anime/${episode.seriesSlug}`}
              className="line-clamp-1 transition hover:text-white"
            >
              {cleanTitle(episode.seriesName)}
            </Link>
            <span>/</span>
          </>
        ) : null}
        <span className="text-white">Episode {padEpisode(episode.episodeNumber)}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-black shadow-2xl shadow-black/50">
            <div className="aspect-video w-full">
              {episode.streamingUrl ? (
                <>
                  {!frameLoaded && !frameError ? (
                    <div className="absolute inset-0 z-10 grid place-items-center bg-ink">
                      <div className="flex flex-col items-center gap-3 text-muted">
                        <span className="grid h-12 w-12 animate-pulse place-items-center rounded-full brand-gradient">
                          <Play className="h-5 w-5 fill-white" />
                        </span>
                        <p className="text-sm">Memuat pemutar video…</p>
                      </div>
                    </div>
                  ) : null}
                  <iframe
                    key={episode.streamingUrl}
                    src={episode.streamingUrl}
                    title={episode.title}
                    className="h-full w-full"
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setFrameLoaded(true)}
                    onError={() => setFrameError(true)}
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
                  />
                </>
              ) : (
                <div className="grid h-full place-items-center p-6">
                  <EmptyPanel
                    icon={<MonitorPlay className="h-5 w-5" />}
                    title="Tautan video tidak tersedia"
                    description="Sumber tidak menyediakan tautan streaming untuk episode ini."
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {prevSlug ? (
              <Link to={`/watch/${prevSlug}`} className="btn btn-ghost">
                <ChevronLeft className="h-4 w-4" /> Sebelumnya
              </Link>
            ) : (
              <button className="btn btn-ghost opacity-40" disabled>
                <ChevronLeft className="h-4 w-4" /> Sebelumnya
              </button>
            )}
            {episode.seriesSlug ? (
              <Link to={`/anime/${episode.seriesSlug}`} className="btn btn-ghost">
                <ListVideo className="h-4 w-4" /> Semua episode
              </Link>
            ) : null}
            {nextSlug ? (
              <Link to={`/watch/${nextSlug}`} className="btn btn-primary ml-auto">
                Selanjutnya <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>

          <div className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge border-brand/40 bg-brand/10 text-brand">
                Episode {padEpisode(episode.episodeNumber)}
              </span>
              {episode.releasedOn ? (
                <span className="badge">{episode.releasedOn}</span>
              ) : null}
              {rating ? (
                <span className="badge text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-300" /> {rating}
                </span>
              ) : null}
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight md:text-3xl">
              {cleanTitle(episode.title)}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {cleanTitle(episode.seriesName)} • Subtitle Indonesia
            </p>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-line/70 pt-4">
              {episode.streamingUrl ? (
                <a
                  href={episode.streamingUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Buka video di tab baru
                </a>
              ) : null}
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Info className="h-3.5 w-3.5" /> Jika video tidak muncul, coba
                matikan pemblokir iklan atau buka di tab baru.
              </span>
            </div>
          </div>

          <DownloadList downloads={episode.download} />
        </div>

        <aside className="space-y-4">
          <div className="card p-4">
            <div className="flex gap-3">
              <Poster
                src={series?.poster}
                alt={episode.seriesName}
                className="h-28 w-20 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <h2 className="line-clamp-2 font-display text-base font-bold">
                  {cleanTitle(series?.title || episode.seriesName)}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {[series?.type, series?.status, series?.season]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {episode.seriesSlug ? (
                  <Link
                    to={`/anime/${episode.seriesSlug}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-2"
                  >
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
                <div className="space-y-2 p-2">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="skeleton h-10 w-full" />
                  ))}
                </div>
              ) : episodes.length ? (
                <div className="space-y-1">
                  {episodes.map((item) => {
                    const itemSlug = episodeSlugFromHref(item.href);
                    const isActive = itemSlug === slug;
                    return (
                      <Link
                        key={itemSlug}
                        to={`/watch/${itemSlug}`}
                        className={
                          isActive
                            ? "flex items-center gap-2 rounded-lg brand-gradient px-3 py-2 text-sm font-bold text-white"
                            : "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-panel hover:text-white"
                        }
                      >
                        <span
                          className={
                            isActive
                              ? "grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/20 text-[10px] font-extrabold"
                              : "grid h-6 w-6 shrink-0 place-items-center rounded-md bg-panel-2 text-[10px] font-extrabold text-brand"
                          }
                        >
                          {padEpisode(item.episode).padStart(2, "0")}
                        </span>
                        <span className="line-clamp-1">
                          Episode {padEpisode(item.episode)}
                        </span>
                        {isActive ? (
                          <Play className="ml-auto h-3.5 w-3.5 fill-white" />
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <p className="p-3 text-sm text-muted">
                  Daftar episode tidak tersedia.
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
