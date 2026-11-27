import { useState } from 'react'
import { daftarLapangan, formatJam } from '../data/lapangan'

const daftarJam = Array.from({ length: 15 }, (_, i) => 8 + i)

function Jadwal({ pesanan }) {
  const [lapanganId, setLapanganId] = useState(daftarLapangan[0].id)

  function cariPemesan(jam) {
    return pesanan.find((p) => p.lapanganId === lapanganId && jam >= p.mulai && jam < p.selesai)
  }

  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-bold">Jadwal Lapangan</h1>
        <select value={lapanganId} onChange={(e) => setLapanganId(Number(e.target.value))} className="mb-6 rounded border border-green-300 bg-white px-3 py-2">
          {daftarLapangan.map((l) => (
            <option key={l.id} value={l.id}>{l.nama}</option>
          ))}
        </select>
        <table className="w-full border border-green-200 bg-green-50 text-left">
          <tbody>
            {daftarJam.map((jam) => {
              const pemesan = cariPemesan(jam)
              return (
                <tr key={jam}>
                  <td className="border-b border-green-200 px-4 py-2">{`${formatJam(jam)} - ${formatJam(jam + 1)}`}</td>
                  <td className="border-b border-green-200 px-4 py-2">{pemesan ? `Terisi (${pemesan.nama})` : 'Kosong'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Jadwal