import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <Link to={`/products/${product.id}`} className="flex flex-1 flex-col gap-1">
        <span className="text-base font-semibold text-indigo-700 hover:underline">
          {product.title}
        </span>
        <span className="text-sm text-slate-500">{product.category}</span>
        <span className="text-lg font-bold text-slate-900">{product.price}</span>
      </Link>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        aria-pressed={isFavorite}
        className={
          isFavorite
            ? 'rounded-lg bg-rose-100 px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-200'
            : 'rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700'
        }
      >
        {isFavorite ? 'Удалить из избранного' : 'В избранное'}
      </button>
    </article>
  )
}

export default ProductCard