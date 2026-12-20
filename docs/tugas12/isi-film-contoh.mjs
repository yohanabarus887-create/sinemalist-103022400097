// Mengisi database dengan banyak film contoh supaya halaman utama bisa diaudit
// dengan daftar yang panjang. Jalankan saat backend sudah menyala:
//   node docs/tugas12/isi-film-contoh.mjs
const API = process.env.API_URL ?? 'http://localhost:3000'
const JUMLAH = Number(process.env.JUMLAH ?? 300)
const GENRE = ['Aksi', 'Animasi', 'Drama', 'Fiksi Ilmiah', 'Horor', 'Keluarga', 'Komedi', 'Romansa', 'Thriller']

const headers = { 'Content-Type': 'application/json' }
if (process.env.TOKEN) headers.Authorization = `Bearer ${process.env.TOKEN}`

for (let i = 1; i <= JUMLAH; i++) {
  const film = {
    judul: `Film Contoh ${String(i).padStart(3, '0')}`,
    genre: GENRE[(i * 7) % GENRE.length],
    tahun: 1990 + ((i * 13) % 36),
    rating: Math.round((5 + ((i * 37) % 50) / 10) * 10) / 10,
    sudahDitonton: i % 3 === 0,
  }
  const res = await fetch(`${API}/films`, { method: 'POST', headers, body: JSON.stringify(film) })
  if (res.status !== 201) throw new Error(`Gagal menambah film ke-${i}: ${res.status}`)
}
console.log(`Selesai: ${JUMLAH} film contoh ditambahkan.`)
