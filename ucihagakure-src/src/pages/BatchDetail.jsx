import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  HardDriveDownload,
  Info,
} from "lucide-react";
import { Poster } from "../components/AnimeCard";
import { ErrorPanel } from "../components/States";
import { getBatch } from "../lib/api";
import { cleanTitle } from "../lib/utils";
import { useAsync } from "../hooks/useAsync";

const INFO_KEYS = [
  "japanese",
  "type",
  "status",
  "total episode",
  "score",
  "duration",
  "released on",
  "seasons",
  "producers",
];

function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line/60 py-2.5 last:border-b-0">
      <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
      </span>
      <span className="break-words text-right text-sm font-medium text-white/90">
        {value}
      </span>
    </div>
  );
}

function HostLink({ link }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2.5 py-1.5 text-xs font-semibold text-muted transition hover:border-brand/60 hover:text-white"
    >
      <Download className="h-3.5 w-3.5" />
      {link.title || "Download"}
    </a>
  );
}

export default function BatchDetail() {
  const { slug } = useParams();
  const { data, loading, error, refresh } = useAsync(() => getBatch(slug), [slug]);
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
        <ErrorPanel
          error={error || new Error("Batch tidak ditemukan.")}
          onRetry={refresh}
          title="Gagal memuat batch"
        />
        <div className="mt-4 text-center">
          <Link to="/batch" className="btn btn-ghost">
            <ArrowLeft className="h-4 w-4" /> Kembali ke daftar batch
          </Link>
        </div>
      </div>
    );
  }

  const infoList = (details.infoList || []).filter((item) =>
    INFO_KEYS.includes(String(item.label || "").toLowerCase()),
  );
  const totalRows = (details.batchList || []).reduce(
    (total, group) => total + group.rowList.length,
    0,
  );

  return (
    <div className="pb-6">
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
            to="/batch"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Daftar batch
          </Link>

          <div className="mt-5 flex flex-col gap-6 md:flex-row md:gap-8">
            <div className="mx-auto w-40 shrink-0 md:mx-0 md:w-52 lg:w-56">
              <Poster
                src={details.poster}
                alt={details.title}
                className="aspect-[2/3] w-full rounded-xl border border-white/10 object-cover shadow-2xl shadow-black/60"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge border-brand-3/40 bg-brand-3/10 text-brand-3">
                  <FileArchive className="h-3.5 w-3.5" /> Batch Download
                </span>
                {details.postedAt ? (
                  <span className="badge">
                    <CalendarDays className="h-3.5 w-3.5" /> {details.postedAt}
                  </span>
                ) : null}
                {details.views ? (
                  <span className="badge">
                    <Eye className="h-3.5 w-3.5" /> {details.views} views
                  </span>
                ) : null}
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
                {cleanTitle(details.title)}
              </h1>

              <div className="mt-4 flex flex-wrap gap-2">
                {(details.genreList || []).map((genre) => (
                  <span key={genre} className="badge">
                    {genre}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`#unduh`}
                  className="btn btn-primary"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById("unduh")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <HardDriveDownload className="h-4 w-4" /> Lihat link download
                </a>
                <a
                  href={details.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost"
                >
                  <ExternalLink className="h-4 w-4" /> Sumber asli
                </a>
                <span className="badge">
                  <Download className="h-3.5 w-3.5" /> {totalRows} link
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-xl font-extrabold">Sinopsis</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted md:text-[15px]">
              {details.synopsis?.length ? (
                details.synopsis.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))
              ) : (
                <p>Belum ada sinopsis untuk batch ini.</p>
              )}
            </div>
          </section>

          <section id="unduh" className="scroll-mt-24">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold">Link Download</h2>
              <span className="text-sm text-muted">{totalRows} link</span>
            </div>

            {details.batchList?.length ? (
              <div className="mt-4 space-y-3">
                {details.batchList.map((group, groupIndex) => (
                  <details
                    key={`${group.title}-${groupIndex}`}
                    open={groupIndex === 0}
                    className="card group overflow-hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="line-clamp-1 font-display text-sm font-bold text-white">
                          {group.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {group.rowList.length} pilihan
                        </p>
                      </div>
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted transition group-open:rotate-180" />
                    </summary>

                    <div className="space-y-2 border-t border-line/70 p-3 md:p-4">
                      {group.rowList.map((row, rowIndex) => (
                        <div
                          key={`${row.label}-${rowIndex}`}
                          className="flex flex-col gap-2 rounded-xl border border-line/60 bg-ink/40 p-3 sm:flex-row sm:items-center"
                        >
                          <span className="w-24 shrink-0 text-xs font-extrabold uppercase tracking-wide text-brand">
                            {row.label || "File"}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {row.linkList.map((link, linkIndex) => (
                              <HostLink key={`${link.url}-${linkIndex}`} link={link} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">
                Link download belum tersedia untuk batch ini.
              </p>
            )}

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted/80">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Semua tautan mengarah ke host eksternal. Jika satu host diblokir, coba
              host lain pada baris yang sama.
            </p>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="font-display text-base font-bold">Informasi</h2>
            <div className="mt-2">
              {infoList.length ? (
                infoList.map((item, index) => (
                  <InfoRow key={`${item.label}-${index}`} label={item.label} value={item.value} />
                ))
              ) : (
                <p className="py-2 text-sm text-muted">Tidak ada informasi tambahan.</p>
              )}
            </div>
          </div>

          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
              Sumber
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Data dan link batch diambil dari{" "}
              <a
                href={details.url}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-brand hover:text-brand-2"
              >
                Kusonime
              </a>{" "}
              melalui API Ucihagakure.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
