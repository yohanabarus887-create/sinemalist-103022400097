export default function Ringkasan({ ringkasan, totalSemua }) {
  const rata = ringkasan.rataRating === null ? '-' : ringkasan.rataRating.toFixed(1)
  return (
    <dl className="ringkasan">
      <div>
        <dt>Film</dt>
        <dd>
          {ringkasan.total}
          {ringkasan.total !== totalSemua && <small> dari {totalSemua}</small>}
        </dd>
      </div>
      <div>
        <dt>Sudah ditonton</dt>
        <dd>{ringkasan.sudah}</dd>
      </div>
      <div>
        <dt>Belum ditonton</dt>
        <dd>{ringkasan.belum}</dd>
      </div>
      <div>
        <dt>Rata-rata rating</dt>
        <dd>{rata}</dd>
      </div>
    </dl>
  )
}
