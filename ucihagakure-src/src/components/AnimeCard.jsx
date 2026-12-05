import { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Star } from "lucide-react";
import { cn, cleanTitle, formatScore, normalizeEpisode } from "../lib/utils";

export function Poster({ src, alt, className }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) {
    return (
      <div
        className={cn(
          "grid place-items-center bg-gradient-to-br from-panel-2 to-ink text-muted",
          className,
        )}
      >
        <span className="font-display text-3xl font-extrabold opacity-40">U</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setBroken(true)}
      className={className}
    />
  );
}

export default function AnimeCard({
  to,
  title,
  poster,
  episode,
  type,
  status,
  score,
  genres,
  className,
  compact = false,
}) {
  const rating = formatScore(score);
  return (
    <Link
      to={to}
      className={cn("group card card-hover block overflow-hidden", className)}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-panel">
        <Poster
          src={poster}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80" />

        <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
          {episode ? (
            <span className="badge border-brand/40 bg-ink/80 text-white">
              Ep {normalizeEpisode(episode)}
            </span>
          ) : null}
          {!episode && type ? <span className="badge bg-ink/80">{type}</span> : null}
        </div>

        {rating ? (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2 py-0.5 text-[11px] font-bold text-amber-300 ring-1 ring-white/10">
            <Star className="h-3 w-3 fill-amber-300" /> {rating}
          </span>
        ) : null}

        <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="grid h-12 w-12 place-items-center rounded-full brand-gradient shadow-xl shadow-fuchsia-900/50">
            <Play className="h-5 w-5 translate-x-0.5 fill-white text-white" />
          </span>
        </span>
      </div>

      <div className={cn("p-3", compact && "p-2.5")}>
        <h3
          className={cn(
            "line-clamp-2 font-display text-sm font-bold leading-snug text-white transition group-hover:text-brand",
            compact && "text-[13px]",
          )}
        >
          {cleanTitle(title)}
        </h3>
        {!compact && (status || type) ? (
          <p className="mt-1.5 line-clamp-1 text-xs text-muted">
            {[type, status].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        {!compact && genres?.length ? (
          <p className="mt-1 line-clamp-1 text-[11px] text-muted/80">
            {genres.slice(0, 3).join(" · ")}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
