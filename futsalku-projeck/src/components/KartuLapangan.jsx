import { Link } from 'react-router-dom'

function KartuLapangan({ lapangan }) {
  return (
    <article className="rounded-lg border border-green-200 bg-green-50 p-5">
      <h3 className="mb-2 text-xl font-bold">{lapangan.nama}</h3>
      <p>{lapangan.deskripsi}</p>
      <p className="mt-2 font-bold">{`Rp${lapangan.harga.toLocaleString('id-ID')} / jam`}</p>
      <Link to={`/lapangan/${lapangan.id}`} className="mt-3 inline-block text-green-800 underline">
        Lihat detail
      </Link>
    </article>
  )
}

export default KartuLapangan