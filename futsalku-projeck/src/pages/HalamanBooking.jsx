import { useNavigate } from 'react-router-dom'
import FormBooking from '../components/FormBooking'
import DaftarPesanan from '../components/DaftarPesanan'

function HalamanBooking({ pesanan, onTambah, onBatal }) {
  const navigate = useNavigate()

  function tambahLaluKonfirmasi(baru) {
    onTambah(baru)
    navigate('/konfirmasi')
  }

  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-bold">Booking Lapangan</h1>
        <div className="grid gap-8 md:grid-cols-2">
          <FormBooking pesanan={pesanan} onTambah={tambahLaluKonfirmasi} />
          <div>
            <h2 className="mb-3 text-xl font-bold">Pesanan Kamu</h2>
            <DaftarPesanan pesanan={pesanan} onBatal={onBatal} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HalamanBooking