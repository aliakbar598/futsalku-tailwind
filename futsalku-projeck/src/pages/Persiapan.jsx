import Counter from '../components/Counter'
import TodoList from '../components/TodoList'
import DaftarPenyewa from '../components/DaftarPenyewa'

function Persiapan() {
  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-3xl font-bold">Persiapan Main</h1>
        <Counter />
        <TodoList />
        <DaftarPenyewa />
      </div>
    </section>
  )
}

export default Persiapan