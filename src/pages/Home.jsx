import { ArrowRight, Compass, Ticket, Users, Layers3, Cpu, Music2, Dumbbell, Palette, BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import EventCard from '../components/EventCard'
import PageTitle from '../components/PageTitle'
import events from '../data/events.json'

const benefits = [
  { icon: Compass, title: 'Discover Local Experiences', text: 'Find memorable events happening right where you live.' },
  { icon: Ticket, title: 'Easy Event Reservations', text: 'Move from discovery to reservation in just a few clicks.' },
  { icon: Users, title: 'Connect With Communities', text: 'Meet people who share your interests and passions.' },
  { icon: Layers3, title: 'Explore Different Interests', text: 'Move freely across culture, sport, business, and technology.' },
]

const categoryIcons = { Technology: Cpu, Music: Music2, Sports: Dumbbell, Art: Palette, Business: BriefcaseBusiness, Education: GraduationCap }

export default function Home() {
  const featured = events.filter((event) => event.featured).slice(0, 6)
  const categories = ['Technology', 'Music', 'Sports', 'Art', 'Business', 'Education']

  return (
    <>
      <PageTitle title="Event Explorer | Discover Local Events" />
      <HeroSlider />

      <section id="upcoming-events" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">On your calendar</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Upcoming events</h2>
          </div>
          <Link to="/events" className="hidden items-center gap-2 text-sm font-black text-[#B9F45B] sm:flex">View all <ArrowRight size={17} /></Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
        <Link to="/events" className="mt-8 flex items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-sm font-black sm:hidden">View all events <ArrowRight size={17} /></Link>
      </section>

      <section className="border-y border-white/[0.06] bg-[#191F2D]">
        <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF704D]">Built for discovery</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">WHY EVENT EXPLORER?</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/[0.07] bg-[#10131C] p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#B9F45B] text-[#10131C]"><Icon size={22} /></span>
                <h3 className="mt-5 font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#A3A9B5]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">Pick your energy</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">EXPLORE EVENT CATEGORIES</h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = categoryIcons[category]
            return (
              <Link key={category} to={`/events?category=${encodeURIComponent(category)}`} className="group flex min-h-40 flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-[#191F2D] p-4 text-center transition-all hover:border-[#B9F45B]/40 hover:bg-[#202737]">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-[#B9F45B]/20 text-[#B9F45B] transition-transform group-hover:scale-110"><Icon size={24} /></span>
                <span className="mt-4 font-black">{category}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-[#B9F45B]/20 bg-[#191F2D] px-6 py-14 text-center sm:px-12">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF704D]">Make a plan</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">Your Next Experience Starts Here.</h2>
          <Link to="/events" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#B9F45B] px-7 py-4 font-black text-[#10131C] transition-transform hover:-translate-y-1">Explore events <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  )
}
