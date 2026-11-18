import { useState } from 'react'
import FormBooking from './FormBooking'
import DaftarPesanan from './DaftarPesanan'

function Booking() {
  // Daftar pesanan disimpan di state. Kalau halaman di-refresh, daftarnya kosong lagi
  const [pesanan, setPesanan] = useState([])

  function tambahPesanan(baru) {
    setPesanan([...pesanan, baru])
  }

  function batalkanPesanan(id) {
    setPesanan(pesanan.filter((p) => p.id !== id))
  }

  return (
    <section id="booking" className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 text-2xl font-bold">Booking Lapangan</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <FormBooking pesanan={pesanan} onTambah={tambahPesanan} />
          <div>
            <h3 className="mb-3 text-xl font-bold">Pesanan Kamu</h3>
            <DaftarPesanan pesanan={pesanan} onBatal={batalkanPesanan} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Booking