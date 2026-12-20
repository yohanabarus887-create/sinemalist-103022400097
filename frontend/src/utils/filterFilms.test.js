import { describe, expect, it } from 'vitest'
import { filterFilms } from './filterFilms.js'

const FILMS = [
  { id: '1', judul: 'Laskar Pelangi', genre: 'Drama', sudahDitonton: true },
  { id: '2', judul: 'Ada Apa dengan Cinta?', genre: 'Romansa', sudahDitonton: true },
  { id: '3', judul: 'Pengabdi Setan', genre: 'Horor', sudahDitonton: false },
  { id: '4', judul: 'Keluarga Cemara', genre: 'Drama', sudahDitonton: false },
  { id: '5', judul: 'Ngeri-Ngeri Sedap', genre: 'Komedi', sudahDitonton: true },
]

describe('filterFilms', () => {
  it('mencari judul tanpa membedakan huruf besar/kecil', () => {
    // Arrange
    const filter = { query: 'SETAN' }

    // Act
    const hasil = filterFilms(FILMS, filter)

    // Assert
    expect(hasil.map((f) => f.id)).toEqual(['3'])
  })

  it('mencari kata kunci di genre juga', () => {
    // Arrange
    const filter = { query: 'drama' }

    // Act
    const hasil = filterFilms(FILMS, filter)

    // Assert
    expect(hasil.map((f) => f.id)).toEqual(['1', '4'])
  })

  it('menggabungkan filter status dan genre', () => {
    // Arrange
    const filter = { status: 'belum', genre: 'Drama' }

    // Act
    const hasil = filterFilms(FILMS, filter)

    // Assert
    expect(hasil.map((f) => f.id)).toEqual(['4'])
  })

  it('mengembalikan semua film kalau kata kunci hanya spasi dan filter "semua"', () => {
    // Arrange
    const filter = { query: '   ', status: 'semua', genre: 'semua' }

    // Act
    const hasil = filterFilms(FILMS, filter)

    // Assert
    expect(hasil).toHaveLength(FILMS.length)
  })

  it('mengembalikan array kosong kalau tidak ada yang cocok, dan array asli tidak berubah', () => {
    // Arrange
    const salinan = structuredClone(FILMS)

    // Act
    const hasil = filterFilms(FILMS, { query: 'avengers' })

    // Assert
    expect(hasil).toEqual([])
    expect(FILMS).toEqual(salinan)
  })

  it('mengembalikan array kosong kalau input bukan array', () => {
    // Arrange
    const input = null

    // Act
    const hasil = filterFilms(input, { query: 'drama' })

    // Assert
    expect(hasil).toEqual([])
  })
})
