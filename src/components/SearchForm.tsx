import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (value: string) => void
  error: string
}

function SearchForm({ onSearch, error }: SearchFormProps) {
  const [value, setValue] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(value)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="search" className="sr-only">
          Поиск по названию
        </label>
        <input
          id="search"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Поиск по названию"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        {error && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-base font-medium text-white transition hover:bg-indigo-700"
      >
        Найти
      </button>
    </form>
  )
}

export default SearchForm