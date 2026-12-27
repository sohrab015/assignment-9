import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'
import PageTitle from '../components/PageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'

export default function ForgotPassword() {
  const location = useLocation()
  const [email, setEmail] = useState(location.state?.email || '')
  const [submitting, setSubmitting] = useState(false)
  const { resetPassword } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email.trim()) return toast.error('Please enter your email')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast.error('Please enter a valid email address')
    setSubmitting(true)
    try {
      await resetPassword(email.trim())
      toast.success('Password reset email sent')
      window.location.assign('https://mail.google.com/')
    } catch (error) {
      toast.error(getAuthErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageTitle title="Reset Password | Event Explorer" />
      <section className="mx-auto flex max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-white/[0.07] bg-[#191F2D] p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">Account recovery</p>
          <h1 className="mt-3 text-3xl font-black">Reset your password</h1>
          <p className="mt-3 text-sm leading-6 text-[#A3A9B5]">Enter your email and we’ll send password reset instructions.</p>
          <form onSubmit={handleSubmit} className="mt-7">
            <label className="block text-sm font-bold">Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="you@example.com" />
            </label>
            <button disabled={submitting} className="mt-5 h-12 w-full rounded-lg bg-[#B9F45B] font-black text-[#10131C] disabled:opacity-60">{submitting ? 'Sending...' : 'Reset Password'}</button>
          </form>
          <Link to="/login" className="mt-6 block text-center text-sm font-bold text-[#A3A9B5] hover:text-[#B9F45B]">← Back to Login</Link>
        </div>
      </section>
    </>
  )
}
