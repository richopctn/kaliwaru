import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  Clock3,
  Download,
  Film,
  Layers,
  Play,
  Star,
  Tv,
  UserRound,
} from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { ErrorPanel } from "../components/States";
import { getAnime, searchBatch } from "../lib/api";
import {
  batchSlugFromUrl,
  cleanTitle,
  episodeSlugFromHref,
  formatScore,
  padEpisode,
} from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

function InfoRow({ icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2.5 text-sm">
      <span className="mt-0.5 text-brand">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        <p className="mt-0.5 break-words font-medium text-white/90">{value}</p>
      </div>
    </div>
  );
}

function RelatedBatches({ title }) {
  const query = cleanTitle(title);
  const { data, loading } = useAsync(
    () => (query ? searchBatch(query) : Promise.resolve({ postList: [] })),
    [query],
  );
  const list = (data?.postList || []).slice(0, 3);

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-base font-bold">
          <Download className="h-4 w-4 text-brand" /> Batch Download
        </h2>
        {query ? (
          <Link
            to={`/batch?q=${encodeURIComponent(query)}`}
            className="text-xs font-semibold text-brand transition hover:text-brand-2"
          >
            Cari
          </Link>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-3 space-y-2">
          <div className="skeleton h-12 w-full" />
          <div className="skeleton h-12 w-full" />
        </div>
      ) : list.length ? (
        <div className="mt-3 space-y-2">
          {list.map((item) => {
            const slug = batchSlugFromUrl(item.url);
            return (
              <Link
                key={slug}
                to={`/batch/${slug}`}
                className="flex items-start gap-2 rounded-xl border border-line/60 bg-ink/40 p-2.5 transition hover:border-brand/60"
              >
                <Download className="mt-0.5 h-4 w-4 shrink-0 text-brand-3" />
                <span className="min-w-0">
                  <span className="line-clamp-2 block text-xs font-semibold leading-snug text-white/90">
                    {cleanTitle(item.title)}
                  </span>
                  {item.date ? (
                    <span className="mt-1 block text-[10px] text-muted">
                      {new Date(item.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  ) : null}
                </span>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Belum ada batch untuk judul ini.{" "}
          <Link to="/batch" className="font-semibold text-brand hover:text-brand-2">
            Jelajahi batch
          </Link>
          .
        </p>
      )}
    </div>
  );
}

export default function Anime() {
  const { slug } = useParams();
  const { data, loading, error, refresh } = useAsync(() => getAnime(slug), [slug]);
  const details = data?.details;

  if (loading) {
    return (
      <div className="container-page space-y-5 pt-8">
        <div className="skeleton h-5 w-40" />
        <div className="card overflow-hidden">
          <div className="flex flex-col gap-6 p-5 md:flex-row md:p-8">
            <div className="skeleton aspect-[2/3] w-40 shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="skeleton h-9 w-3/4" />
              <div className="skeleton h-4 w-1/2" />
              <div className="skeleton h-24 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="container-page pt-10">
        <ErrorPanel
          error={error || new Error("Anime tidak ditemukan.")}
          onRetry={refresh}
          title="Gagal memuat detail anime"
        />
        <div className="mt-4 text-center">
          <Link to="/" className="btn btn-ghost">
            <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  const episodes = [...(details.episodeList || [])].sort(
    (a, b) => parseInt(a.episode, 10) - parseInt(b.episode, 10),
  );
  const firstEpisode = episodes[0];
  const rating = formatScore(details.rating);
  const synopsis = details.synopsis?.paragraphList || [];

  return (
    <div className="pb-4">
      <div className="relative overflow-hidden border-b border-line/70">
        <div className="absolute inset-0">
          <Poster
            src={details.poster}
            alt={details.title}
            className="h-full w-full scale-105 object-cover object-top opacity-25 blur-md"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        </div>

        <div className="container-page relative py-7 md:py-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Beranda
          </Link>

          <div className="mt-5 flex flex-col gap-6 md:flex-row md:gap-8">
            <div className="mx-auto w-40 shrink-0 md:mx-0 md:w-52 lg:w-60">
              <Poster
                src={details.poster}
                alt={details.title}
                className="aspect-[2/3] w-full rounded-xl border border-white/10 object-cover shadow-2xl shadow-black/60"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {details.status ? (
                  <span className="badge border-brand/40 bg-brand/10 text-brand">
                    {details.status}
                  </span>
                ) : null}
                {details.type ? <span className="badge">{details.type}</span> : null}
                {details.season ? <span className="badge">{details.season}</span> : null}
                {rating ? (
                  <span className="badge text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-300" /> {rating}
                  </span>
                ) : null}
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
                {cleanTitle(details.title)}
              </h1>
              {details.studio ? (
                <p className="mt-2 text-sm text-muted">
                  Studio: <span className="text-white/85">{details.studio}</span>
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2">
                {(details.genres || []).map((genre) => (
                  <span key={genre} className="badge">
                    {genre}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {firstEpisode ? (
                  <Link
                    to={`/watch/${episodeSlugFromHref(firstEpisode.href)}`}
                    className="btn btn-primary"
                  >
                    <Play className="h-4 w-4 fill-white" /> Tonton Episode{" "}
                    {padEpisode(firstEpisode.episode)}
                  </Link>
                ) : null}
                <span className="badge">
                  <Layers className="h-3.5 w-3.5" /> {episodes.length} episode
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-xl font-extrabold">Sinopsis</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted md:text-[15px]">
              {synopsis.length ? (
                synopsis.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))
              ) : (
                <p>Belum ada sinopsis untuk anime ini.</p>
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold">Daftar Episode</h2>
              <span className="text-sm text-muted">{episodes.length} episode</span>
            </div>

            {episodes.length ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {episodes.map((episode) => {
                  const epSlug = episodeSlugFromHref(episode.href);
                  return (
                    <Link
                      key={epSlug}
                      to={`/watch/${epSlug}`}
                      className="card card-hover flex items-center justify-between gap-3 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-panel-2 font-display text-xs font-extrabold text-brand">
                          {padEpisode(episode.episode).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="line-clamp-1 text-sm font-semibold text-white/90">
                            Episode {padEpisode(episode.episode)}
                          </p>
                          {episode.date ? (
                            <p className="mt-0.5 text-[11px] text-muted">{episode.date}</p>
                          ) : null}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">
                Belum ada episode yang tersedia untuk anime ini.
              </p>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="font-display text-base font-bold">Informasi</h2>
            <div className="mt-4 space-y-4">
              <InfoRow
                icon={<Tv className="h-4 w-4" />}
                label="Tipe"
                value={details.type}
              />
              <InfoRow
                icon={<Layers className="h-4 w-4" />}
                label="Episode"
                value={episodes.length ? `${episodes.length} episode` : details.episodeList?.length ? `${details.episodeList.length} episode` : null}
              />
              <InfoRow
                icon={<Clock3 className="h-4 w-4" />}
                label="Durasi"
                value={details.duration}
              />
              <InfoRow
                icon={<CalendarDays className="h-4 w-4" />}
                label="Rilis"
                value={details.releasedOn}
              />
              <InfoRow
                icon={<Film className="h-4 w-4" />}
                label="Season"
                value={details.season}
              />
              <InfoRow
                icon={<UserRound className="h-4 w-4" />}
                label="Studio"
                value={details.studio}
              />
              <InfoRow
                icon={<CalendarDays className="h-4 w-4" />}
                label="Update terakhir"
                value={details.updatedOn}
              />
            </div>
          </div>

          <RelatedBatches title={details.title} />

          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
              Sumber
            </p>            <p className="mt-2 text-sm leading-relaxed text-muted">
              Data anime ini diambil dari Oploverz melalui{" "}
              <a
                href="https://github.com/wajik45/wajik-anime-api"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand hover:text-brand-2"
              >
                wajik-anime-api
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
