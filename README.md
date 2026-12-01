# Egrow Tools — MCP untuk ChatGPT (Cloudflare Worker)

Kumpulan tools pembuat konten yang jalan di dalam ChatGPT. Tampilan menu dan form tetap seperti sebelumnya,
isi prompt tetap di folder `data/`.

## Cara kerja
1. Di ChatGPT, tool `tampilkan_tools` menampilkan menu, lalu form brief (widget).
2. User isi brief dan tekan **Mulai**. Brief terkirim ke chat.
3. ChatGPT memanggil `buat_konten`, yang mengembalikan instruction + knowledge dari `data/` + brief,
   lalu ChatGPT langsung menulis hasilnya.

User juga bisa langsung mengetik, misalnya "buatkan animasi AI tentang kucing".

## Deploy ke Cloudflare Workers
Worker tidak bisa membaca folder `data/` saat berjalan, jadi isinya dibundel otomatis saat deploy
(`scripts/build-catalog.js`, dipanggil dari `wrangler.toml`).

**Lewat GitHub (Workers Builds):** Workers & Pages → Create → Import a repository → pilih repo ini.
Build command boleh kosong (sudah diatur di `wrangler.toml`). Deploy command: `npx wrangler deploy`.
Nama Worker di dashboard harus sama dengan `name` di `wrangler.toml` (`egrow-tools-mcp`), ubah kalau perlu.

**Lewat terminal:** `npm install` lalu `npm run deploy`.

Setelah jadi:
1. Buka `https://egrow-tools-mcp.AKUN.workers.dev/` untuk memastikan server aktif.
   Pratinjau tampilan ada di `/preview` (langsung ke form: `/preview?tool=animasiai`).
2. Di ChatGPT: aktifkan Developer mode (Settings → Apps / Connectors → Advanced), buat app baru
   dengan URL `https://egrow-tools-mcp.AKUN.workers.dev/mcp` dan autentikasi "No authentication".

## Kunci akses (opsional, disarankan)
Karena knowledge adalah produk, endpoint bisa dikunci. Di Cloudflare: Worker → Settings → Variables and Secrets →
tambah secret `MCP_KEY` berisi teks rahasia. Lalu pakai URL `.../mcp?key=TEKS_RAHASIA` di ChatGPT.

## Menambah / mengubah tools (sama seperti sebelumnya)
Salin `data/_template`, ganti namanya, isi `input.js`, `opsi.js`, `prompt.js`. Commit, lalu Cloudflare deploy ulang.
Format ketiga file itu tidak berubah. Folder berawalan `_` tidak tampil.
Setelah menambah tools baru, buka pengaturan app di ChatGPT lalu Refresh agar daftarnya terbaca ulang.

## Teks tampilan
Edit `data/_site.md`: `brand`, `tagline`, `title`, `logo`, `back_label`, `start_label`.
File logo ditaruh di folder `data/` (pakai gambar kecil, sekitar 200px).

## Uji lokal (opsional)
    node scripts/build-catalog.js
    node dev.js      # MCP di http://localhost:3000/mcp, pratinjau di /preview
    npm test
