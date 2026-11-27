import { Link, useParams } from 'react-router-dom'
import { daftarLapangan, formatRupiah } from '../data/lapangan'

function DetailLapangan() {
  const { id } = useParams()
  const lapangan = daftarLapangan.find((l) => l.id === Number(id))

  if (!lapangan) {
    return (
      <section className="px-6 py-16 md:px-10">
        <p>Lapangan tidak ditemukan.</p>
        <Link to="/lapangan" className="text-green-800 underline">Kembali ke daftar lapangan</Link>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link to="/lapangan" className="text-green-800 underline">&larr; Kembali ke daftar</Link>
        <h1 className="mb-2 mt-4 text-3xl font-bold">{lapangan.nama}</h1>
        <p>{lapangan.deskripsi}</p>
        <p className="mb-4 font-bold">{`${formatRupiah(lapangan.harga)} / jam`}</p>
        <ul className="mb-6 list-disc pl-6">
          {lapangan.fasilitas.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <Link to="/booking" className="inline-block rounded bg-green-700 px-5 py-2 font-bold text-green-50">Pesan lapangan ini</Link>
      </div>
    </section>
  )
}

export default DetailLapangan