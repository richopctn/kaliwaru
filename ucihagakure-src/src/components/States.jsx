import { AlertTriangle, RotateCcw } from "lucide-react";

export function CardSkeleton({ className = "" }) {
  return (
    <div className={className}>
      <div className="skeleton aspect-[2/3] w-full" />
      <div className="skeleton mt-2 h-4 w-4/5" />
      <div className="skeleton mt-1.5 h-3 w-1/2" />
    </div>
  );
}

export function GridSkeleton({ count = 6, className = "" }) {
  return (
    <div
      className={`grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 ${className}`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return <div className="skeleton h-[340px] w-full rounded-2xl md:h-[420px]" />;
}

export function ErrorPanel({ error, onRetry, title = "Gagal memuat data" }) {
  return (
    <div className="card flex flex-col items-center gap-3 px-5 py-10 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-2/15 text-brand-2">
        <AlertTriangle className="h-5 w-5" />
      </span>
      <div>
        <p className="font-display text-base font-bold text-white">{title}</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          {error?.message || "Terjadi kesalahan yang tidak diketahui."}
        </p>
      </div>
      {onRetry ? (
        <button type="button" onClick={onRetry} className="btn btn-ghost mt-1">
          <RotateCcw className="h-4 w-4" /> Coba lagi
        </button>
      ) : null}
    </div>
  );
}

export function EmptyPanel({ title, description, icon }) {
  return (
    <div className="card flex flex-col items-center gap-3 px-5 py-12 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-panel-2 text-muted">
        {icon}
      </span>
      <div>
        <p className="font-display text-base font-bold text-white">{title}</p>
        {description ? (
          <p className="mx-auto mt-1 max-w-md text-sm text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
