# MikroTik Script Generator

Generator script RouterOS berbasis HTML statis. Seluruh proses berjalan di browser, tanpa backend dan tanpa mengirim data ke server.

## Halaman

| File | Fungsi |
|---|---|
| `index.html` | Dashboard daftar generator |
| `pppoe.html` | Batch `/ppp secret` (prefix, password, profil, IP berurutan) |
| `hotspot.html` | Batch `/ip hotspot user` (profil, server, limit uptime) |
| `queue.html` | `/queue simple` per IP atau rentang IP + burst |
| `firewall.html` | NAT masquerade, filter dasar, blokir domain via DNS static |
| `vlan.html` | Interface VLAN, alamat IP, pool, network, dan DHCP server |
| `backup.html` | Backup terjadwal, notifikasi Telegram, dan netwatch |
| `burst_limit_calculator.html` | Kalkulator limit dan burst bandwidth |
| `pcc.html` | Load Balance PCC dengan mangle, routing, failover, dan penyesuaian fasttrack |
| `static_routing.html` | Generator route statis |
| `static_routing_games.html` | Route statis khusus layanan game |
| `routing_to_vpn.html` | Routing layanan (YouTube, WhatsApp, Speedtest, dll.) ke VPN (v6/v7) |
| `style.css` | Tema bersama (terang, biru/cyan) |
| `app.js` | Pembantu bersama: salin, unduh, toast, menu aktif |

## Cara pakai

1. Buka `index.html` (atau URL GitHub Pages: `https://kaliwarunet.my.id/microtik/index.html`).
2. Pilih generator, isi parameter, klik **Generate script**.
3. Periksa pratinjau, lalu **Salin** atau **Unduh .rsc**.
4. Di RouterOS, unggah file lalu jalankan `/import file=nama.rsc`.

## Catatan keamanan

- Script dapat mengubah konfigurasi router. Simpan backup dan uji di router lab sebelum dipakai di produksi.
- Jangan membagikan file hasil generator yang berisi token Telegram atau password backup.
- Kompatibel dengan RouterOS v6 dan v7. Perintah tertentu (misalnya `in-interface-list`) memerlukan v6.42+.
- PCC tidak kompatibel dengan HotSpot karena HotSpot memakai main routing table.
- Script PCC membuat address list `LOCAL-IP` (10/8, 172.16/12, 192.168/16) untuk mengecualikan trafik lokal; tambahkan subnet LAN lain bila memakai IP publik.

© 2026 kaliwaru.net · Sumber kanonik: https://github.com/richopctn/kaliwaru
