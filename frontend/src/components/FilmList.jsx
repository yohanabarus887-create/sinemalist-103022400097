import { memo } from 'react'
import FilmCard from './FilmCard.jsx'

function FilmList({ films, total, onToggle, onDelete, onMuatLagi, emptyText }) {
  if (films.length === 0) {
    return <p className="kosong">{emptyText}</p>
  }

  return (
    <>
      <ul className="film-list">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
      <div className="muat-lagi">
        <p>
          Menampilkan {films.length} dari {total} film
        </p>
        {films.length < total && (
          <button type="button" className="btn-ghost" onClick={onMuatLagi}>
            Muat lebih banyak
          </button>
        )}
      </div>
    </>
  )
}

export default memo(FilmList)
