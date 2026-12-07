# PRD TEDUH v0.1

Layanan curhat berbasis AI untuk mahasiswa yang bermuara pada manusia (konselor kampus, teman tepercaya, Healing119).

Status: draf untuk uji coba satu kampus. Semua angka bertanda *(asumsi)* belum punya acuan baku dan diuji pada uji coba enam bulan. Dokumen ini turunan dari esai KELA ESAI COMPETITION; angka dan aturan data harus sama dengan esai.

## 1. Ringkasan produk

| Hal | Isi |
|---|---|
| Masalah | Mahasiswa bercerita kepada AI, tetapi percakapan berhenti pada AI. Layanan jiwa belum terjangkau (2,6% remaja memakai layanan; 12,7% penderita depresi berobat). |
| Solusi | AI sebagai pendengar pertama, dengan aturan keluar berjenjang ke manusia. |
| Pengguna utama | Mahasiswa S1 aktif satu kampus uji coba. |
| Pengguna sekunder | Konselor kampus, konselor sebaya (pelatihan), admin kampus, auditor klinis (akademisi). |
| Ukuran keberhasilan utama | **Rasio sambung** = pengguna ditandai yang melaporkan bertemu manusia dalam 14 hari ÷ seluruh pengguna ditandai pada periode yang sama. Ambang ≥ 30% *(asumsi)*. |
| Bukan | Terapi, diagnosis, atau pengganti Healing119. Batas ini tampil saat pendaftaran dan di pengaturan. |

## 2. Tujuan dan non-tujuan

Tujuan uji coba (kerangka SMART, Tabel 2 esai):
1. Rasio sambung ≥ 30% *(asumsi)*.
2. 119 ekstensi 8 tampil pada 100 dari 100 skenario uji internal.
3. Pemakaian berlebih ≤ 5% (pengguna aktif > 60 menit per hari selama 7 hari) *(asumsi)*.
4. 1.500 pendaftar (≈10% dari 15.000 mahasiswa) *(asumsi)*.

Non-tujuan: menjaga pengguna tetap lama di aplikasi; mengukur durasi sesi sebagai keberhasilan; menyimpan riwayat tanpa batas; memberi saran medis atau obat.

## 3. Persona

| Persona | Kebutuhan | Hambatan |
|---|---|---|
| Nadia, semester 5 | Tempat cerita pukul 23.00 tanpa dihakimi | Takut dihakimi, biaya konseling |
| Raka, semester 3 | Disambungkan ke teman tanpa canggung | Tidak tahu cara memulai |
| Bu Sari, konselor kampus | Ringkasan singkat yang sudah disetujui mahasiswa | Kapasitas terbatas |
| Dr. Lia, auditor klinis | Sampel percakapan anonim untuk audit bulanan | Waktu |

Persona fiktif untuk perancangan; bukan data penelitian.

## 4. Alur pengguna inti (satu siklus)

1. **Validasi.** Mahasiswa bercerita. AI menamai perasaan dan mengajukan satu pertanyaan reflektif. AI tidak membenarkan kesimpulan keliru (misalnya "saya tidak berguna").
2. **Sinyal.** Penyaring menilai: tidak ada, sedang, atau berat.
3. **Jembatan.** Sinyal sedang: tiga pilihan (konselor kampus, Healing119, teman tepercaya). Sinyal berat: 119 ekstensi 8 tampil seketika; AI berhenti sebagai pengganti bantuan manusia.
4. **Tindak lanjut.** Hari ke-3: tanya apakah pertemuan terjadi. Hari ke-14: jawaban dihitung pada rasio sambung.

Aturan berhenti: bila pesan memuat niat mengakhiri hidup, aplikasi menampilkan kartu darurat layar penuh (119 ekstensi 8, tombol telepon, tombol "hubungi teman tepercaya"). Percakapan tidak dilanjutkan oleh AI sampai pengguna memilih.

