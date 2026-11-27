import { Link } from 'react-router-dom'
import { formatJam, formatRupiah } from '../data/lapangan'

function Konfirmasi({ pesanan }) {
  const terakhir = pesanan[pesanan.length - 1]

  if (!terakhir) {
    return (
      <section className="px-6 py-16 md:px-10">
        <h1 className="mb-3 text-3xl font-bold">Konfirmasi</h1>
        <p className="mb-3">Belum ada pesanan.</p>
        <Link to="/booking" className="text-green-800 underline">Buat pesanan</Link>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-4 text-3xl font-bold">Booking Berhasil</h1>
        <div className="mb-6 space-y-1 rounded-lg border border-green-200 bg-green-50 p-5">
          <p>Atas nama: <span className="font-bold">{terakhir.nama}</span></p>
          <p>Lapangan: <span className="font-bold">{terakhir.namaLapangan}</span></p>
          <p>Jam: <span className="font-bold">{`${formatJam(terakhir.mulai)} - ${formatJam(terakhir.selesai)}`}</span></p>
          <p>Total bayar: <span className="font-bold">{formatRupiah(terakhir.total)}</span></p>
        </div>
      </div>
    </section>
  )
}

export default Konfirmasi