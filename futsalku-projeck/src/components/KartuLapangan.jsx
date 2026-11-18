function KartuLapangan({ lapangan }) {
  return (
    <article className="rounded-lg border border-green-200 bg-green-50 p-5">
      <h3 className="mb-2 text-xl font-bold">{lapangan.nama}</h3>
      <p>{lapangan.deskripsi}</p>
      <p className="mt-2 font-bold">
        {`Rp${lapangan.harga.toLocaleString('id-ID')} / jam`}
      </p>
    </article>
  )
}

export default KartuLapangan