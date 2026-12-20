import FilmCard from './FilmCard.jsx'

export default function FilmList({ films, onToggle, onDelete, emptyText }) {
  if (films.length === 0) {
    return <p className="kosong">{emptyText}</p>
  }

  return (
    <ul className="film-list">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}
