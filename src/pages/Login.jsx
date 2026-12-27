import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'
import PageTitle from '../components/PageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { login, googleLogin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const finishLogin = (message = 'Welcome back') => {
    toast.success(message)
    navigate(location.state?.from?.pathname || '/', { replace: true })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email || !password) return toast.error('Email and password are required')
    setSubmitting(true)
    try {
      await login(email, password)
      finishLogin('Logged in successfully')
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
      finishLogin('Google login successful')
    } catch (error) {
      toast.error(getAuthErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageTitle title="Login | Event Explorer" />
      <section className="mx-auto flex max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-white/[0.07] bg-[#191F2D] p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#B9F45B]">Welcome back</p>
          <h1 className="mt-3 text-3xl font-black">Log in to continue</h1>
          <form onSubmit={handleSubmit} className="mt-7">
            <label className="block text-sm font-bold">Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="you@example.com" />
            </label>
            <label className="mt-4 block text-sm font-bold">Password
              <div className="relative mt-2">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 w-full rounded-lg border border-white/10 bg-[#10131C] px-4 pr-12 font-normal focus:border-[#B9F45B] focus:outline-none" placeholder="Your password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A3A9B5]" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </label>
            <Link to="/forgot-password" state={{ email }} className="mt-3 block text-right text-sm font-bold text-[#B9F45B]">Forgot Password?</Link>
            <button disabled={submitting} className="mt-5 h-12 w-full rounded-lg bg-[#B9F45B] font-black text-[#10131C] disabled:opacity-60">{submitting ? 'Signing in...' : 'Login'}</button>
          </form>
          <button type="button" onClick={handleGoogle} disabled={submitting} className="mt-3 h-12 w-full rounded-lg border border-white/10 font-bold hover:border-white/25 disabled:opacity-60">Continue with Google</button>
          <p className="mt-6 text-center text-sm text-[#A3A9B5]">New here? <Link to="/register" className="font-bold text-[#B9F45B]">Create an account</Link></p>
        </div>
      </section>
    </>
  )
}
