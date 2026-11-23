import { useState } from 'react'

const BATAS_PEMAIN = 10 // futsal 5 lawan 5

function Counter() {
  const [jumlahPemain, setJumlahPemain] = useState(0)

  function tambah() {
    // Pakai fungsi (nilai lama) supaya hitungannya selalu dari angka terbaru
    setJumlahPemain((lama) => Math.min(lama + 1, BATAS_PEMAIN))
  }

  function kurang() {
    setJumlahPemain((lama) => Math.max(lama - 1, 0))
  }

  function reset() {
    setJumlahPemain(0)
  }

  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-5">
      <h3 className="mb-2 text-xl font-bold">Hitung Pemain</h3>
      <p className="mb-3">
        Pemain yang sudah datang: <span className="font-bold">{jumlahPemain}</span> dari {BATAS_PEMAIN}
      </p>

      {jumlahPemain === BATAS_PEMAIN && (
        <p className="mb-3 text-green-800">Tim sudah lengkap, siap main!</p>
      )}

      <div className="flex gap-2">
        <button
          onClick={kurang}
          disabled={jumlahPemain === 0}
          className="rounded bg-green-700 px-4 py-1 text-green-50 hover:bg-green-800 disabled:opacity-40"
        >
          Kurang
        </button>
        <button
          onClick={tambah}
          disabled={jumlahPemain === BATAS_PEMAIN}
          className="rounded bg-green-700 px-4 py-1 text-green-50 hover:bg-green-800 disabled:opacity-40"
        >
          Tambah
        </button>
        <button
          onClick={reset}
          className="rounded border border-green-700 px-4 py-1 text-green-800 hover:bg-green-100"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Counter