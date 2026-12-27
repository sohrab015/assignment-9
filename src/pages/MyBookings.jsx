import { ArrowRight, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import events from '../data/events.json'
import EventCard from '../components/EventCard'
import PageTitle from '../components/PageTitle'

export default function MyBookings() {
  return (
    <>
      <PageTitle title="My Bookings | Event Explorer" />
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">My event dashboard</p>
        <h1 className="mt-3 text-4xl font-black">My Event Interests</h1>

        <div className="mt-8 flex gap-4 rounded-2xl border border-[#B9F45B]/20 bg-[#B9F45B]/[0.06] p-5">
          <Info className="shrink-0 text-[#B9F45B]" />
          <div>
            <h2 className="font-black">Demo reservations</h2>
            <p className="mt-1 text-sm leading-6 text-[#A3A9B5]">This assignment does not store bookings in a database or localStorage. Use this dashboard to revisit upcoming events and reserve seats on their detail pages.</p>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#FF704D]">Worth exploring</p>
            <h2 className="mt-2 text-2xl font-black">Upcoming events</h2>
          </div>
          <Link to="/events" className="hidden items-center gap-2 text-sm font-black text-[#B9F45B] sm:flex">Browse all <ArrowRight size={17} /></Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 6).map((event) => <EventCard key={event.id} event={event} compact />)}
        </div>
      </section>
    </>
  )
}
