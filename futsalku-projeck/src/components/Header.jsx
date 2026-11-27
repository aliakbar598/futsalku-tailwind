import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'

const menu = [
  { nama: 'Beranda', to: '/' },
  { nama: 'Lapangan', to: '/lapangan' },
  { nama: 'Booking', to: '/booking' },
  { nama: 'Jadwal', to: '/jadwal' },
  { nama: 'Tentang', to: '/tentang' },
  { nama: 'Kontak', to: '/kontak' },
  { nama: 'Persiapan', to: '/persiapan' },
]

function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 bg-green-100 px-4 py-4 md:px-10">
      <Link to="/">
        <Logo />
      </Link>
      <nav>
        <ul className="flex flex-wrap gap-2.5 text-xs sm:gap-5 sm:text-base">
          {menu.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'font-bold underline' : 'hover:underline')}
              >
                {item.nama}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header