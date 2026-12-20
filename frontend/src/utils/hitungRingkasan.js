// Menghitung ringkasan dari daftar film: jumlah total, sudah ditonton,
// belum ditonton, dan rata-rata rating (dibulatkan 1 angka di belakang koma).
// Rating yang bukan angka tidak ikut dihitung. Kalau tidak ada rating, rata-ratanya null.
export function hitungRingkasan(films) {
  const daftar = Array.isArray(films) ? films : []
  const sudah = daftar.filter((f) => f.sudahDitonton === true).length
  const rating = daftar.map((f) => f.rating).filter((r) => typeof r === 'number' && Number.isFinite(r))
  const rataRating =
    rating.length === 0 ? null : Math.round((rating.reduce((a, b) => a + b, 0) / rating.length) * 10) / 10

  return {
    total: daftar.length,
    sudah,
    belum: daftar.length - sudah,
    rataRating,
  }
}
