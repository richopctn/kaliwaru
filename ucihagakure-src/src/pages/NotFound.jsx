import { Link } from "react-router-dom";
import { Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center pt-10">
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-panel text-brand">
          <Ghost className="h-8 w-8" />
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold">404</h1>
        <p className="mt-2 text-muted">
          Halaman yang kamu cari tidak ditemukan.
        </p>
        <Link to="/" className="btn btn-primary mt-5">
          Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}
