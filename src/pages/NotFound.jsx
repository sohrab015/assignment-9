import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

export default function NotFound() {
  return (
    <>
      <PageTitle title="Page Not Found | Event Explorer" />
      <section className="mx-auto flex min-h-[68vh] max-w-[1280px] items-center justify-center px-4 py-16 text-center">
        <div>
          <div className="relative mx-auto h-44 w-44">
            <div className="absolute inset-0 rotate-6 rounded-full border-2 border-dashed border-[#B9F45B]/40" />
            <div className="absolute inset-4 -rotate-6 rounded-full bg-[#191F2D]" />
            <span className="absolute inset-0 grid place-items-center text-6xl font-black text-[#B9F45B]">404</span>
          </div>
          <h1 className="mt-8 text-4xl font-black sm:text-5xl">Oops! Page Not Found</h1>
          <p className="mx-auto mt-4 max-w-md text-[#A3A9B5]">The page you were looking for moved, ended, or never existed. Let’s get you back to discovering great events.</p>
          <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#B9F45B] px-6 py-3.5 font-black text-[#10131C]"><ArrowLeft size={18} /> Back to Home</Link>
        </div>
      </section>
    </>
  )
}
