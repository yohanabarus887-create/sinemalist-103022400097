import { describe, expect, it } from 'vitest'
import { validateFilm } from './validasiFilm.js'

const FORM_BENAR = {
  judul: '  Laskar Pelangi ',
  genre: 'Drama',
  tahun: '2008',
  rating: '8.1',
  sudahDitonton: true,
}

describe('validateFilm', () => {
  it('menerima form yang benar dan merapikan datanya', () => {
    // Arrange
    const values = { ...FORM_BENAR }

    // Act
    const hasil = validateFilm(values)

    // Assert
    expect(hasil.valid).toBe(true)
    expect(hasil.errors).toEqual({})
    expect(hasil.data).toEqual({
      judul: 'Laskar Pelangi',
      genre: 'Drama',
      tahun: 2008,
      rating: 8.1,
      sudahDitonton: true,
    })
  })

  it('menerima rating yang memakai koma, misalnya 8,5', () => {
    // Arrange
    const values = { ...FORM_BENAR, rating: '8,5' }

    // Act
    const hasil = validateFilm(values)

    // Assert
    expect(hasil.valid).toBe(true)
    expect(hasil.data.rating).toBe(8.5)
  })

  it('menolak judul kosong dan genre yang belum dipilih', () => {
    // Arrange
    const values = { ...FORM_BENAR, judul: '   ', genre: '' }

    // Act
    const hasil = validateFilm(values)

    // Assert
    expect(hasil.valid).toBe(false)
    expect(hasil.data).toBeNull()
    expect(hasil.errors.judul).toBe('Judul wajib diisi')
    expect(hasil.errors.genre).toBe('Genre wajib dipilih')
  })

  it('menolak tahun yang bukan bilangan bulat atau di luar 1900 sampai 2030', () => {
    // Arrange
    const pecahan = { ...FORM_BENAR, tahun: '2008.5' }
    const terlaluLama = { ...FORM_BENAR, tahun: '1899' }
    const terlaluBaru = { ...FORM_BENAR, tahun: '2031' }

    // Act
    const hasil = [pecahan, terlaluLama, terlaluBaru].map((v) => validateFilm(v).errors.tahun)

    // Assert
    expect(hasil).toEqual([
      'Tahun harus bilangan bulat',
      'Tahun harus antara 1900 dan 2030',
      'Tahun harus antara 1900 dan 2030',
    ])
  })

  it('menerima batas rating 0 dan 10 tapi menolak 10.5 dan teks', () => {
    // Arrange
    const batas = ['0', '10'].map((rating) => ({ ...FORM_BENAR, rating }))
    const salah = ['10.5', 'bagus'].map((rating) => ({ ...FORM_BENAR, rating }))

    // Act
    const hasilBatas = batas.map((v) => validateFilm(v).valid)
    const hasilSalah = salah.map((v) => validateFilm(v).errors.rating)

    // Assert
    expect(hasilBatas).toEqual([true, true])
    expect(hasilSalah).toEqual(['Rating harus antara 0 dan 10', 'Rating harus berupa angka'])
  })

  it('tidak error walaupun input null', () => {
    // Arrange
    const values = null

    // Act
    const hasil = validateFilm(values)

    // Assert
    expect(hasil.valid).toBe(false)
    expect(Object.keys(hasil.errors)).toEqual(['judul', 'genre', 'tahun', 'rating'])
  })
})
