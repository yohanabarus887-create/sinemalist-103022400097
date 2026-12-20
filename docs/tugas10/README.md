# Tugas 10: SinemaList API dengan PostgreSQL dan Prisma

**SinemaList** adalah REST API untuk mencatat daftar tontonan film: judul, genre, tahun rilis, rating, dan status sudah ditonton atau belum. Proyek ini melanjutkan tugas Pekan 9 (REST API NestJS yang datanya masih disimpan di array). Pada Pekan 10, data dipindahkan ke **PostgreSQL** menggunakan **Prisma ORM**, sehingga data tetap tersimpan walaupun server dimatikan lalu dijalankan lagi.

- Nama: Yohana Chrismadea Barus
- NIM: 103022400097
- Mata kuliah: Perancangan dan Pemrograman Web

## Teknologi

- NestJS 11 (TypeScript)
- PostgreSQL
- Prisma ORM 6 (`@prisma/client`)
- class-validator untuk validasi body request

## Struktur folder

```
prisma/
  schema.prisma        model Film
  migrations/          hasil npx prisma migrate dev
  seed.js              isi 6 film awal dari src/films.json
src/
  prisma/              PrismaService (provider) dan PrismaModule
  films/               controller, service, dto, entity untuk CRUD film
  statistik/           endpoint tambahan (count, aggregate, groupBy)
  films.json           data awal untuk seed
docs/screenshots/      screenshot setiap tahapan
```

## Model data

Model `Film` di `prisma/schema.prisma` menjadi tabel `films`:

| Field | Tipe | Keterangan |
|---|---|---|
| id | String (UUID) | primary key, dibuat otomatis |
| judul | String | wajib |
| genre | String | wajib |
| tahun | Int | 1900 sampai 2030 |
| rating | Float | 0 sampai 10 |
| sudahDitonton | Boolean | default `false` |
| dibuatPada | DateTime | diisi otomatis saat data dibuat |
| diubahPada | DateTime | diperbarui otomatis saat data diubah |

## Endpoint

| Method | URL | Keterangan |
|---|---|---|
| GET | `/films` | semua film |
| GET | `/films?ditonton=true` atau `false` | filter film (query `where`) |
| GET | `/films/:id` | satu film, 404 jika tidak ada |
| POST | `/films` | tambah film, 400 jika data tidak valid |
| PATCH | `/films/:id` | ubah sebagian data film |
| DELETE | `/films/:id` | hapus film |
| GET | `/statistik/films` | total film, jumlah sudah dan belum ditonton, rata-rata rating, jumlah per genre |
| GET | `/statistik/films?minRating=8` | statistik yang sama, khusus film dengan rating minimal 8 |

Kode `films.controller.ts` tidak diubah dari Pekan 9. Yang berubah hanya `films.service.ts`, yang sekarang memakai `PrismaService` alih-alih array.

## Cara menjalankan

1. Pastikan PostgreSQL sudah berjalan di komputer.
2. Salin `.env.example` menjadi `.env`, lalu isi password PostgreSQL kamu.
3. Install dependency:
   ```
   npm install
   ```
4. Buat database dan tabel dengan migrasi:
   ```
   npx prisma migrate dev --name init_films
   ```
5. Isi data awal (6 film):
   ```
   npx prisma db seed
   ```
6. Jalankan server di `http://localhost:3000`:
   ```
   npm run start:dev
   ```
7. Uji endpoint dengan Postman: import `SinemaList.postman_collection.json` (di folder utama).

Di Windows PowerShell, pakai `npm.cmd` dan `npx.cmd` jika muncul error "running scripts is disabled".

## Screenshot

Semua gambar ada di folder [`docs/screenshots`](../screenshots).

### 1. Model Prisma dan migrasi

Model `Film` di `prisma/schema.prisma`:

![Model Film di schema.prisma](../screenshots/01-kode-schema-prisma.png)

File SQL hasil `npx prisma migrate dev --name init_films`, yang membuat tabel `films`:

![migration.sql](../screenshots/02-migration-sql.png)

Tabel `films` di pgAdmin setelah migrasi dan seed (6 film awal):

![Data awal di pgAdmin](../screenshots/03-pgadmin-data-awal.png)

### 2. PrismaService dan service film

`PrismaService` sebagai provider yang terhubung ke database:

![prisma.service.ts](../screenshots/04-kode-prisma-service.png)

`films.service.ts` sekarang memakai Prisma Client, bukan array:

![films.service.ts](../screenshots/05-kode-films-service.png)

`films.controller.ts` sama seperti Pekan 9, tidak ada yang diubah:

![films.controller.ts](../screenshots/06-kode-films-controller.png)

### 3. Pengujian CRUD di Postman

GET `/films`:

![GET /films](../screenshots/07-get-films.png)

GET `/films/3`:

![GET /films/3](../screenshots/08-get-film-3.png)

GET `/films/99`, id tidak ada sehingga hasilnya 404:

![GET /films/99](../screenshots/09-get-film-99-404.png)

POST `/films` dengan data valid, hasilnya 201 dan id dibuat otomatis (UUID):

![POST /films](../screenshots/10-post-film-201.png)

POST `/films` dengan data tidak valid, hasilnya 400 beserta pesan kesalahan:

![POST tidak valid](../screenshots/11-post-invalid-400.png)

PATCH `/films/3` untuk mengubah status menjadi sudah ditonton:

![PATCH /films/3](../screenshots/12-patch-film-3.png)

DELETE `/films/6`:

![DELETE /films/6](../screenshots/13-delete-film-6.png)

GET `/films?ditonton=true`, filter dengan `where`:

![Filter ditonton](../screenshots/14-filter-ditonton.png)

### 4. Endpoint tambahan: statistik

Query lanjutan dengan `count`, `aggregate` (rata-rata), dan `groupBy`:

![statistik.service.ts](../screenshots/15-kode-statistik-service.png)

GET `/statistik/films`:

![GET /statistik/films](../screenshots/16-statistik.png)

GET `/statistik/films?minRating=8`:

![GET /statistik/films?minRating=8](../screenshots/17-statistik-minrating.png)

### 5. Data tersimpan di PostgreSQL

Isi tabel `films` di pgAdmin setelah pengujian: film 3 sudah ditonton, Dilan 1990 terhapus, dan Agak Laen bertambah:

![Data setelah CRUD](../screenshots/18-pgadmin-data-setelah-crud.png)

Server dimatikan. Postman tidak bisa terhubung ke `localhost:3000`:

![Server dimatikan](../screenshots/19a-server-dimatikan.png)

Server dijalankan lagi dengan `npm run start:dev`:

![Server dijalankan lagi](../screenshots/19b-server-jalan-lagi.png)

GET `/films` setelah server dijalankan ulang. Datanya masih sama: Agak Laen tetap ada dan Dilan 1990 tetap terhapus. Artinya data benar-benar tersimpan di database, bukan di memori:

![GET /films setelah restart](../screenshots/20-get-films-setelah-restart.png)

### 6. Tampilan desktop dan mobile

Respons `GET /films` di browser, tampilan desktop:

![Tampilan desktop](../screenshots/21-tampilan-desktop.png)

Tampilan mobile:

<img src="../screenshots/22-tampilan-mobile.png" alt="Tampilan mobile" width="320">
