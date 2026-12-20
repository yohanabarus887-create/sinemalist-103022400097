import { useState } from 'react'
import { GENRE } from '../utils/genre.js'

const KOSONG = { judul: '', genre: '', tahun: '', rating: '', sudahDitonton: false }

export default function FilmForm({ onTambah }) {
  const [form, setForm] = useState(KOSONG)
  const [error, setError] = useState('')

  function ubah(field) {
    return (e) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
      setForm((prev) => ({ ...prev, [field]: value }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const tahun = Number(form.tahun)
    const rating = Number(form.rating.replace(',', '.'))

    if (form.judul.trim() === '' || form.genre === '') {
      setError('Judul dan genre wajib diisi.')
      return
    }
    if (!Number.isInteger(tahun) || tahun < 1900 || tahun > 2030) {
      setError('Tahun harus antara 1900 dan 2030.')
      return
    }
    if (form.rating === '' || Number.isNaN(rating) || rating < 0 || rating > 10) {
      setError('Rating harus angka 0 sampai 10.')
      return
    }

    onTambah({ judul: form.judul.trim(), genre: form.genre, tahun, rating, sudahDitonton: form.sudahDitonton })
    setForm(KOSONG)
    setError('')
  }

  return (
    <form className="film-form" onSubmit={handleSubmit} noValidate>
      <label>
        Judul
        <input value={form.judul} onChange={ubah('judul')} maxLength={200} placeholder="Contoh: Agak Laen" />
      </label>

      <label>
        Genre
        <select value={form.genre} onChange={ubah('genre')}>
          <option value="">Pilih genre</option>
          {GENRE.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>

      <div className="form-baris">
        <label>
          Tahun
          <input inputMode="numeric" value={form.tahun} onChange={ubah('tahun')} placeholder="2024" />
        </label>
        <label>
          Rating (0-10)
          <input inputMode="decimal" value={form.rating} onChange={ubah('rating')} placeholder="8.5" />
        </label>
      </div>

      <label className="cek">
        <input type="checkbox" checked={form.sudahDitonton} onChange={ubah('sudahDitonton')} />
        Sudah ditonton
      </label>

      {error && <p className="alert">{error}</p>}

      <button type="submit" className="btn-primary">
        Tambah
      </button>
    </form>
  )
}