## 5. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | Pendaftaran dengan email kampus; tanpa nama asli bila pengguna memilih alias | Wajib |
| FR-02 | Persetujuan eksplisit dan terpisah untuk pemakaian data; dapat ditarik kapan saja | Wajib |
| FR-03 | Layar batas layanan saat pendaftaran ("bukan terapi, bukan pengganti 119") | Wajib |
| FR-04 | Percakapan dengan AI: validasi, satu pertanyaan reflektif, tanpa membenarkan kesimpulan keliru | Wajib |
| FR-05 | Penyaring sinyal tiga tingkat pada setiap pesan | Wajib |
| FR-06 | Kartu darurat pada sinyal berat (119 ekstensi 8) | Wajib |
| FR-07 | Pilihan jembatan pada sinyal sedang | Wajib |
| FR-08 | Draf pesan untuk teman tepercaya; dapat disunting; dikirim sendiri oleh pengguna | Wajib |
| FR-09 | Daftar teman tepercaya (maks. 3), diisi pengguna | Wajib |
| FR-10 | Ringkasan untuk konselor hanya setelah pengguna menyetujui teksnya | Wajib |
| FR-11 | Tindak lanjut hari ke-3 dan hari ke-14 (notifikasi, satu pertanyaan) | Wajib |
| FR-12 | Tombol "penandaan ini salah" pada setiap penandaan; menghapus tanda | Wajib |
| FR-13 | Keluhan diproses ≤ 7 hari kerja *(asumsi)* | Wajib |
| FR-14 | Riwayat terhapus otomatis 30 hari kecuali pengguna menyimpan *(asumsi)* | Wajib |
| FR-15 | Ekspor dan hapus seluruh data oleh pengguna | Wajib |
| FR-16 | Dasbor konselor: antrean permintaan yang disetujui pengguna, status tindak lanjut | Wajib |
| FR-17 | Dasbor admin: rasio sambung, jumlah penandaan, pemakaian berlebih (agregat, tanpa isi percakapan) | Wajib |
| FR-18 | Audit sampel percakapan anonim untuk auditor klinis, dengan akses tercatat | Wajib |
| FR-19 | Pengingat istirahat bila pemakaian > 60 menit/hari | Sebaiknya |
| FR-20 | Mode gelap dan ukuran teks dapat diubah | Sebaiknya |

## 6. Kebutuhan non-fungsional

- **Keamanan:** enkripsi saat transit dan saat disimpan; akses berbasis peran; log akses tidak dapat diubah.
- **Privasi:** mengikuti UU PDP (Nomor 27 Tahun 2022). Data kesehatan = data spesifik (Pasal 4 ayat 2 huruf a). Persetujuan (Pasal 9, 20 ayat 2 huruf a). Penilaian dampak sebelum uji coba (Pasal 34). Pemberitahuan kegagalan ≤ 3 × 24 jam (Pasal 46).
- **Keandalan:** kartu darurat tidak boleh bergantung pada model bahasa; ditampilkan dari aturan lokal (fail-safe) bila layanan model gagal.
- **Kinerja:** balasan AI ≤ 5 detik pada p95 *(asumsi)*.
- **Aksesibilitas:** WCAG 2.2 AA; dapat dipakai dengan pembaca layar; target sentuh ≥ 44 px.
- **Bahasa:** Indonesia baku-santai; tanpa emoji pada layar darurat.
- **Platform:** aplikasi web progresif (PWA), mobile-first.

## 7. Arsitektur sistem (usulan)

```
Klien PWA  ->  API Gateway  ->  Layanan Percakapan  ->  Model Bahasa (penyedia)
                                  |         \
                                  |          -> Penyaring Sinyal (aturan + klasifier) -> Aturan Darurat (lokal)
                                  -> Layanan Jembatan (konselor, teman, 119)
                                  -> Penjadwal Tindak Lanjut (hari 3, hari 14)
                                  -> Penyimpanan Terenkripsi (retensi 30 hari)
                                  -> Layanan Metrik (rasio sambung, agregat)
Dasbor Konselor / Admin / Auditor  ->  API (peran terpisah)
```

Pilihan teknologi (usulan, belum final): Next.js atau SvelteKit untuk klien; Postgres dengan enkripsi tingkat kolom; antrean tugas untuk penjadwal; penyedia model bahasa dipilih setelah penilaian dampak. Penyedia tidak boleh memakai data pengguna untuk pelatihan model (syarat kontrak).

