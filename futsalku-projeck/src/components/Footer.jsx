function Footer() {
  return (
    <footer className="bg-pitch text-mist">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl uppercase text-lime">FK FutsalKu</p>
          <p className="mt-2 text-sm text-mist/70">Booking lapangan, tanpa antre di loket.</p>
        </div>
        <p className="text-sm leading-relaxed text-mist/80">
          Tiga lapangan di satu tempat. Pesan slot, cek yang masih kosong, atau lihat jadwal.
        </p>
        <div className="text-sm leading-relaxed md:text-right">
          <p>Jl. Veteran No. 8, Jakarta Selatan</p>
          <p className="mt-2">halo@futsalku.id</p>
          <p className="mt-2">Setiap hari, 08.00–22.00</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer