import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Clock3, Radio } from "lucide-react";
import AnimeCard from "../components/AnimeCard";
import { ErrorPanel, GridSkeleton } from "../components/States";
import { getSchedule } from "../lib/api";
import { cleanTitle } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DAY_ID = {
  Monday: "Senin",
  Tuesday: "Selasa",
  Wednesday: "Rabu",
  Thursday: "Kamis",
  Friday: "Jumat",
  Saturday: "Sabtu",
  Sunday: "Minggu",
};

export default function Schedule() {
  const { data, loading, error, refresh } = useAsync(getSchedule, []);
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const [active, setActive] = useState(today);

  const days = useMemo(() => {
    const list = data?.scheduleList || [];
    const byDay = new Map(list.map((day) => [day.day, day]));
    return DAY_ORDER.map((day) => byDay.get(day)).filter(Boolean);
  }, [data]);

  useEffect(() => {
    if (days.length && !days.some((day) => day.day === active)) {
      setActive(days[0].day);
    }
  }, [days, active]);

  const current = days.find((day) => day.day === active) || days[0] || null;

  return (
    <div className="container-page space-y-6 pt-8">
      <div>
        <span className="badge border-brand/40 bg-brand/10 text-brand">
          <CalendarDays className="h-3.5 w-3.5" /> Jadwal
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
          Jadwal Rilis Anime
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted md:text-base">
          Jadwal mingguan anime yang tayang di Oploverz. Pilih hari untuk
          melihat anime yang rilis.
        </p>
      </div>

      {loading ? (
        <GridSkeleton count={12} />
      ) : error ? (
        <ErrorPanel error={error} onRetry={refresh} title="Jadwal gagal dimuat" />
      ) : (
        <>
          <div className="scroll-row">
            {days.map((day) => {
              const isActive = day.day === current?.day;
              const isToday = day.day === today;
              return (
                <button
                  key={day.day}
                  type="button"
                  onClick={() => setActive(day.day)}
                  className={
                    isActive
                      ? "flex shrink-0 flex-col items-center gap-0.5 rounded-xl brand-gradient px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-900/30"
                      : "flex shrink-0 flex-col items-center gap-0.5 rounded-xl border border-line bg-panel px-5 py-2.5 text-sm font-semibold text-muted transition hover:border-brand/50 hover:text-white"
                  }
                >
                  <span>{DAY_ID[day.day]}</span>
                  <span
                    className={
                      isActive ? "text-[10px] font-semibold text-white/80" : "text-[10px] text-muted/70"
                    }
                  >
                    {isToday ? "Hari ini" : `${day.animeList?.length || 0} anime`}
                  </span>
                </button>
              );
            })}
          </div>

          {current ? (
            <section>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
                  <Radio className="h-5 w-5 text-brand-2" />
                  {DAY_ID[current.day] || current.day}
                </h2>
                <span className="text-sm text-muted">
                  {current.animeList?.length || 0} anime
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {(current.animeList || []).map((item) => (
                  <AnimeCard
                    key={item.slug}
                    to={`/anime/${item.slug}`}
                    title={cleanTitle(item.title)}
                    poster={item.poster}
                    episode={item.episode}
                    status={
                      item.status === "released" ? "Sudah rilis" : item.status
                    }
                  />
                ))}
              </div>

              {(current.animeList || []).length === 0 ? (
                <p className="card p-6 text-sm text-muted">
                  Tidak ada anime yang dijadwalkan pada hari ini.
                </p>
              ) : null}
            </section>
          ) : null}
        </>
      )}

      <p className="inline-flex items-center gap-1.5 text-xs text-muted">
        <Clock3 className="h-3.5 w-3.5" /> Jadwal dapat berubah sewaktu-waktu
        mengikuti sumber.
      </p>
    </div>
  );
}
