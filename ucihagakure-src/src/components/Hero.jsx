import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Play, Sparkles, Star } from "lucide-react";
import { Poster } from "./AnimeCard";
import {
  cleanTitle,
  episodeSlugFromHref,
  formatScore,
  normalizeEpisode,
  seriesTitleFromEpisode,
} from "../lib/utils";

export default function Hero({ items = [] }) {
  const slides = useMemo(() => items.slice(0, 5), [items]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = setInterval(
      () => setActive((index) => (index + 1) % slides.length),
      7000,
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) return null;
  const item = slides[active];
  const title = seriesTitleFromEpisode(item.title) || cleanTitle(item.title);
  const slug = episodeSlugFromHref(item.href);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-line/80">
      <div className="absolute inset-0">
        <Poster
          src={item.poster}
          alt={title}
          className="h-full w-full object-cover object-top opacity-30 blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      </div>

      <div className="relative flex min-h-[360px] flex-col justify-end gap-6 p-5 md:min-h-[430px] md:flex-row md:items-center md:justify-start md:p-10">
        <div className="hidden w-44 shrink-0 md:block lg:w-52">
          <Poster
            src={item.poster}
            alt={title}
            className="aspect-[2/3] w-full rounded-xl border border-white/10 object-cover shadow-2xl shadow-black/60"
          />
        </div>

        <div className="max-w-2xl animate-fade-up" key={active}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge border-brand/50 bg-brand/15 text-brand">
              <Sparkles className="h-3.5 w-3.5" /> Populer hari ini
            </span>
            {item.episode ? (
              <span className="badge">
                <CalendarDays className="h-3.5 w-3.5" /> Episode{" "}
                {normalizeEpisode(item.episode)}
              </span>
            ) : null}
            {item.score ? (
              <span className="badge text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-300" /> {formatScore(item.score)}
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            {cleanTitle(item.title).replace(title, "").trim() ||
              "Episode terbaru dengan subtitle Indonesia, siap ditonton sekarang."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {slug ? (
              <Link to={`/watch/${slug}`} className="btn btn-primary">
                <Play className="h-4 w-4 fill-white" /> Tonton sekarang
              </Link>
            ) : null}
            <Link to="/directory" className="btn btn-ghost">
              Jelajahi anime
            </Link>
          </div>

          {slides.length > 1 ? (
            <div className="mt-7 flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.href}-${index}`}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={
                    index === active
                      ? "h-1.5 w-8 rounded-full brand-gradient"
                      : "h-1.5 w-3 rounded-full bg-white/20 transition hover:bg-white/40"
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
