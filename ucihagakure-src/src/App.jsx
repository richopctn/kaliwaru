import { useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Anime from "./pages/Anime";
import Watch from "./pages/Watch";
import Schedule from "./pages/Schedule";
import Directory from "./pages/Directory";
import Batch from "./pages/Batch";
import BatchDetail from "./pages/BatchDetail";
import NotFound from "./pages/NotFound";

if (typeof history !== "undefined" && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/anime/:slug" element={<Anime />} />
          <Route path="/watch/:slug" element={<Watch />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/batch" element={<Batch />} />
          <Route path="/batch/:slug" element={<BatchDetail />} />

          <Route path="/samehadaku*" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
