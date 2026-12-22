import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  loading: boolean
  error: boolean
}

function ProductPage({ products, loading, error }: ProductPageProps) {
  const { id } = useParams<{ id: string }>()

  if (loading || error) {
    return <RequestState loading={loading} error={error} />
  }

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Товар не найден</h1>
        <Link to="/" className="text-indigo-700 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-slate-900">{product.title}</h1>
      <p className="text-slate-600">{product.category}</p>
      <p className="text-xl font-bold text-slate-900">{product.price}</p>
      <Link to="/" className="text-indigo-700 hover:underline">
        Вернуться в каталог
      </Link>
    </section>
  )
}

export default ProductPage