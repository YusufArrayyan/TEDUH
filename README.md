# TEDUH

Demo PWA untuk esai berdasarkan [PRD TEDUH](PRD_TEDUH.md). Gunakan data dan kalimat contoh pada demo.

## Menjalankan

Gunakan Node.js 24 dan jalankan `npm start`. Buka http://localhost:3000. `npm run check` memeriksa sintaksis.

## Alur demo

Mulai dari pengenalan layanan, email contoh, dan persetujuan. Pilih salah satu skenario percakapan. Skenario sedang menunjukkan opsi dukungan, draf untuk teman, dan pratinjau ringkasan konselor. Skenario berat menunjukkan tampilan bantuan segera dan menghentikan percakapan contoh. Menu demo menyediakan tampilan konselor, admin, dan auditor.

Pesan dan pengaturan demo berlaku di memori tab. Balasan dan sinyal dipilih dari skenario yang disiapkan. Tombol layanan luar memperagakan tindakan tanpa menghubungi siapa pun. Akun kampus, layanan model, pengamanan dan penyimpanan data klinis, hubungan dengan konselor, serta pemeriksaan keselamatan masih merupakan kebutuhan sebelum uji coba kampus. PRD tidak mendefinisikan koneksi dengan perangkat IoT.

## Render

Buat Blueprint dari repo ini. `render.yaml` menerbitkan folder `public` sebagai situs statis setelah pemeriksaan sintaksis. Server Node lokal hanya untuk pengembangan.


## Materi demo dan esai

- [Video demo dengan narasi bahasa Indonesia](output/video/demo-teduh.mp4) dan [subtitel](output/video/teduh-subtitle-id.srt)
- [Panduan visual penggunaan](output/pdf/panduan-visual-teduh.pdf)
- [Paket 22 mockup ponsel](output/mockup/mockup-mobile-teduh.zip)
- [Mockup gabungan ponsel dan desktop untuk esai](output/mockup/teduh-mobile-pc-untuk-esai.png)
