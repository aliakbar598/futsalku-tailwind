import Logo from './Logo'

const menu = [
  { nama: 'Beranda', href: '#beranda' },
  { nama: 'Tentang', href: '#tentang' },
  { nama: 'Lapangan', href: '#lapangan' },
  { nama: 'Booking', href: '#booking' },
  { nama: 'Kontak', href: '#kontak' },
]

function Header() {
  return (
    <header className="flex items-center justify-between gap-3 bg-green-100 px-4 py-4 md:px-10">
      <a href="#beranda">
        <Logo />
      </a>
      <nav>
        <ul className="flex gap-2.5 text-xs sm:gap-6 sm:text-base">
          {menu.map((item) => (
            <li key={item.nama}>
              <a href={item.href} className="hover:underline">
                {item.nama}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header