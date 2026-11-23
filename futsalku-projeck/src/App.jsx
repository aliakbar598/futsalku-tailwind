import Header from './components/Header'
import Hero from './components/Hero'
import Tentang from './components/Tentang'
import Lapangan from './components/Lapangan'
import Booking from './components/Booking'
import Footer from './components/Footer'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import DaftarPenyewa from './components/DaftarPenyewa'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-green-50 font-serif leading-relaxed text-green-950">
      <Header />

      <main className="flex-1">
        <Hero />
        <Tentang />
        <Lapangan />
        <Booking />

        <section id="latihan" className="px-6 py-16 md:px-10">
          <div className="mx-auto max-w-4xl space-y-6">
            <h2 className="text-2xl font-bold">Latihan Hooks</h2>
            <Counter />
            <TodoList />
            <DaftarPenyewa />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App