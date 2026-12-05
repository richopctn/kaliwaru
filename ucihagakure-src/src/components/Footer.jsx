import { ExternalLink, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line/70 bg-ink-2/60">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg brand-gradient font-display text-sm font-extrabold">
              U
            </span>
            <span className="font-display text-base font-extrabold">
              Uci<span className="brand-text">hagakure</span>
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Nonton anime subtitle Indonesia dengan pengalaman yang bersih dan
            cepat. Dibangun dengan React + Vite di atas REST API{" "}
            <span className="text-white/80">wajik-anime-api</span>.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
            Sumber Data
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-brand"
                href="https://github.com/wajik45/wajik-anime-api"
                target="_blank"
                rel="noreferrer"
              >
                wajik-anime-api <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-brand"
                href="https://oploverz.am"
                target="_blank"
                rel="noreferrer"
              >
                Oploverz <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-brand"
                href="https://kusonime.com"
                target="_blank"
                rel="noreferrer"
              >
                Kusonime <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
            Catatan
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Semua video, gambar, dan konten anime adalah milik pemiliknya
            masing-masing. Website ini tidak menyimpan file video maupun file
            batch apa pun.
          </p>
        </div>
      </div>

      <div className="border-t border-line/60">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Ucihagakure. Dibuat untuk pecinta anime.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 text-brand-2" /> & React
          </p>
        </div>
      </div>
    </footer>
  );
}
