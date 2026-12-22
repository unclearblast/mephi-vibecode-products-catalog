interface RequestStateProps {
  loading: boolean
  error: boolean
}

function RequestState({ loading, error }: RequestStateProps) {
  if (loading) {
    return <p className="py-8 text-center text-slate-600">Загрузка товаров…</p>
  }
  if (error) {
    return <p className="py-8 text-center text-red-600">Не удалось загрузить товары</p>
  }
  return null
}

export default RequestState