import { useState } from 'react'
import { GENRE } from '../utils/genre.js'
import { validateFilm } from '../utils/validasiFilm.js'

const KOSONG = { judul: '', genre: '', tahun: '', rating: '', sudahDitonton: false }

export default function FilmForm({ onSubmit }) {
  const [form, setForm] = useState(KOSONG)
  const [errors, setErrors] = useState({})
  const [pesan, setPesan] = useState('')
  const [saving, setSaving] = useState(false)

  function ubah(field) {
    return (e) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
      setForm((prev) => ({ ...prev, [field]: value }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setPesan('')
    const hasil = validateFilm(form)
    setErrors(hasil.errors)
    if (!hasil.valid) return

    setSaving(true)
    try {
      await onSubmit(hasil.data)
      setForm(KOSONG)
      setPesan(`"${hasil.data.judul}" ditambahkan.`)
    } catch (err) {
      setErrors({ umum: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="film-form" onSubmit={handleSubmit} noValidate>
      <label>
        Judul
        <input value={form.judul} onChange={ubah('judul')} maxLength={200} aria-invalid={!!errors.judul} />
        {errors.judul && <span className="field-error">{errors.judul}</span>}
      </label>

      <label>
        Genre
        <select value={form.genre} onChange={ubah('genre')} aria-invalid={!!errors.genre}>
          <option value="">Pilih genre</option>
          {GENRE.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        {errors.genre && <span className="field-error">{errors.genre}</span>}
      </label>

      <div className="form-baris">
        <label>
          Tahun
          <input inputMode="numeric" value={form.tahun} onChange={ubah('tahun')} placeholder="2019" aria-invalid={!!errors.tahun} />
          {errors.tahun && <span className="field-error">{errors.tahun}</span>}
        </label>
        <label>
          Rating (0-10)
          <input inputMode="decimal" value={form.rating} onChange={ubah('rating')} placeholder="7.5" aria-invalid={!!errors.rating} />
          {errors.rating && <span className="field-error">{errors.rating}</span>}
        </label>
      </div>

      <label className="cek">
        <input type="checkbox" checked={form.sudahDitonton} onChange={ubah('sudahDitonton')} />
        Sudah ditonton
      </label>

      {errors.umum && <p className="alert">{errors.umum}</p>}
      {pesan && <p className="notice">{pesan}</p>}

      <button type="submit" className="btn-primary" disabled={saving}>
        {saving ? 'Menyimpan...' : 'Simpan film'}
      </button>
    </form>
  )
}
