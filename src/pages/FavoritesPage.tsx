import type { Product } from '../types'
import ProductList from '../components/ProductList'

interface FavoritesPageProps {
  products: Product[]
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

function FavoritesPage({ products, favorites, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favorites.includes(product.id))

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-900">Избранное</h1>
      {favoriteProducts.length === 0 ? (
        <p className="py-8 text-center text-slate-600">В избранном пока ничего нет</p>
      ) : (
        <ProductList
          products={favoriteProducts}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}

export default FavoritesPage