import { Link } from "react-router-dom";
import { CalendarDays, Download } from "lucide-react";
import { Poster } from "./AnimeCard";
import { batchSlugFromUrl, cleanTitle } from "../lib/utils";

export function formatBatchDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BatchCard({ item, className }) {
  const slug = batchSlugFromUrl(item.url);
  const date = formatBatchDate(item.date);

  return (
    <Link
      to={`/batch/${slug}`}
      className={`group card card-hover block overflow-hidden ${className || ""}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-panel">
        <Poster
          src={item.poster}
          alt={item.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80" />
        <span className="badge absolute left-2 top-2 border-brand/40 bg-ink/80 text-white">
          <Download className="h-3 w-3" /> Batch
        </span>
        <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="grid h-12 w-12 place-items-center rounded-full brand-gradient shadow-xl shadow-fuchsia-900/50">
            <Download className="h-5 w-5 text-white" />
          </span>
        </span>
      </div>

      <div className="p-3">
        <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-white transition group-hover:text-brand">
          {cleanTitle(item.title)}
        </h3>
        {date ? (
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted">
            <CalendarDays className="h-3 w-3" /> {date}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
