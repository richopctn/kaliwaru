# Ucihagakure

Website streaming anime subtitle Indonesia yang dibangun dari nol dengan
**React + Vite + Tailwind CSS**, memakai REST API
[wajik-anime-api](https://github.com/wajik45/wajik-anime-api).

## Sumber data

- API default: `https://ucihagakure-api.vercel.app` (fork sendiri dari wajik-anime-api)
- Sumber katalog & streaming: **Oploverz** (`/oploverz/*`)
- Sumber batch download: **Kusonime** (`/kusonime/*`, lewat WP REST API + parser)
- Ubah endpoint lewat variabel lingkungan:

```bash
# .env
VITE_WAJIK_API_URL=https://ucihagakure-api.vercel.app
```

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173/ucihagakure/
npm run build    # hasil ada di dist/
npm run preview
```

Website disajikan dari subfolder:

```
https://kaliwarunet.my.id/ucihagakure/
```

`vite.config.js` memakai `base: "/ucihagakure/"` agar aset dan routing hash
bekerja di GitHub Pages.

## Halaman

| Route | Fungsi |
| --- | --- |
| `/` | Beranda: populer, rilis terbaru, jadwal hari ini, lanjut nonton |
| `/search?q=` | Pencarian anime |
| `/anime/:slug` | Detail anime + daftar episode |
| `/watch/:slug` | Pemutar video + download + navigasi episode |
| `/schedule` | Jadwal rilis mingguan |
| `/directory` | Katalog semua anime (A–Z) |
| `/batch` | Daftar & pencarian batch download (Kusonime) |
| `/batch/:slug` | Detail batch + link download per kualitas |

## API batch (Kusonime)

| Endpoint | Fungsi |
| --- | --- |
| `/kusonime/home?page=1` | Update batch terbaru |
| `/kusonime/search?q=` | Pencarian batch |
| `/kusonime/anime/:slug` | Info + link download per kualitas |

## Catatan

- Endpoint `kuramanime` dan sebagian `otakudesu` sedang diblokir upstream
  (HTTP 403), jadi website memakai `oploverz` yang stabil.
- **Kusonime tidak menyediakan streaming** — hanya file batch. Karena itu
  batch dipakai sebagai pelengkap link download, bukan pemutar video.
- Video diputar melalui iframe resmi dari sumber (Blogger). Website ini tidak
  menyimpan atau merehost file video.
- Routing memakai `HashRouter` supaya refresh halaman tetap aman di GitHub Pages.
