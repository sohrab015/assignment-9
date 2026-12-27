import { CalendarDays, Camera, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0B0D13]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_.7fr_.7fr] lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#B9F45B] text-[#10131C]"><CalendarDays size={21} /></span>
            <span className="font-black tracking-[0.08em]">EVENT <span className="text-[#B9F45B]">EXPLORER</span></span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#A3A9B5]">Discover the people, places, and experiences shaping your city. From intimate gatherings to landmark festivals, find your next memorable moment.</p>
        </div>
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em]">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#A3A9B5]">
            <Link className="hover:text-[#B9F45B]" to="/events">All Events</Link>
            <Link className="hover:text-[#B9F45B]" to="/my-profile">My Profile</Link>
            <Link className="hover:text-[#B9F45B]" to="/my-bookings">My Interests</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em]">Connect</h3>
          <div className="mt-5 space-y-3 text-sm text-[#A3A9B5]">
            <p className="flex items-center gap-2"><MapPin size={16} /> Your city</p>
            <p className="flex items-center gap-2"><Mail size={16} /> hello@eventexplorer.local</p>
            <p className="flex items-center gap-2"><Camera size={16} /> @eventexplorer</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-[#7F8694]">
        © {currentYear} Event Explorer. All experiences reserved.
      </div>
    </footer>
  )
}
