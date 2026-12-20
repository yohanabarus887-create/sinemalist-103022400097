// Menyaring daftar film berdasarkan kata kunci, status tonton, dan genre.
// Kata kunci dicari di judul dan genre tanpa membedakan huruf besar/kecil.
// Array asli tidak diubah, hasilnya selalu array baru.
export function filterFilms(films, { query = '', status = 'semua', genre = 'semua' } = {}) {
  if (!Array.isArray(films)) return []

  const kata = String(query ?? '').trim().toLowerCase()

  return films.filter((film) => {
    if (status === 'sudah' && film.sudahDitonton !== true) return false
    if (status === 'belum' && film.sudahDitonton === true) return false
    if (genre !== 'semua' && film.genre !== genre) return false
    if (kata === '') return true
    return `${film.judul ?? ''} ${film.genre ?? ''}`.toLowerCase().includes(kata)
  })
}
