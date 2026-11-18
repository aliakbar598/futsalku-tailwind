import KartuLapangan from './KartuLapangan'
import { daftarLapangan } from '../data/lapangan'

function Lapangan() {
  return (
    <section id="lapangan" className="bg-green-100 px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 text-2xl font-bold">Pilihan Lapangan</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {daftarLapangan.map((l) => (
            <KartuLapangan key={l.id} lapangan={l} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Lapangan