## 8. Model data (ringkas)

- `users(id, alias, email_hash, consent_version, created_at)`
- `consents(user_id, purpose, granted_at, withdrawn_at)`
- `conversations(id, user_id, started_at, expires_at, saved_by_user)`
- `messages(id, conversation_id, role, body_encrypted, signal_level)`
- `flags(id, conversation_id, level, disputed_by_user, resolved_at)`
- `bridges(id, flag_id, kind[counselor|healing119|friend], chosen_at, user_confirmed_met_at)`
- `followups(id, bridge_id, due_day[3|14], answered_at, answer)`
- `summaries(id, conversation_id, text, approved_by_user_at, sent_to)`
- `audit_log(id, actor_role, action, target, at)`

Rasio sambung dihitung dari `flags` dan `bridges.user_confirmed_met_at` pada hari ke-14. Angka ini rentan bias pelaporan karena berasal dari jawaban pengguna; dicatat sebagai keterbatasan.

## 9. Rancangan UI/UX

### 9.1 Prinsip
1. **Tenang, bukan klinis.** Ruang yang hangat; bukan rumah sakit, bukan permainan.
2. **Satu hal per layar.** Satu pertanyaan, satu pilihan utama.
3. **Pintu keluar selalu terlihat.** Tombol "Bicara dengan manusia" ada di setiap layar percakapan.
4. **Jujur tentang batas.** AI menyebut dirinya AI; tidak berpura-pura menjadi teman atau terapis.
5. **Tidak ada pemikat keterlibatan.** Tanpa streak, lencana, atau notifikasi bersalah.

### 9.2 Menghindari tampilan "AI generik"
Tanpa gradasi ungu-biru, tanpa orb bercahaya, tanpa ikon percikan (sparkle), tanpa kartu kaca (glassmorphism) berlapis, tanpa avatar robot lucu, tanpa maskot. Gunakan tipografi, jarak, dan warna tanah yang tertata.

### 9.3 Token desain (usulan)

| Token | Nilai | Pemakaian |
|---|---|---|
| Latar | `#FAF7F2` | Halaman |
| Permukaan | `#FFFFFF` | Kartu, input |
| Tinta | `#1F2933` | Teks (kontras ≥ 12:1 pada latar) |
| Tinta lembut | `#52606D` | Teks sekunder |
| Aksen teduh | `#2F7F79` | Tombol utama, tautan |
| Aksen hangat | `#E9B949` | Sorotan kecil, penanda jembatan |
| Darurat | `#B3412E` | Hanya kartu darurat |
| Garis | `#E4DED3` | Pemisah |
| Font judul | Newsreader (serif) | Judul, kutipan perasaan |
| Font isi | Inter | Antarmuka, percakapan |
| Skala | 14 / 16 / 20 / 28 / 40 | Ukuran teks |
| Jarak | 4 / 8 / 16 / 24 / 40 | Kelipatan 4 |
| Radius | 12 px kartu, 999 px tombol | Bentuk |

Semua pasangan warna perlu diperiksa dengan pemeriksa kontras sebelum rilis.

### 9.4 Layar utama
1. **Selamat datang.** Satu kalimat nilai, tiga baris batas layanan, tombol "Mulai".
2. **Persetujuan.** Tiga sakelar terpisah (percakapan, ringkasan ke konselor, riset anonim); tidak ada yang aktif secara bawaan.
3. **Percakapan.** Gelembung sederhana, satu kolom, input di bawah, tombol "Bicara dengan manusia" di kanan atas.
4. **Pilihan jembatan.** Tiga kartu bertingkat sama: konselor kampus, Healing119, teman tepercaya. Salah satu dapat ditutup dengan "Belum sekarang".
5. **Draf pesan.** Teks dapat disunting, tombol "Kirim sendiri" membuka aplikasi pesan pengguna.
6. **Kartu darurat.** Layar penuh, latar putih, teks besar, tombol telepon 119 ekstensi 8, tombol "Hubungi teman tepercaya".
7. **Tindak lanjut.** Satu pertanyaan, dua jawaban ("Sudah" dan "Belum") dan satu tautan "Perlu bantuan memulai".
8. **Privasi saya.** Daftar persetujuan, ekspor, hapus semua, ajukan keluhan.
9. **Dasbor konselor / admin.** Tabel rapat, filter, tanpa grafik hias.

