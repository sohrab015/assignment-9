import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'
import PageTitle from '../components/PageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', photoURL: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { createAccount, googleLogin } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.password) return 'All required fields must be filled'
    if (form.password.length < 6) return 'Password must be at least 6 characters'
    if (!/[A-Z]/.test(form.password)) return 'Password must include one uppercase letter'
    if (!/[a-z]/.test(form.password)) return 'Password must include one lowercase letter'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email address'
    return null
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationError = validate()
    if (validationError) return toast.error(validationError)
    setSubmitting(true)
    try {
      await createAccount(form.name.trim(), form.email.trim(), form.password, form.photoURL.trim())
      navigate('/')
    } catch (error) {
      toast.error(getAuthErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogle = async () => {
    setSubmitting(true)
    try {
      await googleLogin()
      toast.success('Google account connected')
      navigate('/')
    } catch (error) {
      toast.error(getAuthErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  return (
    <>
      <PageTitle title="Create Account | Event Explorer" />
      <section className="mx-auto flex max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-white/[0.07] bg-[#191F2D] p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">Join the community</p>
          <h1 className="mt-3 text-3xl font-black">Create your account</h1>
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <label className="block text-sm font-bold">Full Name
              <input value={form.name} onChange={update('name')} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="Your name" />
            </label>
            <label className="block text-sm font-bold">Email
              <input type="email" value={form.email} onChange={update('email')} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="you@example.com" />
            </label>
            <label className="block text-sm font-bold">Photo URL
              <input type="url" value={form.photoURL} onChange={update('photoURL')} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="https://..." />
            </label>
            <label className="block text-sm font-bold">Password
              <div className="relative mt-2">
                <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} className="h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 pr-12 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="Uppercase, lowercase, 6+" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A3A9B5]" aria-label="Toggle password visibility">{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button>
              </div>
            </label>
            <button disabled={submitting} className="h-12 w-full rounded-lg bg-[#B9F45B] font-black text-[#10131C] disabled:opacity-60">{submitting ? 'Creating account...' : 'Create Account'}</button>
          </form>
          <button type="button" onClick={handleGoogle} disabled={submitting} className="mt-3 h-12 w-full rounded-lg border border-white/10 font-bold hover:border-white/25 disabled:opacity-60">Continue with Google</button>
          <p className="mt-6 text-center text-sm text-[#A3A9B5]">Already registered? <Link to="/login" className="font-bold text-[#B9F45B]">Log in</Link></p>
        </div>
      </section>
    </>
  )
}
