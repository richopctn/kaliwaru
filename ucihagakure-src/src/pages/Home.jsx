import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  Flame,
  History,
  Play,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import AnimeCard, { Poster } from "../components/AnimeCard";
import BatchCard from "../components/BatchCard";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import {
  ErrorPanel,
  GridSkeleton,
  HeroSkeleton,
} from "../components/States";
import { getBatchHome, getHome, getSchedule } from "../lib/api";
import {
  cleanTitle,
  episodeSlugFromHref,
  getContinueWatching,
  clearContinueWatching,
  seriesTitleFromEpisode,
} from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

const DAYS_ID = {
  Monday: "Senin",
  Tuesday: "Selasa",
  Wednesday: "Rabu",
  Thursday: "Kamis",
  Friday: "Jumat",
  Saturday: "Sabtu",
  Sunday: "Minggu",
};

export default function Home() {
  const home = useAsync(getHome, []);
  const schedule = useAsync(getSchedule, []);
  const batchHome = useAsync(() => getBatchHome(1), []);
  const [continueItem, setContinueItem] = useState(null);

  useEffect(() => {
    setContinueItem(getContinueWatching());
  }, []);

  const popular = home.data?.popularToday?.animeList || [];
  const latest = home.data?.latestRelease?.animeList || [];
  const batchList = batchHome.data?.postList || [];

  const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const scheduleList = schedule.data?.scheduleList || [];
  const today =
    scheduleList.find((day) => day.day === todayName) || scheduleList[0] || null;

  return (
    <div className="space-y-12 pb-4">
      <section className="container-page pt-6">
        {home.loading ? <HeroSkeleton /> : null}
        {home.error ? (
          <ErrorPanel
            error={home.error}
            onRetry={home.refresh}
            title="Beranda gagal dimuat"
          />
        ) : null}
        {!home.loading && !home.error ? <Hero items={popular} /> : null}
      </section>

      {continueItem ? (
        <section className="container-page">
          <SectionHeader
            title="Lanjutkan Nonton"
            subtitle="Langsung kembali ke episode terakhir kamu"
          />
          <div className="card relative flex flex-col gap-4 overflow-hidden p-4 sm:flex-row sm:items-center">
            <div className="absolute inset-y-0 left-0 w-1 brand-gradient" />
            <Poster
              src={continueItem.poster}
              alt={continueItem.title}
              className="h-24 w-16 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                Episode {continueItem.episodeNumber}
              </p>
              <h3 className="mt-1 line-clamp-1 font-display text-lg font-bold">
                {continueItem.seriesName || continueItem.title}
              </h3>
              <p className="mt-1 line-clamp-1 text-sm text-muted">
                {continueItem.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/watch/${continueItem.slug}`} className="btn btn-primary">
                <Play className="h-4 w-4 fill-white" /> Lanjut
              </Link>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  clearContinueWatching();
                  setContinueItem(null);
                }}
                aria-label="Hapus riwayat lanjut nonton"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="container-page">
        <SectionHeader
          title="Populer Hari Ini"
          subtitle="Paling banyak ditonton di Oploverz"
          href="/directory"
        />
        {home.loading ? (
          <div className="scroll-row">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="w-40 shrink-0 sm:w-44">
                <div className="skeleton aspect-[2/3] w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="scroll-row">
            {popular.map((item) => (
              <AnimeCard
                key={item.href}
                to={`/watch/${episodeSlugFromHref(item.href)}`}
                title={seriesTitleFromEpisode(item.title) || item.title}
                poster={item.poster}
                episode={item.episode}
                type={item.type}
                className="w-40 shrink-0 sm:w-44"
                compact
              />
            ))}
          </div>
        )}
      </section>

      <section className="container-page">
        <SectionHeader
          title="Rilis Terbaru"
          subtitle="Episode baru dengan subtitle Indonesia"
          href="/directory"
        />
        {home.loading ? (
          <GridSkeleton count={6} className="md:grid-cols-4 lg:grid-cols-5" />
        ) : home.error ? (
          <ErrorPanel error={home.error} onRetry={home.refresh} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {latest.map((item) => (
              <AnimeCard
                key={item.href}
                to={`/watch/${episodeSlugFromHref(item.href)}`}
                title={seriesTitleFromEpisode(item.title) || item.title}
                poster={item.poster}
                episode={item.episode}
                type={item.type}
                status={item.status}
                score={item.score}
                genres={item.genres}
              />
            ))}
          </div>
        )}
      </section>

      <section className="container-page">
        <SectionHeader
          title="Batch Download Terbaru"
          subtitle="Paket lengkap 360p–1080p dari Kusonime"
          href="/batch"
        />
        {batchHome.loading ? (
          <GridSkeleton count={6} className="md:grid-cols-4 lg:grid-cols-6" />
        ) : batchHome.error ? (
          <ErrorPanel error={batchHome.error} onRetry={batchHome.refresh} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {batchList.slice(0, 6).map((item) => (
              <BatchCard key={item.slug} item={item} />
            ))}
          </div>
        )}
      </section>

      <section className="container-page">
        <SectionHeader
          title="Jadwal Rilis"
          subtitle={
            today
              ? `${DAYS_ID[today.day] || today.day} — anime yang tayang hari ini`
              : "Jadwal anime mingguan"
          }
          href="/schedule"
        />
        {schedule.loading ? (
          <GridSkeleton count={6} className="md:grid-cols-4 lg:grid-cols-6" />
        ) : schedule.error ? (
          <ErrorPanel error={schedule.error} onRetry={schedule.refresh} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {(today?.animeList || []).slice(0, 6).map((item) => (
              <AnimeCard
                key={item.slug}
                to={`/anime/${item.slug}`}
                title={cleanTitle(item.title)}
                poster={item.poster}
                episode={item.episode}
                status={item.status}
                compact
              />
            ))}
          </div>
        )}
      </section>

      <section className="container-page">
        <div className="card relative overflow-hidden p-6 md:p-8">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="badge border-brand/40 bg-brand/10 text-brand">
                <Sparkles className="h-3.5 w-3.5" /> Open Source
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold">
                Data anime dari <span className="brand-text">wajik-anime-api</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Ucihagakure mengambil katalog, episode, dan tautan streaming dari
                REST API open-source wajik-anime-api. Tidak ada iklan popup dari
                kami — nikmati anime favoritmu dengan tenang.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://github.com/wajik45/wajik-anime-api"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <TrendingUp className="h-4 w-4" /> Lihat API
              </a>
              <Link to="/schedule" className="btn btn-primary">
                <CalendarDays className="h-4 w-4" /> Cek jadwal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: <Flame className="h-5 w-5" />,
            title: "Katalog Lengkap",
            text: "Ratusan judul anime, dari musim terbaru sampai klasik.",
          },
          {
            icon: <Clock3 className="h-5 w-5" />,
            title: "Update Cepat",
            text: "Episode baru muncul mengikuti sumber Oploverz.",
          },
          {
            icon: <History className="h-5 w-5" />,
            title: "Lanjut Nonton",
            text: "Riwayat episode tersimpan otomatis di perangkatmu.",
          },
        ].map((feature) => (
          <div key={feature.title} className="card p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/15 text-brand">
              {feature.icon}
            </span>
            <h3 className="mt-3 font-display text-base font-bold">{feature.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{feature.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
