export default function Ringkasan({ films }) {
  const sudah = films.filter((f) => f.sudahDitonton).length
  const rata = films.length === 0 ? '-' : (films.reduce((total, f) => total + f.rating, 0) / films.length).toFixed(1)

  return (
    <dl className="ringkasan">
      <div>
        <dt>Film</dt>
        <dd>{films.length}</dd>
      </div>
      <div>
        <dt>Sudah ditonton</dt>
        <dd>{sudah}</dd>
      </div>
      <div>
        <dt>Belum ditonton</dt>
        <dd>{films.length - sudah}</dd>
      </div>
      <div>
        <dt>Rata-rata rating</dt>
        <dd>{rata}</dd>
      </div>
    </dl>
  )
}
