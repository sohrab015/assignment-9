import { ArrowRight } from 'lucide-react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const slides = [
  {
    title: "Discover what's happening around you",
    text: 'Curated local experiences, live moments, and communities worth showing up for.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=88',
  },
  {
    title: 'Experience music, culture & creativity',
    text: 'Find concerts, exhibitions, festivals, and nights that stay with you.',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=88',
  },
  {
    title: 'Connect, learn & explore together',
    text: 'Meet people who share your curiosity and turn plans into real experiences.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1800&q=88',
  },
]

export default function HeroSlider() {
  return (
    <section className="relative h-[520px] md:h-[600px]" id="hero">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full">
              <img src={slide.image} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,19,28,.92)_0%,rgba(16,19,28,.68)_48%,rgba(16,19,28,.12)_100%)]" />
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-8">
                  <div className="max-w-2xl">
                    <p className="mb-5 text-xs font-black uppercase tracking-[0.24em] text-[#B9F45B]">Happening near you</p>
                    <h1 className="text-4xl font-black leading-[1.05] sm:text-5xl md:text-6xl">{slide.title}</h1>
                    <p className="mt-6 max-w-xl text-base leading-7 text-[#D1D4DA] sm:text-lg">{slide.text}</p>
                    <a href="#upcoming-events" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#B9F45B] px-6 py-3.5 font-black text-[#10131C] transition-transform hover:-translate-y-1">
                      Explore events <ArrowRight size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <style>{`
        .swiper-button-next,.swiper-button-prev{color:#B9F45B; width:44px;height:44px;border-radius:999px;background:rgba(16,19,28,.75);border:1px solid rgba(255,255,255,.12)}
        .swiper-button-next:after,.swiper-button-prev:after{font-size:16px;font-weight:900}
        .swiper-pagination-bullet{background:#F7F7F2;opacity:.55}.swiper-pagination-bullet-active{background:#B9F45B!important;opacity:1}
        @media(max-width:640px){.swiper-button-next,.swiper-button-prev{display:none}}
      `}</style>
    </section>
  )
}
