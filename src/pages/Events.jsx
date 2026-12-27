import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import EventCard from '../components/EventCard'
import PageTitle from '../components/PageTitle'
import events from '../data/events.json'

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('soonest')
  const category = searchParams.get('category') || 'All'
  const categories = ['All', ...new Set(events.map((event) => event.category))]

  const filteredEvents = useMemo(() => {
    const result = events.filter((event) => {
      const matchesSearch = event.name.toLowerCase().includes(search.trim().toLowerCase())
      const matchesCategory = category === 'All' || event.category === category
      return matchesSearch && matchesCategory
    })
    return [...result].sort((a, b) => sort === 'latest' ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date))
  }, [category, search, sort])

  const setCategory = (value) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'All') {
      next.delete('category')
    } else {
      next.set('category', value)
    }
    setSearchParams(next)
  }

  const clearFilters = () => {
    setSearch('')
    setSort('soonest')
    setSearchParams({})
  }

  return (
    <>
      <PageTitle title="Explore Events | Event Explorer" />
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">Find your next plan</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Explore Events</h1>
        </div>

        <div className="mb-8 grid gap-3 rounded-2xl border border-white/[0.07] bg-[#191F2D] p-4 lg:grid-cols-[1fr_220px_180px_auto]">
          <label className="relative">
            <span className="sr-only">Search events</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3A9B5]" size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search event name..." className="h-12 w-full rounded-lg border border-white/10 bg-[#10131C] pl-11 pr-4 text-sm text-[#F7F7F2] placeholder:text-[#737B89] focus:border-[#B9F45B] focus:outline-none" />
          </label>
          <label className="relative">
            <span className="sr-only">Filter category</span>
            <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A3A9B5]" size={18} />
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-12 w-full rounded-lg border border-white/10 bg-[#10131C] pl-11 pr-4 text-sm focus:border-[#B9F45B] focus:outline-none">
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort events</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 text-sm focus:border-[#B9F45B] focus:outline-none">
              <option value="soonest">Soonest</option>
              <option value="latest">Latest</option>
            </select>
          </label>
          <button type="button" onClick={clearFilters} className="flex h-12 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-bold text-[#A3A9B5] hover:border-[#FF704D] hover:text-[#FF704D]"><X size={16} /> Clear</button>
        </div>

        {filteredEvents.length ? (
          <>
            <p className="mb-5 text-sm text-[#A3A9B5]">{filteredEvents.length} experience{filteredEvents.length === 1 ? '' : 's'} found</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => <EventCard key={event.id} event={event} />)}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center">
            <Search className="mx-auto text-[#A3A9B5]" size={38} />
            <h2 className="mt-5 text-xl font-black">No matching experiences</h2>
            <p className="mt-2 text-sm text-[#A3A9B5]">Try a different search or clear your category filter.</p>
            <button onClick={clearFilters} className="mt-6 rounded-lg bg-[#B9F45B] px-5 py-3 font-black text-[#10131C]">Clear filters</button>
          </div>
        )}
      </section>
    </>
  )
}
