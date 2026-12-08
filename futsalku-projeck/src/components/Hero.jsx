import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="bg-pitch text-mist">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-medium tracking-wide text-lime">Jakarta · buka tiap hari</p>
          <h1 className="mt-3 font-display text-6xl uppercase leading-none text-card sm:text-7xl">
            Booking lapangan futsal, tanpa antre
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist/80">
            Pilih lapangan, kunci jam, lalu main. Harga kelihatan dari awal, slot yang bentrok tidak bisa diambil dua kali.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/booking" className="inline-flex min-h-12 items-center rounded-full bg-lime px-6 font-semibold text-pitch">
              Pesan sekarang
            </Link>
            <Link to="/lapangan" className="inline-flex min-h-12 items-center rounded-full border border-mist/30 px-6 font-semibold text-card">
              Lihat lapangan
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-lime/40 bg-turf">
          <div className="absolute inset-6 border-2 border-mist/80">
            <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-mist/80" />
            <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-mist/80" />
          </div>
          <p className="absolute bottom-4 left-4 font-display text-3xl uppercase text-lime">3 lapangan siap</p>
        </div>
      </div>
    </section>
  )
}

export default Hero