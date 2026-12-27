import { CalendarDays, MapPin, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function EventCard({ event, compact = false }) {
  const date = new Intl.DateTimeFormat('en', { month: 'short', day: '2-digit', year: 'numeric' }).format(new Date(`${event.date}T12:00:00`))

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#191F2D] transition-all duration-300 hover:-translate-y-1 hover:border-[#B9F45B]/30 hover:shadow-[0_20px_50px_rgba(0,0,0,.25)]">
      <Link to={`/events/${event.id}`} className="block overflow-hidden">
        <img src={event.thumbnail} alt={event.name} className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${compact ? 'h-44' : 'h-56'}`} loading="lazy" />
      </Link>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#B9F45B]/10 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#B9F45B]">{event.category}</span>
          {event.featured && <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[#FF704D]">Featured</span>}
        </div>
        <h3 className="text-xl font-black leading-tight"><Link to={`/events/${event.id}`} className="hover:text-[#B9F45B]">{event.name}</Link></h3>
        <div className="mt-5 space-y-2.5 text-sm text-[#A3A9B5]">
          <p className="flex items-center gap-2"><CalendarDays size={15} className="text-[#B9F45B]" /> {date} · {event.time}</p>
          <p className="flex items-center gap-2"><MapPin size={15} className="text-[#FF704D]" /> {event.location}</p>
          <p className="flex items-center gap-2"><Ticket size={15} /> {event.entryFee}</p>
        </div>
        <Link to={`/events/${event.id}`} className="mt-5 flex w-full items-center justify-center rounded-lg border border-white/10 py-3 text-sm font-black transition-colors group-hover:border-[#B9F45B] group-hover:bg-[#B9F45B] group-hover:text-[#10131C]">
          View Details
        </Link>
      </div>
    </article>
  )
}
