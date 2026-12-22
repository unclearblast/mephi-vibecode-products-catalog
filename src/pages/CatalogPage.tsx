import { useState } from 'react'
import type { Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

function CatalogPage({
  products,
  loading,
  error,
  favorites,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const [formError, setFormError] = useState('')

  const handleSearch = (value: string) => {
    const trimmed = value.trim()
    if (trimmed.length === 0) {
      setFormError('Введите название товара')
      return
    }
    if (trimmed.length < 2) {
      setFormError('Введите минимум 2 символа')
      return
    }
    setFormError('')
    setQuery(trimmed)
  }

  const filtered = query
    ? products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))
    : products

  const showEmpty = !loading && !error && query !== '' && filtered.length === 0

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-900">Каталог товаров</h1>
      <SearchForm onSearch={handleSearch} error={formError} />
      <RequestState loading={loading} error={error} />
      {!loading && !error && (
        <>
          {showEmpty ? (
            <p className="py-8 text-center text-slate-600">Ничего не найдено</p>
          ) : (
            <ProductList
              products={filtered}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
            />
          )}
        </>
      )}
    </section>
  )
}

export default CatalogPage