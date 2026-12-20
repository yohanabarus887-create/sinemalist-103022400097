import { memo } from 'react'

function FilmCard({ film, onToggle, onDelete }) {
  return (
    <li className={`film${film.sudahDitonton ? ' film-sudah' : ''}`}>
      <div className="film-rating" aria-label={`Rating ${film.rating} dari 10`}>
        {film.rating.toFixed(1)}
      </div>
      <div className="film-info">
        <h3>{film.judul}</h3>
        <p className="film-meta">
          {film.tahun} · {film.genre}
        </p>
        <span className={`status ${film.sudahDitonton ? 'status-sudah' : 'status-belum'}`}>
          {film.sudahDitonton ? 'Sudah ditonton' : 'Belum ditonton'}
        </span>
      </div>
      <div className="film-aksi">
        <button type="button" className="btn-ghost" onClick={() => onToggle(film)}>
          {film.sudahDitonton ? 'Tandai belum' : 'Tandai sudah'}
        </button>
        <button
          type="button"
          className="btn-ghost btn-hapus"
          onClick={() => onDelete(film)}
          aria-label={`Hapus ${film.judul}`}
        >
          Hapus
        </button>
      </div>
    </li>
  )
}

// memo: kartu tidak di-render ulang selama data film dan fungsi handler-nya tidak berubah
export default memo(FilmCard)
