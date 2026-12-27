import { useState } from 'react'
import { Mail, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'
import PageTitle from '../components/PageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'

export default function MyProfile() {
  const { user, updateUserProfile } = useAuth()
  const [form, setForm] = useState({ name: user?.displayName || '', photoURL: user?.photoURL || '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim()) return toast.error('Name is required')
    setSubmitting(true)
    try {
      await updateUserProfile(form.name.trim(), form.photoURL.trim())
      toast.success('Profile updated successfully')
    } catch (error) {
      toast.error(getAuthErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const photo = form.photoURL || user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || user?.email || 'User')}&background=B9F45B&color=10131C`

  return (
    <>
      <PageTitle title="My Profile | Event Explorer" />
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">Account</p>
        <h1 className="mt-3 text-4xl font-black">My Profile</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr]">
          <aside className="rounded-2xl border border-white/[0.07] bg-[#191F2D] p-6 text-center">
            <img src={photo} alt={form.name || 'User profile'} className="mx-auto h-32 w-32 rounded-full border-4 border-[#B9F45B] object-cover" />
            <h2 className="mt-5 text-xl font-black">{user?.displayName || 'Event Explorer User'}</h2>
            <p className="mt-2 flex items-center justify-center gap-2 text-sm text-[#A3A9B5]"><Mail size={15} /> {user?.email}</p>
            <div className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#B9F45B]/10 py-3 text-sm font-bold text-[#B9F45B]"><ShieldCheck size={17} /> Account active</div>
          </aside>

          <form onSubmit={handleSubmit} className="h-fit rounded-2xl border border-white/[0.07] bg-[#191F2D] p-6 sm:p-8">
            <h2 className="text-2xl font-black">Edit profile</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-bold">Name
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" />
              </label>
              <label className="block text-sm font-bold">Photo URL
                <input type="url" value={form.photoURL} onChange={(e) => setForm({ ...form, photoURL: e.target.value })} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="https://..." />
              </label>
            </div>
            <div className="mt-5">
              <label className="block text-sm font-bold text-[#A3A9B5]">Email address
                <input value={user?.email || ''} readOnly disabled className="mt-2 h-12 w-full rounded-lg border border-white/[0.06] bg-white/[0.03] px-4 text-[#737B89]" />
              </label>
            </div>
            <button disabled={submitting} className="mt-6 h-12 rounded-lg bg-[#B9F45B] px-6 font-black text-[#10131C] disabled:opacity-60">{submitting ? 'Saving...' : 'Save Changes'}</button>
          </form>
        </div>
      </section>
    </>
  )
}
