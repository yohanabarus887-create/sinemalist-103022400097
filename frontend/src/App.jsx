import { useEffect, useState } from 'react'
import { request } from './api.js'
import FilmFilter from './components/FilmFilter.jsx'
import FilmForm from './components/FilmForm.jsx'
import FilmList from './components/FilmList.jsx'
import Ringkasan from './components/Ringkasan.jsx'
import { filterFilms } from './utils/filterFilms.js'
import { hitungRingkasan } from './utils/hitungRingkasan.js'

export default function App() {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState({ query: '', status: 'semua', genre: 'semua' })

  useEffect(() => {
    request('/films')
      .then(setFilms)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function ubahFilter(field, value) {
    setFilter((prev) => ({ ...prev, [field]: value }))
  }

  async function tambahFilm(data) {
    const baru = await request('/films', { method: 'POST', body: data })
    setFilms((prev) => [baru, ...prev])
  }

  async function toggleFilm(film) {
    try {
      const hasil = await request(`/films/${film.id}`, {
        method: 'PATCH',
        body: { sudahDitonton: !film.sudahDitonton },
      })
      setFilms((prev) => prev.map((f) => (f.id === hasil.id ? hasil : f)))
    } catch (err) {
      setError(err.message)
    }
  }

  async function hapusFilm(film) {
    try {
      await request(`/films/${film.id}`, { method: 'DELETE' })
      setFilms((prev) => prev.filter((f) => f.id !== film.id))
    } catch (err) {
      setError(err.message)
    }
  }

  const tampil = filterFilms(films, filter)
  const ringkasan = hitungRingkasan(tampil)
  const genres = [...new Set(films.map((f) => f.genre))].sort((a, b) => a.localeCompare(b, 'id'))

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
      </header>

      <main className="layout">
        <section className="panel panel-form" aria-labelledby="judul-tambah">
          <h2 id="judul-tambah">Tambah film</h2>
          <FilmForm onSubmit={tambahFilm} />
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
              films={tampil}
              onToggle={toggleFilm}
              onDelete={hapusFilm}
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
