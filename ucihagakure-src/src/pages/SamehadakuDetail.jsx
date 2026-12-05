import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, ListVideo, Star } from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { ErrorPanel } from "../components/States";
import { getSamehadakuAnime } from "../lib/api";
import { cleanTitle, samehadakuEpisodeSlug } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

export default function SamehadakuDetail() {
  const { slug } = useParams();
  const { data, loading, error, refresh } = useAsync(() => getSamehadakuAnime(slug), [slug]);
  const details = data?.details;

  if (loading) {
    return (
      <div className="container-page space-y-5 pt-8">
        <div className="skeleton h-5 w-48" />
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
        <ErrorPanel error={error || new Error("Anime tidak ditemukan.")} onRetry={refresh} title="Gagal memuat anime" />
        <div className="mt-4 text-center">
          <Link to="/samehadaku" className="btn btn-ghost"><ArrowLeft className="h-4 w-4" /> Kembali</Link>
        </div>
      </div>
    );
  }

  const rating = String(details.rating || "").replace(/\s*\/\s*10/, "");

  return (
    <div className="pb-6">
      <div className="relative overflow-hidden border-b border-line/70">
        <div className="absolute inset-0">
          <Poster src={details.poster} alt={details.title} className="h-full w-full scale-105 object-cover object-top opacity-25 blur-md" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        </div>
        <div className="container-page relative py-7 md:py-10">
          <Link to="/samehadaku" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Samehadaku
          </Link>
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:gap-8">
            <div className="mx-auto w-40 shrink-0 md:mx-0 md:w-52 lg:w-56">
              <Poster src={details.poster} alt={details.title} className="aspect-[2/3] w-full rounded-xl border border-white/10 object-cover shadow-2xl shadow-black/60" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge border-brand-2/40 bg-brand-2/10 text-brand-2">Samehadaku</span>
                {details.status ? <span className="badge">{details.status}</span> : null}
                {rating ? <span className="badge text-amber-300"><Star className="h-3.5 w-3.5 fill-amber-300" /> {rating}</span> : null}
              </div>
              <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
                {cleanTitle(details.title)}
              </h1>
              <div className="mt-4 flex flex-wrap gap-2">
                {(details.genreList || []).map((genre) => (<span key={genre} className="badge">{genre}</span>))}
              </div>
              {details.episodeList?.length ? (
                <div className="mt-5">
                  <Link to={`/samehadaku/watch/${samehadakuEpisodeSlug(details.episodeList[0].url)}`} className="btn btn-primary">
                    <ListVideo className="h-4 w-4" /> Tonton Episode {details.episodeList[0].episode || "Terbaru"}
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-xl font-extrabold">Sinopsis</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted md:text-[15px]">
              {details.synopsis?.length ? details.synopsis.map((p, i) => (<p key={i}>{p}</p>)) : <p>Belum ada sinopsis.</p>}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-extrabold">Daftar Episode</h2>
            <div className="mt-4 max-h-[560px] space-y-1.5 overflow-y-auto rounded-xl border border-line/70 p-2">
              {details.episodeList?.length ? details.episodeList.map((ep, index) => {
                const epSlug = samehadakuEpisodeSlug(ep.url);
                return (
                  <Link key={`${ep.url}-${index}`} to={`/samehadaku/watch/${epSlug}`} className="flex items-center gap-3 rounded-lg p-2.5 text-sm transition hover:bg-panel-2">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-panel-2 text-[11px] font-extrabold text-brand">
                      {ep.episode || "•"}
                    </span>
                    <span className="line-clamp-1 flex-1 font-medium text-white/90">{cleanTitle(ep.title)}</span>
                    {ep.releasedOn ? (
                      <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted">
                        <CalendarDays className="h-3 w-3" />
                      </span>
                    ) : null}
                  </Link>
                );
              }) : <p className="p-3 text-sm text-muted">Daftar episode tidak tersedia.</p>}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="font-display text-base font-bold">Informasi</h2>
            <div className="mt-2">
              {(details.infoList || []).map((item, index) => (
                <div key={`${item.label}-${index}`} className="flex items-start justify-between gap-3 border-b border-line/60 py-2.5 last:border-b-0">
                  <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{item.label}</span>
                  <span className="break-words text-right text-sm font-medium text-white/90">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
