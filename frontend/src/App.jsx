import { useCallback, useEffect, useMemo, useState } from 'react'
import { request } from './api.js'
import AuthForm from './components/AuthForm.jsx'
import FilmFilter from './components/FilmFilter.jsx'
import FilmForm from './components/FilmForm.jsx'
import FilmList from './components/FilmList.jsx'
import Ringkasan from './components/Ringkasan.jsx'
import { useDebouncedValue } from './hooks/useDebouncedValue.js'
import { filterFilms } from './utils/filterFilms.js'
import { hitungRingkasan } from './utils/hitungRingkasan.js'

const PER_HALAMAN = 12

function bacaSesi() {
  try {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') ?? 'null')
    return token && user ? { token, user } : null
  } catch {
    return null
  }
}

export default function App() {
  const [sesi, setSesi] = useState(bacaSesi)
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState({ query: '', status: 'semua', genre: 'semua' })
  const [batas, setBatas] = useState(PER_HALAMAN)
  const query = useDebouncedValue(filter.query, 300)

  const token = sesi?.token

  const keluar = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setSesi(null)
    setFilms([])
    setError('')
  }, [])

  // 401 berarti token habis atau tidak valid, jadi pengguna diminta masuk lagi.
  const tanganiError = useCallback(
    (err) => {
      if (err.status === 401) keluar()
      else setError(err.message)
    },
    [keluar],
  )

  useEffect(() => {
    if (!token) return
    request('/films', { token })
      .then(setFilms)
      .catch(tanganiError)
      .finally(() => setLoading(false))
  }, [token, tanganiError])

  function masuk({ access_token, user }) {
    localStorage.setItem('token', access_token)
    localStorage.setItem('user', JSON.stringify(user))
    setError('')
    setLoading(true)
    setSesi({ token: access_token, user })
  }

  const ubahFilter = useCallback((field, value) => {
    setFilter((prev) => ({ ...prev, [field]: value }))
    setBatas(PER_HALAMAN)
  }, [])

  const tambahFilm = useCallback(
    async (data) => {
      const baru = await request('/films', { method: 'POST', body: data, token })
      setFilms((prev) => [baru, ...prev])
    },
    [token],
  )

  const isiAi = useCallback((teks) => request('/ai/isi-film', { method: 'POST', body: { teks }, token }), [token])

  const toggleFilm = useCallback(
    async (film) => {
      try {
        const hasil = await request(`/films/${film.id}`, {
          method: 'PATCH',
          body: { sudahDitonton: !film.sudahDitonton },
          token,
        })
        setFilms((prev) => prev.map((f) => (f.id === hasil.id ? hasil : f)))
      } catch (err) {
        tanganiError(err)
      }
    },
    [token, tanganiError],
  )

  const hapusFilm = useCallback(
    async (film) => {
      try {
        await request(`/films/${film.id}`, { method: 'DELETE', token })
        setFilms((prev) => prev.filter((f) => f.id !== film.id))
      } catch (err) {
        tanganiError(err)
      }
    },
    [token, tanganiError],
  )

  const muatLagi = useCallback(() => setBatas((b) => b + PER_HALAMAN), [])

  // useMemo: filter dan ringkasan hanya dihitung ulang kalau data atau filternya berubah,
  // bukan setiap kali komponen di-render. Kata kunci yang dipakai sudah di-debounce.
  const tampil = useMemo(
    () => filterFilms(films, { query, status: filter.status, genre: filter.genre }),
    [films, query, filter.status, filter.genre],
  )
  const ringkasan = useMemo(() => hitungRingkasan(tampil), [tampil])
  const genres = useMemo(
    () => [...new Set(films.map((f) => f.genre))].sort((a, b) => a.localeCompare(b, 'id')),
    [films],
  )
  const halaman = useMemo(() => tampil.slice(0, batas), [tampil, batas])

  if (!sesi) {
    return (
      <main className="auth-page">
        <AuthForm onLogin={masuk} />
      </main>
    )
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-logo" aria-hidden="true" />
          <div>
            <h1>SinemaList</h1>
            <p>Daftar tontonan film pribadi</p>
          </div>
        </div>
        <div className="topbar-user">
          <span>
            Masuk sebagai <strong>{sesi.user.username}</strong>
          </span>
          <button type="button" className="btn-ghost" onClick={keluar}>
            Keluar
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="panel panel-form" aria-labelledby="judul-tambah">
          <h2 id="judul-tambah">Tambah film</h2>
          <FilmForm onSubmit={tambahFilm} onIsiAi={isiAi} onAuthError={tanganiError} />
        </section>

        <section className="panel" aria-labelledby="judul-daftar">
          <h2 id="judul-daftar">Daftar tontonan</h2>
          <Ringkasan ringkasan={ringkasan} totalSemua={films.length} />
          <FilmFilter {...filter} genres={genres} onChange={ubahFilter} />
          {error && <p className="alert">{error}</p>}
          {loading ? (
            <p className="kosong">Memuat film...</p>
          ) : (
            <FilmList
              films={halaman}
              total={tampil.length}
              onToggle={toggleFilm}
              onDelete={hapusFilm}
              onMuatLagi={muatLagi}
              emptyText={
                films.length === 0
                  ? 'Belum ada film. Tambahkan film pertamamu lewat form.'
                  : 'Tidak ada film yang cocok dengan pencarian.'
              }
            />
          )}
        </section>
      </main>
    </div>
  )
}
