import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { Menu, Search, X, Compass } from "lucide-react";
import { cn } from "../lib/utils";

const NAV = [
  { to: "/", label: "Beranda", end: true },
  { to: "/schedule", label: "Jadwal Rilis" },
  { to: "/directory", label: "Semua Anime" },
  { to: "/batch", label: "Batch" },
  { to: "/samehadaku", label: "Samehadaku" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    setQuery(params.get("q") || "");
  }, [params]);

  useEffect(() => {
    setOpen(false);
  }, [params]);

  function submit(event) {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl brand-gradient shadow-lg shadow-fuchsia-900/40">
            <span className="font-display text-lg font-extrabold text-white">U</span>
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-brand-3" />
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-lg font-extrabold leading-none tracking-tight">
              Uci<span className="brand-text">hagakure</span>
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              Anime Sub Indo
            </span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-panel hover:text-white",
                  isActive && "bg-panel text-white",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submit} className="ml-auto hidden w-full max-w-xs md:block">
          <div className="group flex items-center gap-2 rounded-xl border border-line bg-panel/80 px-3 py-2 transition focus-within:border-brand/70 focus-within:bg-panel">
            <Search className="h-4 w-4 shrink-0 text-muted" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari anime…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
              aria-label="Cari anime"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="text-muted transition hover:text-white"
                aria-label="Hapus pencarian"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </form>

        <Link
          to="/search"
          className="ml-auto grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel/80 text-muted transition hover:text-white md:hidden"
          aria-label="Cari anime"
        >
          <Search className="h-5 w-5" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel/80 text-muted transition hover:text-white lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line/70 bg-ink/95 lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted",
                    isActive && "bg-panel text-white",
                  )
                }
              >
                <Compass className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
