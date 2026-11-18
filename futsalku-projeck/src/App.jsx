import Header from './components/Header'
import Hero from './components/Hero'
import Tentang from './components/Tentang'
import Lapangan from './components/Lapangan'
import Booking from './components/Booking'
import Footer from './components/Footer'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-green-50 font-serif leading-relaxed text-green-950">
      <Header />

      <main className="flex-1">
        <Hero />
        <Tentang />
        <Lapangan />
        <Booking />
      </main>

      <Footer />
    </div>
  )
}

export default App