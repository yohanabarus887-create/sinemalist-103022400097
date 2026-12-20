import FilmCard from './FilmCard.jsx'

export default function FilmList({ films, onToggle, onDelete }) {
  if (films.length === 0) {
    return <p className="kosong">Belum ada data film</p>
  }

  return (
    <ul className="film-list">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}
