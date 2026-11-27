import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Lapangan from '../components/Lapangan'

function Beranda() {
  return (
    <>
      <Hero />
      <Lapangan />
      <div className="px-6 pb-16 md:px-10">
        <div className="mx-auto max-w-4xl">
          <Link to="/booking" className="inline-block rounded bg-green-700 px-5 py-2 font-bold text-green-50">
            Booking sekarang
          </Link>
        </div>
      </div>
    </>
  )
}

export default Beranda