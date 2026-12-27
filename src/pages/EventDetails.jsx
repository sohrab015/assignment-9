import { useState } from 'react'
import { CalendarDays, MapPin, Ticket, UserRound } from 'lucide-react'
import { useParams, Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import events from '../data/events.json'
import { useAuth } from '../context/AuthProvider'
import PageTitle from '../components/PageTitle'

export default function EventDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const event = events.find((item) => item.id === id)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({ name: user?.displayName || '', email: user?.email || '' })

  if (!event) return <Navigate to="/404" replace />
  const date = new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(`${event.date}T12:00:00`))

  const reserveSeat = async (submitEvent) => {
    submitEvent.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      toast.error('Name and email are required')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error('Please enter a valid email address')
      return
    }
    setSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 450))
    toast.success(`Seat reserved for ${event.name}`)
    setSubmitting(false)
  }

  return (
    <>
      <PageTitle title={`${event.name} | Event Explorer`} />
      <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px]">
          <img src={event.thumbnail} alt={event.name} className="h-[360px] w-full object-cover md:h-[520px]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(16,19,28,.92),transparent_70%)]" />
          <div className="absolute bottom-0 left-0 p-6 md:p-10">
            <span className="rounded-full bg-[#B9F45B] px-4 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#10131C]">{event.category}</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">{event.name}</h1>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="grid gap-3 rounded-2xl border border-white/[0.07] bg-[#191F2D] p-5 sm:grid-cols-2 lg:grid-cols-4">
              <div><CalendarDays size={18} className="text-[#B9F45B]" /><p className="mt-2 text-xs text-[#A3A9B5]">Date</p><p className="mt-1 text-sm font-bold">{date}</p></div>
              <div><CalendarDays size={18} className="text-[#B9F45B]" /><p className="mt-2 text-xs text-[#A3A9B5]">Time</p><p className="mt-1 text-sm font-bold">{event.time}</p></div>
              <div><MapPin size={18} className="text-[#FF704D]" /><p className="mt-2 text-xs text-[#A3A9B5]">Location</p><p className="mt-1 text-sm font-bold">{event.location}</p></div>
              <div><Ticket size={18} /><p className="mt-2 text-xs text-[#A3A9B5]">Entry fee</p><p className="mt-1 text-sm font-bold">{event.entryFee}</p></div>
            </div>

            <section className="mt-10">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF704D]">The experience</p>
              <h2 className="mt-3 text-3xl font-black">About this event</h2>
              <p className="mt-5 text-base leading-8 text-[#C2C6CF]">{event.fullDescription}</p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-black">Event agenda</h2>
              <div className="mt-5 space-y-3">
                {event.agenda.map((item) => (
                  <div key={item} className="rounded-xl border border-white/[0.07] bg-[#191F2D] px-5 py-4 text-sm text-[#D1D4DA]">{item}</div>
                ))}
              </div>
            </section>

            <section className="mt-10 flex items-center gap-4 rounded-2xl border border-white/[0.07] p-5">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#B9F45B]/10 text-[#B9F45B]"><UserRound /></span>
              <div><p className="text-xs text-[#A3A9B5]">Organized by</p><p className="mt-1 font-black">{event.organizer}</p></div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <form onSubmit={reserveSeat} className="rounded-2xl border border-[#B9F45B]/20 bg-[#191F2D] p-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#B9F45B]">Reserve your seat</p>
              <h2 className="mt-2 text-2xl font-black">Join this experience</h2>
              <label className="mt-6 block text-sm font-bold">Name
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" />
              </label>
              <label className="mt-4 block text-sm font-bold">Email
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" />
              </label>
              <button type="submit" disabled={submitting} className="mt-6 h-12 w-full rounded-lg bg-[#B9F45B] font-black text-[#10131C] disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? 'Reserving...' : 'Reserve Seat'}
              </button>
              <p className="mt-4 text-xs leading-5 text-[#A3A9B5]">Demo reservation only. No payment or permanent booking is created.</p>
            </form>
          </aside>
        </div>
      </section>
    </>
  )
}
