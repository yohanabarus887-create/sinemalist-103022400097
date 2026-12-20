import { useState } from 'react'
import { GENRE } from '../utils/genre.js'
import { validateFilm } from '../utils/validasiFilm.js'

const KOSONG = { judul: '', genre: '', tahun: '', rating: '', sudahDitonton: false }

// Mengubah draf dari AI menjadi nilai form (semua kolom berupa teks, null jadi kosong).
function drafKeForm(draf) {
  return {
    judul: draf.judul ?? '',
    genre: GENRE.includes(draf.genre) ? draf.genre : '',
    tahun: draf.tahun === null || draf.tahun === undefined ? '' : String(draf.tahun),
    rating: draf.rating === null || draf.rating === undefined ? '' : String(draf.rating),
    sudahDitonton: draf.sudahDitonton === true,
  }
}

export default function FilmForm({ onSubmit, onIsiAi, onAuthError }) {
  const [form, setForm] = useState(KOSONG)
  const [errors, setErrors] = useState({})
  const [pesan, setPesan] = useState('')
  const [saving, setSaving] = useState(false)

  const [teksAi, setTeksAi] = useState('')
  const [loadingAi, setLoadingAi] = useState(false)
  const [errorAi, setErrorAi] = useState('')
  const [drafAi, setDrafAi] = useState(null)

  function ubah(field) {
    return (e) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
      setForm((prev) => ({ ...prev, [field]: value }))
    }
  }

  async function isiDenganAi() {
    setErrorAi('')
    setPesan('')
    if (teksAi.trim().length < 5) {
      setErrorAi('Tulis minimal 5 karakter tentang filmnya.')
      return
    }
    setLoadingAi(true)
    try {
      const hasil = await onIsiAi(teksAi.trim())
      // Hasil AI hanya mengisi form sebagai draf. Belum ada yang tersimpan ke database.
      setForm(drafKeForm(hasil.draf))
      setErrors({})
      setDrafAi({ peringatan: hasil.peringatan ?? [] })
    } catch (err) {
      if (err.status === 401) onAuthError(err)
      else setErrorAi(err.message)
    } finally {
      setLoadingAi(false)
    }
  }

  function batalkanDraf() {
    setForm(KOSONG)
    setDrafAi(null)
    setErrors({})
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
      setDrafAi(null)
      setTeksAi('')
      setPesan(`"${hasil.data.judul}" disimpan ke daftar tontonan.`)
    } catch (err) {
      if (err.status === 401) onAuthError(err)
      else setErrors({ umum: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="film-form-wrap">
      <div className="ai-box">
        <label>
          Isi otomatis dengan AI
          <textarea
            value={teksAi}
            onChange={(e) => setTeksAi(e.target.value)}
            rows={3}
            maxLength={500}
            placeholder="Contoh: kemarin nonton Agak Laen tahun 2024, komedi, seru banget kasih 8.5"
          />
        </label>
        <p className="muted kecil">AI hanya membuat draf. Kamu tetap yang memeriksa dan menekan Simpan film.</p>
        {errorAi && <p className="alert">{errorAi}</p>}
        <button type="button" className="btn-ghost btn-ai" onClick={isiDenganAi} disabled={loadingAi}>
          {loadingAi ? 'AI sedang membaca...' : 'Buat draf dengan AI'}
        </button>
      </div>

      <form className="film-form" onSubmit={handleSubmit} noValidate>
        {drafAi && (
          <div className="draf-ai" role="status">
            <strong>Draf dari AI, belum disimpan.</strong> Periksa setiap kolom, ubah kalau perlu, lalu tekan
            Simpan film.
            {drafAi.peringatan.length > 0 && (
              <ul>
                {drafAi.peringatan.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        )}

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

        <div className="form-aksi">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan film'}
          </button>
          {drafAi && (
            <button type="button" className="btn-ghost" onClick={batalkanDraf}>
              Batalkan draf
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
