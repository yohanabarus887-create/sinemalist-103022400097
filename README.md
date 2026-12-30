# SinemaList

**SinemaList** adalah aplikasi web untuk mencatat daftar tontonan film: judul, genre, tahun rilis, rating, dan status sudah ditonton atau belum. Proyek ini dikembangkan bertahap di mata kuliah Perancangan dan Pemrograman Web.

- Nama: Yohana Chrismadea Barus
- NIM: 103022400097
- Kelas: SE-48-01

**Aplikasi online:** https://sinemalist-103022400097.vercel.app (frontend) dan https://sinemalist-103022400097-api.vercel.app (backend API).

## Tahapan proyek

| Tugas | Isi | Dokumentasi |
|---|---|---|
| Tugas 4 | Kerangka tampilan dengan Bootstrap 5 | [docs/tugas4](docs/tugas4/README.md) |
| Tugas 6 | Frontend React (Vite): component, state daftar film, form tambah | [frontend](frontend/README.md) |
| Tugas 9 dan 10 | REST API NestJS, lalu data dipindah ke PostgreSQL dengan Prisma | [docs/tugas10](docs/tugas10/README.md) |
| Tugas 12 | Frontend tersambung ke backend, unit test Vitest, dan optimisasi performa | [docs/tugas12](docs/tugas12/README.md) |
| Tugas 13 | Login JWT dan fitur AI "Isi otomatis" (Groq) dengan normalisasi dan draf | [docs/tugas13](docs/tugas13/README.md) |
| Tugas 14 | Deploy ke Vercel (frontend + backend) dan Neon (PostgreSQL) | [docs/tugas14](docs/tugas14/README.md) |

## Struktur repository

```
kerangka-bootstrap/   kerangka tampilan HTML + Bootstrap (Tugas 4)
frontend/             frontend React + Vite (Tugas 6 dan seterusnya)
src/                  backend NestJS
prisma/               schema, migrasi, dan seed database
docs/                 dokumentasi dan screenshot setiap tugas
```
