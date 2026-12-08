
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Beranda from './pages/Beranda'
import DaftarLapangan from './pages/DaftarLapangan'
import DetailLapangan from './pages/DetailLapangan'
import HalamanBooking from './pages/HalamanBooking'
import Konfirmasi from './pages/Konfirmasi'
import Jadwal from './pages/Jadwal'
import HalamanTentang from './pages/HalamanTentang'
import Kontak from './pages/Kontak'
import Persiapan from './pages/Persiapan'

function App() {
  // Mengambil data pesanan yang tersimpan di browser
  const [pesanan, setPesanan] = useState(() => {
    try {
      const dataTersimpan = localStorage.getItem('pesananFutsalKu')
      return dataTersimpan ? JSON.parse(dataTersimpan) : []
    } catch (error) {
      console.error('Gagal membaca data pesanan:', error)
      return []
    }
  })

  // Menyimpan pesanan setiap kali datanya berubah
  useEffect(() => {
    localStorage.setItem('pesananFutsalKu', JSON.stringify(pesanan))
  }, [pesanan])

  function tambahPesanan(baru) {
    setPesanan((pesananSebelumnya) => [...pesananSebelumnya, baru])
  }

  function batalkanPesanan(id) {
    setPesanan((pesananSebelumnya) =>
      pesananSebelumnya.filter((p) => p.id !== id)
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Beranda />} />
          <Route path="/lapangan" element={<DaftarLapangan />} />
          <Route path="/lapangan/:id" element={<DetailLapangan />} />
          <Route path="/booking" element={<HalamanBooking pesanan={pesanan} onTambah={tambahPesanan} onBatal={batalkanPesanan} />} />
          <Route path="/konfirmasi" element={<Konfirmasi pesanan={pesanan} />} />
          <Route path="/jadwal" element={<Jadwal pesanan={pesanan} />} />
          <Route path="/tentang" element={<HalamanTentang />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/persiapan" element={<Persiapan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
