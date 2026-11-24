import { useState, useEffect } from 'react'

// Data cadangan kalau internet mati atau API-nya bermasalah
const dataCadangan = [
  { id: 1, name: 'Budi Santoso', email: 'budi@contoh.id', address: { city: 'Jakarta' } },
  { id: 2, name: 'Sari Dewi', email: 'sari@contoh.id', address: { city: 'Bandung' } },
  { id: 3, name: 'Andi Pratama', email: 'andi@contoh.id', address: { city: 'Surabaya' } },
]

function DaftarPenyewa() {
  const [penyewa, setPenyewa] = useState([])
  const [loading, setLoading] = useState(true)
  const [pesanError, setPesanError] = useState(null)
  const [penyewaDipilih, setPenyewaDipilih] = useState(null)

  // Effect 1: ambil data. Dependency [] = cuma jalan sekali, waktu komponen pertama muncul
  useEffect(() => {
    const pembatal = new AbortController()

    async function ambilPenyewa() {
      try {
        // SEMENTARA: jeda 2 detik supaya tulisan "Memuat" kelihatan di video. Hapus setelah rekaman.
        await new Promise((selesai) => setTimeout(selesai, 2000))

        const respon = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: pembatal.signal,
        })
        if (!respon.ok) {
          throw new Error(`Server membalas dengan kode ${respon.status}`)
        }
        const data = await respon.json()
        setPenyewa(data)
        setLoading(false)
      } catch (err) {
        // Request dibatalkan karena komponen sudah hilang: jangan ubah state lagi
        if (err.name === 'AbortError') return

        setPesanError(err.message)
        setPenyewa(dataCadangan)
        setLoading(false)
      }
    }

    ambilPenyewa()

    // Cleanup: jalan waktu komponen dihapus dari layar
    return () => pembatal.abort()
  }, [])

  // Effect 2: ganti judul tab. Dependency [penyewaDipilih] = jalan lagi tiap pilihan berubah
  useEffect(() => {
    if (penyewaDipilih === null) return

    const judulLama = document.title
    document.title = `FutsalKu - booking atas nama ${penyewaDipilih.name}`

    return () => {
      document.title = judulLama
    }
  }, [penyewaDipilih])

  if (loading) {
    return <p>Memuat daftar penyewa...</p>
  }

  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-5">
      <h3 className="mb-2 text-xl font-bold">Daftar Penyewa</h3>

      {pesanError && (
        <p className="mb-3 text-red-700">
          Gagal ambil data ({pesanError}). Yang tampil data cadangan.
        </p>
      )}

      <ul className="space-y-2">
        {penyewa.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => setPenyewaDipilih(p)}
              className="w-full rounded border border-green-200 bg-white px-3 py-2 text-left hover:bg-green-100"
            >
              <span className="font-bold">{p.name}</span>
              <span className="block text-sm">{p.email} - {p.address.city}</span>
            </button>
          </li>
        ))}
      </ul>

      {penyewaDipilih && (
        <p className="mt-3">Dipilih: <span className="font-bold">{penyewaDipilih.name}</span></p>
      )}
    </div>
  )
}

export default DaftarPenyewa