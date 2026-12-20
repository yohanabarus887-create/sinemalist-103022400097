export const TAHUN_MIN = 1900
export const TAHUN_MAX = 2030

// Mengecek isi form film sebelum dikirim ke backend.
// Hasilnya { valid, errors, data }. data berisi nilai yang sudah dirapikan
// (tahun dan rating jadi angka), dan hanya diisi kalau form valid.
export function validateFilm(values) {
  const errors = {}
  const judul = typeof values?.judul === 'string' ? values.judul.trim() : ''
  const genre = typeof values?.genre === 'string' ? values.genre.trim() : ''
  const tahunTeks = String(values?.tahun ?? '').trim()
  const ratingTeks = String(values?.rating ?? '').trim().replace(',', '.')

  if (judul === '') errors.judul = 'Judul wajib diisi'
  else if (judul.length > 200) errors.judul = 'Judul maksimal 200 karakter'

  if (genre === '') errors.genre = 'Genre wajib dipilih'

  const tahun = Number(tahunTeks)
  if (tahunTeks === '') errors.tahun = 'Tahun wajib diisi'
  else if (!Number.isInteger(tahun)) errors.tahun = 'Tahun harus bilangan bulat'
  else if (tahun < TAHUN_MIN || tahun > TAHUN_MAX) {
    errors.tahun = `Tahun harus antara ${TAHUN_MIN} dan ${TAHUN_MAX}`
  }

  const rating = Number(ratingTeks)
  if (ratingTeks === '') errors.rating = 'Rating wajib diisi'
  else if (!Number.isFinite(rating)) errors.rating = 'Rating harus berupa angka'
  else if (rating < 0 || rating > 10) errors.rating = 'Rating harus antara 0 dan 10'

  const valid = Object.keys(errors).length === 0
  return {
    valid,
    errors,
    data: valid
      ? { judul, genre, tahun, rating, sudahDitonton: values?.sudahDitonton === true }
      : null,
  }
}
