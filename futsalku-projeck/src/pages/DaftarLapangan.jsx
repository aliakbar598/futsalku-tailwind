import { useState } from 'react'
import KartuLapangan from '../components/KartuLapangan'
import { daftarLapangan } from '../data/lapangan'

const pilihanJenis = ['Semua', 'Outdoor', 'Indoor']

function DaftarLapangan() {
  const [jenis, setJenis] = useState('Semua')
  const tampil = jenis === 'Semua' ? daftarLapangan : daftarLapangan.filter((l) => l.jenis === jenis)

  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-bold">Daftar Lapangan</h1>
        <div className="mb-6 flex gap-2">
          {pilihanJenis.map((j) => (
            <button key={j} onClick={() => setJenis(j)} className={`rounded border px-4 py-1 ${jenis === j ? 'border-green-700 bg-green-700 text-green-50' : 'border-green-300 bg-white'}`}>
              {j}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {tampil.map((l) => (
            <KartuLapangan key={l.id} lapangan={l} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default DaftarLapangan