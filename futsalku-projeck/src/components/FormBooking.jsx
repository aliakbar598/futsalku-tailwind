import { useState } from 'react'
import { daftarLapangan, formatJam } from '../data/lapangan'

// Jam mulai yang bisa dipilih: 08.00 sampai 22.00
const pilihanJam = Array.from({ length: 15 }, (_, i) => 8 + i)

function FormBooking({ pesanan, onTambah }) {
  const [nama, setNama] = useState('')
  const [lapanganId, setLapanganId] = useState(String(daftarLapangan[0].id))
  const [jamMulai, setJamMulai] = useState('19')
  const [durasi, setDurasi] = useState('1')
  const [info, setInfo] = useState(null) // { jenis: 'error' atau 'ok', teks: '...' }

  function handleSubmit(e) {
    e.preventDefault()

    // Nilai dari form selalu berupa teks, jadi diubah ke angka dulu
    const mulai = Number(jamMulai)
    const lama = Number(durasi)
    const selesai = mulai + lama
    const lapangan = daftarLapangan.find((l) => l.id === Number(lapanganId))

    if (nama.trim() === '') {
      setInfo({ jenis: 'error', teks: 'Nama pemesan wajib diisi.' })
      return
    }

    if (selesai > 23) {
      setInfo({ jenis: 'error', teks: 'Lapangan tutup jam 23.00. Pilih jam atau durasi lain.' })
      return
    }

    // Bentrok kalau lapangannya sama dan rentang jamnya saling tumpang tindih
    const bentrok = pesanan.some(
      (p) => p.lapanganId === lapangan.id && mulai < p.selesai && selesai > p.mulai
    )
    if (bentrok) {
      setInfo({ jenis: 'error', teks: `${lapangan.nama} sudah dipesan di jam itu. Pilih jam lain.` })
      return
    }

    onTambah({
      id: Date.now(),
      nama: nama.trim(),
      lapanganId: lapangan.id,
      namaLapangan: lapangan.nama,
      mulai,
      selesai,
      total: lapangan.harga * lama,
    })
    setInfo({ jenis: 'ok', teks: 'Booking berhasil!' })
    setNama('')
  }

  const kelasInput = 'w-full rounded border border-green-300 bg-white px-3 py-2'

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-green-200 bg-green-50 p-5">
      <div>
        <label htmlFor="nama" className="mb-1 block font-bold">Nama pemesan</label>
        <input
          id="nama"
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Contoh: Budi"
          className={kelasInput}
        />
      </div>

      <div>
        <label htmlFor="lapangan" className="mb-1 block font-bold">Lapangan</label>
        <select
          id="lapangan"
          value={lapanganId}
          onChange={(e) => setLapanganId(e.target.value)}
          className={kelasInput}
        >
          {daftarLapangan.map((l) => (
            <option key={l.id} value={l.id}>{l.nama}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="jam" className="mb-1 block font-bold">Jam mulai</label>
          <select
            id="jam"
            value={jamMulai}
            onChange={(e) => setJamMulai(e.target.value)}
            className={kelasInput}
          >
            {pilihanJam.map((j) => (
              <option key={j} value={j}>{formatJam(j)}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="durasi" className="mb-1 block font-bold">Durasi</label>
          <select
            id="durasi"
            value={durasi}
            onChange={(e) => setDurasi(e.target.value)}
            className={kelasInput}
          >
            <option value="1">1 jam</option>
            <option value="2">2 jam</option>
            <option value="3">3 jam</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="rounded bg-green-700 px-5 py-2 font-bold text-green-50 hover:bg-green-800"
      >
        Pesan sekarang
      </button>

      {info && (
        <p className={info.jenis === 'error' ? 'text-red-700' : 'text-green-800'}>
          {info.teks}
        </p>
      )}
    </form>
  )
}

export default FormBooking