import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { CalendarDays, Menu, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'

const links = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/my-profile', label: 'My Profile', protected: true },
  { to: '/my-bookings', label: 'My Bookings', protected: true },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Signed out successfully')
      setOpen(false)
      navigate('/')
    } catch {
      toast.error('Could not sign out. Please try again.')
    }
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${isActive ? 'text-[#B9F45B]' : 'text-[#A3A9B5] hover:text-[#F7F7F2]'}`

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#10131C]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#B9F45B] text-[#10131C]">
            <CalendarDays size={21} strokeWidth={2.5} />
          </span>
          <span className="text-lg font-black tracking-[0.08em]">EVENT <span className="text-[#B9F45B]">EXPLORER</span></span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (!link.protected || user) && (
            <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>
          ))}
          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/my-profile" title={user.displayName || 'My Profile'} className="group relative">
                <img
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email || 'User')}&background=B9F45B&color=10131C`}
                  alt={user.displayName || 'User profile'}
                  className="h-10 w-10 rounded-full border-2 border-[#B9F45B] object-cover"
                />
                <span className="pointer-events-none absolute right-0 top-12 whitespace-nowrap rounded-lg border border-white/10 bg-[#191F2D] px-3 py-2 text-xs opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
                  {user.displayName || 'My Profile'}
                </span>
              </Link>
              <button onClick={handleLogout} className="rounded-lg border border-white/10 px-4 py-2 text-sm font-bold hover:border-[#FF704D] hover:text-[#FF704D]">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="rounded-lg bg-[#B9F45B] px-5 py-2.5 text-sm font-black text-[#10131C] transition-transform hover:-translate-y-0.5">Login</Link>
          )}
        </div>

        <button type="button" className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-[#191F2D] px-4 py-5 md:hidden">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-1">
            {links.map((link) => (!link.protected || user) && (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-bold ${isActive ? 'bg-[#B9F45B]/10 text-[#B9F45B]' : 'text-[#A3A9B5]'}`}>{link.label}</NavLink>
            ))}
            {user ? (
              <button onClick={handleLogout} className="mt-3 rounded-lg border border-[#FF704D]/40 px-4 py-3 text-left font-bold text-[#FF704D]">Logout</button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="mt-3 rounded-lg bg-[#B9F45B] px-4 py-3 text-center font-black text-[#10131C]">Login</Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
