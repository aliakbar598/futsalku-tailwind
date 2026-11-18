import { formatJam, formatRupiah } from '../data/lapangan'

function DaftarPesanan({ pesanan, onBatal }) {
  if (pesanan.length === 0) {
    return <p>Belum ada pesanan.</p>
  }

  return (
    <ul className="space-y-3">
      {pesanan.map((p) => (
        <li
          key={p.id}
          className="flex items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-4"
        >
          <div>
            <p className="font-bold">{p.namaLapangan}</p>
            <p>{`${formatJam(p.mulai)} - ${formatJam(p.selesai)}, atas nama ${p.nama}`}</p>
            <p>{formatRupiah(p.total)}</p>
          </div>
          <button
            onClick={() => onBatal(p.id)}
            className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
          >
            Batalkan
          </button>
        </li>
      ))}
    </ul>
  )
}

export default DaftarPesanan