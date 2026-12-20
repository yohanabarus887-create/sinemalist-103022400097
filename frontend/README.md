# SinemaList Frontend

Frontend React (Vite) untuk SinemaList, catatan daftar tontonan film. Data film diambil dari backend NestJS di folder utama repository (`http://localhost:3000`).

## Menjalankan

1. Jalankan backend dulu dari folder utama repository: `npm run start:dev`
2. Di folder `frontend`:
   ```
   npm install
   npm run dev
   ```
3. Buka `http://localhost:5173`.

## Unit test

```
npm test
```

Menjalankan Vitest untuk fungsi di `src/utils`: `validateFilm`, `filterFilms`, dan `hitungRingkasan`.
