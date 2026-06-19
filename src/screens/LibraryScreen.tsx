import { Bookmark, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'
import {
  libraryCategories,
  mockAnalyses,
  type Category,
} from '../data/mockData'

export default function LibraryScreen() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('All')
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    return mockAnalyses.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesQuery =
        !query.trim() ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <AppShell>
      <div className="px-5 pt-6">
        <h1 className="text-[28px] font-bold tracking-tight">Library</h1>

        <div className="relative mt-5">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="상황이나 주제를 검색해보세요"
            className="w-full rounded-2xl bg-surface py-3.5 pl-11 pr-4 text-[15px] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-200"
          />
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {libraryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-black text-white'
                  : 'bg-neutral-100 text-neutral-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className="mt-6 divide-y divide-neutral-100">
          {filtered.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => navigate(`/analysis/${item.id}`)}
                className="flex w-full items-center gap-4 py-4 text-left"
              >
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl"
                  style={{ backgroundColor: item.thumbnailBg }}
                >
                  {item.thumbnail}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {item.category} · {item.date}
                  </p>
                </div>
                <Bookmark
                  className="h-5 w-5 shrink-0 text-black"
                  fill={item.bookmarked ? 'currentColor' : 'none'}
                  strokeWidth={1.75}
                />
              </button>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">
            검색 결과가 없어요.
          </p>
        )}
      </div>
    </AppShell>
  )
}
