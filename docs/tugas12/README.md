# Tugas 12: Testing dan Optimisasi Performa

Proyek: **SinemaList**, aplikasi daftar tontonan film (frontend React + Vite, backend NestJS + PostgreSQL).

- Nama: Yohana Chrismadea Barus
- NIM: 103022400097

Sebelum tugas ini, frontend dari Tugas 6 masih memakai data lokal. Di tugas ini frontend saya sambungkan ke backend (`http://localhost:3000`), lalu logika pentingnya saya pindahkan ke fungsi murni di `frontend/src/utils` supaya bisa diuji.

## 1. Fungsi yang diuji dan kontraknya

| Fungsi | Yang seharusnya terjadi | Yang tidak boleh terjadi |
|---|---|---|
| `validateFilm(values)` di `validasiFilm.js` | Mengembalikan `{ valid, errors, data }`. Judul dan genre wajib, tahun bilangan bulat 1900 sampai 2030, rating 0 sampai 10 (koma seperti `8,5` diterima). Kalau valid, `data` berisi nilai yang sudah dirapikan (tahun dan rating jadi angka). | Data yang salah lolos sebagai valid, atau fungsi error saat input `null`. |
| `filterFilms(films, { query, status, genre })` di `filterFilms.js` | Mengembalikan array baru berisi film yang cocok. Kata kunci dicari di judul dan genre tanpa membedakan huruf besar/kecil, bisa digabung dengan filter status dan genre. | Mengubah array asli, atau error kalau input bukan array. |
| `hitungRingkasan(films)` di `hitungRingkasan.js` | Mengembalikan total, jumlah sudah dan belum ditonton, dan rata-rata rating dibulatkan 1 angka di belakang koma. | Rating yang bukan angka ikut dihitung, atau hasil `NaN` untuk daftar kosong (seharusnya `null`). |

## 2. Unit test (Vitest)

Test ditulis dengan pola Arrange-Act-Assert, ada di sebelah file fungsinya (`*.test.js`). Total 17 test:

- `validasiFilm.test.js` (6 test): form benar, rating pakai koma, judul dan genre kosong, tahun tidak valid, batas rating 0 dan 10 serta 10.5 dan teks, input `null`.
- `filterFilms.test.js` (6 test): cari judul tanpa beda huruf besar/kecil, cari di genre, gabungan status dan genre, kata kunci hanya spasi, tidak ada yang cocok dan array asli tidak berubah, input bukan array.
- `hitungRingkasan.test.js` (5 test): hitungan normal, pembulatan rata-rata, daftar kosong, rating bukan angka, input bukan array.

Cara menjalankan:

```
cd frontend
npm install
npm test
```

Hasilnya 3 file test dan 17 test lulus:

![Hasil unit test](screenshots/01-hasil-unit-test.png)

## 3. Audit Lighthouse sebelum optimisasi

Supaya daftarnya panjang seperti pemakaian sebenarnya, database saya isi 300 film contoh dengan `node docs/tugas12/isi-film-contoh.mjs` (jadi total 306 film). Audit dijalankan pada hasil `npm run build` + `npm run preview`, mode mobile, dalam dua langkah:

1. **Navigasi**: membuka halaman utama.
2. **Rentang waktu**: mengetik "film contoh 2" di kolom cari, untuk mengukur respons saat mengetik.

Audit dijalankan 5 kali, angka di tabel adalah nilai tengahnya (median). Laporan lengkapnya ada di [lighthouse-sebelum.html](lighthouse-sebelum.html) dan [lighthouse-sesudah.html](lighthouse-sesudah.html), angka tiap run di file `*-semua-run.json`.

Skor performa sebelum optimisasi sudah 100, karena aplikasinya kecil dan dijalankan di localhost:

![Skor sebelum](screenshots/02-lh-sebelum-skor.png)

Rekomendasi teratas dari Lighthouse:

