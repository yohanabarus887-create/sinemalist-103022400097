import { describe, expect, it } from 'vitest'
import { hitungRingkasan } from './hitungRingkasan.js'

describe('hitungRingkasan', () => {
  it('menghitung total, sudah, belum, dan rata-rata rating', () => {
    // Arrange
    const films = [
      { rating: 8.1, sudahDitonton: true },
      { rating: 7.7, sudahDitonton: true },
      { rating: 6.6, sudahDitonton: false },
    ]

    // Act
    const hasil = hitungRingkasan(films)

    // Assert
    expect(hasil).toEqual({ total: 3, sudah: 2, belum: 1, rataRating: 7.5 })
  })

  it('membulatkan rata-rata ke 1 angka di belakang koma', () => {
    // Arrange
    const films = [{ rating: 8 }, { rating: 7 }, { rating: 7 }]

    // Act
    const hasil = hitungRingkasan(films)

    // Assert
    expect(hasil.rataRating).toBe(7.3)
  })

  it('mengembalikan nol dan rata-rata null untuk daftar kosong', () => {
    // Arrange
    const films = []

    // Act
    const hasil = hitungRingkasan(films)

    // Assert
    expect(hasil).toEqual({ total: 0, sudah: 0, belum: 0, rataRating: null })
  })

  it('tidak menghitung rating yang bukan angka', () => {
    // Arrange
    const films = [{ rating: 9 }, { rating: '10' }, { rating: Number.NaN }, { rating: null }]

    // Act
    const hasil = hitungRingkasan(films)

    // Assert
    expect(hasil.total).toBe(4)
    expect(hasil.rataRating).toBe(9)
  })

  it('tidak error kalau input bukan array', () => {
    // Arrange
    const input = undefined

    // Act
    const hasil = hitungRingkasan(input)

    // Assert
    expect(hasil.total).toBe(0)
  })
})
