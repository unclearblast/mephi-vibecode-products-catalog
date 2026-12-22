import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="text-lg font-bold text-slate-900 hover:text-indigo-700">
          Каталог
        </Link>
        <Link to="/favorites" className="text-base font-medium text-indigo-700 hover:underline">
          Избранное ({favoritesCount})
        </Link>
      </nav>
    </header>
  )
}

export default Navigation