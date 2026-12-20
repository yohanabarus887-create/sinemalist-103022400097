export default function FilmFilter({ query, status, genre, genres, onChange }) {
  return (
    <div className="film-filter">
      <label className="filter-cari">
        Cari film
        <input
          type="search"
          value={query}
          onChange={(e) => onChange('query', e.target.value)}
          placeholder="Judul atau genre"
        />
      </label>
      <label>
        Status
        <select value={status} onChange={(e) => onChange('status', e.target.value)}>
          <option value="semua">Semua</option>
          <option value="belum">Belum ditonton</option>
          <option value="sudah">Sudah ditonton</option>
        </select>
      </label>
      <label>
        Genre
        <select value={genre} onChange={(e) => onChange('genre', e.target.value)}>
          <option value="semua">Semua genre</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
