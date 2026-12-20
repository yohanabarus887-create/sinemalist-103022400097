import { useState } from 'react'
import FilmFilter from './components/FilmFilter.jsx'
import FilmForm from './components/FilmForm.jsx'
import FilmList from './components/FilmList.jsx'
import Ringkasan from './components/Ringkasan.jsx'
import { FILM_AWAL } from './data/filmAwal.js'

export default function App() {
  const [films, setFilms] = useState(FILM_AWAL)
  const [filter, setFilter] = useState({ query: '', status: 'semua' })

  function tambahFilm(data) {
    const baru = { ...data, id: crypto.randomUUID() }
    setFilms((prev) => [baru, ...prev])
  }

  function toggleFilm(id) {
    setFilms((prev) => prev.map((f) => (f.id === id ? { ...f, sudahDitonton: !f.sudahDitonton } : f)))
  }

  function hapusFilm(id) {
    setFilms((prev) => prev.filter((f) => f.id !== id))
  }

  function ubahFilter(field, value) {
    setFilter((prev) => ({ ...prev, [field]: value }))
  }

  const kata = filter.query.trim().toLowerCase()
  const tampil = films.filter((f) => {
    if (filter.status === 'sudah' && !f.sudahDitonton) return false
    if (filter.status === 'belum' && f.sudahDitonton) return false
    return `${f.judul} ${f.genre}`.toLowerCase().includes(kata)
  })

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
          <FilmForm onTambah={tambahFilm} />
        </section>

        <section className="panel" aria-labelledby="judul-daftar">
          <h2 id="judul-daftar">Daftar tontonan</h2>
          <Ringkasan films={tampil} />
          <FilmFilter query={filter.query} status={filter.status} onChange={ubahFilter} />
          <FilmList films={tampil} onToggle={toggleFilm} onDelete={hapusFilm} />
        </section>
      </main>
    </div>
  )
}