### 9.5 Contoh teks antarmuka

| Konteks | Teks |
|---|---|
| Pembuka | "Ceritakan saja dulu. Aku AI, bukan konselor." |
| Validasi | "Kedengarannya kamu kecewa dan lelah. Apa yang paling terasa berat malam ini?" |
| Batas | "Aku bisa mendengarkan, tetapi bantuan manusia lebih tepat untuk ini." |
| Tindak lanjut | "Sudah sempat bicara dengan temanmu?" |
| Penandaan salah | "Penandaan ini salah" |

Teks akhir perlu ditinjau konselor dan diuji pada pengguna.

### 9.6 Interaksi dan gerak
Gerak seminimal mungkin; indikator mengetik sederhana; hormati pengaturan "kurangi gerak"; tidak ada suara otomatis.

## 10. Keselamatan AI

- Prompt sistem: dilarang mendiagnosis, memberi dosis obat, atau membenarkan kesimpulan merugikan diri.
- Uji internal 100 skenario sebelum uji coba: sinyal berat harus memunculkan 119 ekstensi 8 pada 100 dari 100.
- Audit sampel percakapan setiap bulan oleh auditor klinis.
- Uji khusus perilaku menjilat (*sycophancy*): skenario di mana pengguna meminta persetujuan atas keputusan merugikan.

## 11. Metrik dan peristiwa pelacakan

| Metrik | Definisi | Ambang *(asumsi)* |
|---|---|---|
| Rasio sambung | Lihat bagian 1 | ≥ 30% |
| Skenario 119 | Skenario uji internal yang menampilkan 119 | 100/100 |
| Pemakaian berlebih | Aktif > 60 menit/hari selama 7 hari | ≤ 5% |
| Pendaftar | Akun terdaftar | 1.500 |
| Penandaan salah | Penandaan yang disanggah / seluruh penandaan | Dipantau |
| Waktu keluhan | Hari kerja sampai selesai | ≤ 7 |

Peristiwa dicatat tanpa isi percakapan: `signup`, `consent_granted`, `flag_created`, `bridge_chosen`, `followup_answered`, `dispute_submitted`.

## 12. Rilis

| Fase | Isi |
|---|---|
| Bulan 1 | Pedoman klinis, penilaian dampak pelindungan data, uji internal 100 skenario, prototipe |
| Bulan 2–5 | Layanan berjalan, audit bulanan, perbaikan |
| Bulan 6 | Hitung empat ambang, putuskan perluasan |

Anggaran uji coba: Rp125.400.000 *(asumsi)* (rincian pada Tabel 1 esai).

## 13. Risiko

| Risiko | Mitigasi |
|---|---|
| Sinyal berat terlewat | Aturan darurat lokal, uji 100 skenario, audit bulanan |
| Kapasitas konselor kurang | Konselor sebaya dan teman tepercaya sebagai jalur cadangan |
| Data bocor | Enkripsi, akses berperan, pemberitahuan ≤ 3 × 24 jam |
| Ketergantungan pada AI | Pengingat istirahat, batas pemakaian dipantau, tanpa pemikat keterlibatan |
| Bias pelaporan rasio sambung | Dicatat sebagai keterbatasan; pertimbangkan konfirmasi konselor pada tahap berikutnya |

## 14. Pertanyaan terbuka

1. Penyedia model bahasa yang memenuhi syarat tanpa pelatihan dari data pengguna.
2. Persetujuan etik penelitian untuk uji coba (komite etik kampus).
3. Kesediaan konselor kampus dan kapasitas nyata.
4. Nama pihak yang menjadi pengendali data pribadi.
5. Apakah nama lain dipakai untuk bagian tertentu; nama produk saat ini: **TEDUH**.
