import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'

const menu = [
  { nama: 'Beranda', to: '/' },
  { nama: 'Tentang', to: '/tentang' },
  { nama: 'Lapangan', to: '/lapangan' },
  { nama: 'Kontak', to: '/kontak' },
]

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link to="/"><Logo /></Link>
        <nav>
          <ul className="flex flex-wrap items-center gap-1">
            {menu.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink/80 hover:bg-mist hover:text-ink"
                >
                  {item.nama}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header