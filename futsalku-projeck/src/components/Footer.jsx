import Logo from './Logo'

function Footer() {
  return (
    <footer
      id="kontak"
      className="flex items-center justify-between gap-3 bg-green-950 px-4 py-8 text-xs text-green-50 sm:text-base md:px-10"
    >
      <Logo className="flex-1" />
      <div className="flex-1 text-right">
        <p>Jl. Contoh No. 5, Jakarta</p>
        <p>halo@futsalku.example</p>
        <p>Buka setiap hari, 08.00 - 23.00</p>
      </div>
    </footer>
  )
}

export default Footer