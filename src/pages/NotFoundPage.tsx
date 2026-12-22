import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-slate-900">Маршрут не найден</h1>
      <Link to="/" className="text-indigo-700 hover:underline">
        Вернуться в каталог
      </Link>
    </section>
  )
}

export default NotFoundPage