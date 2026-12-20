# Tugas 4: Kerangka Tampilan SinemaList dengan Bootstrap

Kerangka tampilan (frontend skeleton) SinemaList dibuat dengan HTML dan **Bootstrap 5.3**. Halaman ini belum terhubung ke backend, jadi semua datanya masih ditulis langsung di HTML.

## 1. Studi kasus

**SinemaList** adalah aplikasi untuk mencatat daftar tontonan film. Setiap film punya judul, genre, tahun rilis, rating (0 sampai 10), dan status sudah ditonton atau belum. Aplikasi ini yang akan dikembangkan sampai Pekan 14 (frontend React, backend NestJS, database PostgreSQL, fitur AI, lalu deploy).

## 2. Halaman yang dibuat

Semua file ada di folder [`kerangka-bootstrap`](../../kerangka-bootstrap). Cara membuka: klik dua kali `kerangka-bootstrap/index.html`, atau buka lewat Live Server di VS Code. File Bootstrap sudah disimpan di `assets/`, jadi tidak perlu internet.

| Halaman | File | Isi |
|---|---|---|
| Dashboard | `index.html` | layout grid: 4 kartu ringkasan (`col-6 col-md-3`), daftar film baru (`col-lg-8`), jumlah film per genre (`col-lg-4`), dan kartu rencana tonton (`col-12 col-sm-6 col-lg-4`) |
| Daftar film | `daftar.html` | kolom cari dan filter, tabel film di dalam `table-responsive`, dan pagination |
| Tambah film | `tambah.html` | form tambah film (judul, genre, tahun, rating, sudah ditonton) |
| Masuk | `masuk.html` | form login |

Navigasi memakai `navbar navbar-expand-lg`. Di layar lebar menu tampil berjajar, sedangkan di HP menu disembunyikan dan baru muncul setelah tombol hamburger ditekan.

## 3. Tampilan desktop dan mobile

Desktop diambil di lebar 1366 px, mobile di lebar 390 px.

### Dashboard

| Desktop | Mobile |
|---|---|
| ![Dashboard desktop](screenshots/01-dashboard-desktop.png) | ![Dashboard mobile](screenshots/02-dashboard-mobile.png) |

Menu navbar di HP setelah tombol hamburger ditekan:

<img src="screenshots/03-navbar-mobile-terbuka.png" alt="Navbar mobile terbuka" width="320">

### Daftar film

| Desktop | Mobile |
|---|---|
| ![Daftar desktop](screenshots/04-daftar-film-desktop.png) | ![Daftar mobile](screenshots/05-daftar-film-mobile.png) |

### Form tambah film

| Desktop | Mobile |
|---|---|
| ![Form tambah desktop](screenshots/06-form-tambah-desktop.png) | ![Form tambah mobile](screenshots/07-form-tambah-mobile.png) |

### Form masuk

| Desktop | Mobile |
|---|---|
| ![Form masuk desktop](screenshots/08-form-masuk-desktop.png) | ![Form masuk mobile](screenshots/09-form-masuk-mobile.png) |

## 4. Alasan memilih Bootstrap

SinemaList isinya kebanyakan form, tabel, kartu, dan navbar. Semua komponen itu sudah tersedia di Bootstrap, jadi kerangka bisa langsung disusun tanpa menulis CSS dari nol. Navbar yang bisa dilipat di HP juga sudah jalan karena JavaScript Bootstrap. Sistem grid `container`, `row`, dan `col` juga cocok untuk dashboard yang jumlah kolomnya berubah dari HP ke desktop. Bootstrap juga bisa dipakai cukup dengan menautkan file CSS dan JS, tanpa proses build, jadi cocok untuk tahap kerangka seperti ini.
