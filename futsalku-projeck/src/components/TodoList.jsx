import { useState } from 'react'

function TodoList() {
  const [perlengkapan, setPerlengkapan] = useState([
    { id: 1, nama: 'Bola futsal', sudahDibawa: false },
    { id: 2, nama: 'Rompi tim', sudahDibawa: false },
  ])
  const [inputBaru, setInputBaru] = useState('')

  const belumDibawa = perlengkapan.filter((b) => !b.sudahDibawa).length

  function tambahBarang(e) {
    e.preventDefault()
    if (inputBaru.trim() === '') return

    // Bikin array baru, jangan push ke array lama
    setPerlengkapan([
      ...perlengkapan,
      { id: Date.now(), nama: inputBaru.trim(), sudahDibawa: false },
    ])
    setInputBaru('')
  }

  function tandaiBarang(id) {
    setPerlengkapan(
      perlengkapan.map((b) =>
        b.id === id ? { ...b, sudahDibawa: !b.sudahDibawa } : b
      )
    )
  }

  function hapusBarang(id) {
    setPerlengkapan(perlengkapan.filter((b) => b.id !== id))
  }

  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-5">
      <h3 className="mb-2 text-xl font-bold">Perlengkapan yang Dibawa</h3>
      <p className="mb-3">Belum dibawa: {belumDibawa} barang</p>

      <form onSubmit={tambahBarang} className="mb-4 flex gap-2">
        <input
          type="text"
          value={inputBaru}
          onChange={(e) => setInputBaru(e.target.value)}
          placeholder="Contoh: Botol minum"
          className="flex-1 rounded border border-green-300 bg-white px-3 py-1"
        />
        <button
          type="submit"
          className="rounded bg-green-700 px-4 py-1 text-green-50 hover:bg-green-800"
        >
          Tambah
        </button>
      </form>

      {perlengkapan.length === 0 ? (
        <p>Daftarnya kosong.</p>
      ) : (
        <ul className="space-y-2">
          {perlengkapan.map((b) => (
            <li key={b.id} className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={b.sudahDibawa}
                  onChange={() => tandaiBarang(b.id)}
                />
                <span className={b.sudahDibawa ? 'line-through opacity-60' : ''}>
                  {b.nama}
                </span>
              </label>
              <button
                onClick={() => hapusBarang(b.id)}
                className="text-sm text-red-700 hover:underline"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TodoList