1. **Ukuran DOM besar**: semua 306 film dirender sekaligus, jadi halaman punya 2.829 elemen.
2. **Permintaan pemblokiran render**: file CSS menahan render awal, perkiraan penghematan 140 md.
3. **JavaScript yang tidak digunakan**: perkiraan penghematan 37 KiB dari bundle utama.

![Rekomendasi Lighthouse](screenshots/03-lh-sebelum-rekomendasi.png)

![Ukuran DOM sebelum](screenshots/04-lh-sebelum-ukuran-dom.png)

![Mengetik sebelum](screenshots/05-lh-sebelum-mengetik.png)

## 4. Optimisasi yang diterapkan

1. **Muat lebih banyak (load more).** Daftar hanya menampilkan 12 film dulu, lalu bertambah 12 setiap tombol "Muat lebih banyak" ditekan (`App.jsx`, `FilmList.jsx`).
2. **Debouncing pencarian.** Hook `useDebouncedValue` (300 ms) membuat filter baru dijalankan setelah pengguna berhenti mengetik, bukan di setiap huruf.
3. **Menghindari render ulang berlebihan.** `useMemo` untuk hasil filter, ringkasan, daftar genre, dan potongan halaman. `useCallback` untuk handler, lalu `FilmCard` dan `FilmList` dibungkus `memo`, jadi kartu film yang datanya tidak berubah tidak dirender ulang.
4. **Favicon lebih kecil.** Favicon bawaan Vite (9,5 KB) diganti ikon SinemaList sederhana (157 byte).

## 5. Hasil sesudah optimisasi

| Metrik (median 5 run) | Sebelum | Sesudah |
|---|---|---|
| Skor performa | 100 | 100 |
| Jumlah elemen DOM | 2.829 | 186 |
| Total Blocking Time saat membuka halaman | 18 md | 0 md |
| Kerja main thread saat membuka halaman | 0,78 dtk | 0,57 dtk |
| Tugas panjang saat membuka halaman | 3 | 2 |
| Interaction to Next Paint saat mengetik | 72 md | 33 md |
| Kerja main thread saat mengetik | 0,58 dtk | 0,34 dtk |

![Skor sesudah](screenshots/06-lh-sesudah-skor.png)

![Ukuran DOM sesudah](screenshots/07-lh-sesudah-ukuran-dom.png)

![Mengetik sesudah](screenshots/08-lh-sesudah-mengetik.png)

**Kenapa berdampak:**

- Skornya tetap 100 karena dari awal sudah 100, jadi perbedaannya terlihat di metrik detail.
- Elemen DOM turun dari 2.829 ke 186 karena hanya 12 kartu film yang dirender di awal, bukan 306. Browser jadi lebih sedikit menghitung gaya dan tata letak, sehingga Total Blocking Time dan kerja main thread saat membuka halaman ikut turun.
- Saat mengetik, debounce membuat pencarian hanya diproses setelah jeda 300 ms. `useMemo` dan `memo` membuat hanya kartu yang berubah yang dirender ulang. Hasilnya INP turun dari 72 md ke 33 md, jadi kolom cari terasa lebih responsif.
- Rekomendasi CSS yang memblokir render dan JavaScript yang tidak digunakan belum saya ubah. CSS-nya hanya 1,9 KiB, dan JavaScript yang "tidak digunakan" ada di bundle utama yang isinya kebanyakan library React, jadi dampaknya kecil untuk aplikasi sekecil ini.

## 6. Tampilan desktop dan mobile

| Desktop | Cari dan filter |
|---|---|
| ![Desktop](screenshots/09-tampilan-desktop.png) | ![Cari dan filter](screenshots/10-cari-dan-filter.png) |

| Mobile (atas) | Mobile (daftar) | Mobile (muat lebih banyak) |
|---|---|---|
| ![Mobile 1](screenshots/11-tampilan-mobile-1.png) | ![Mobile 2](screenshots/12-tampilan-mobile-2.png) | ![Mobile 3](screenshots/13-tampilan-mobile-muat-lagi.png) |
