'use client'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Star } from 'lucide-react'

const stats = [
  { value: '5000+', label: 'Students Placed' },
  { value: '98%', label: 'Visa Success Rate' },
  { value: '15+', label: 'Countries' },
  { value: '10+', label: 'Years Experience' },
]

export default function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-brand-400/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        {/* Grid dots */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="text-white space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium">
              <Star className="w-4 h-4 text-gold-400 fill-current" />
              <span>#1 Study Abroad Consultant in Nepal</span>
            </div>

            <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              Your Gateway to{' '}
              <span className="text-gold-400">Global</span>{' '}
              Education
            </h1>

            <p className="text-blue-100 text-lg leading-relaxed max-w-lg">
              Expert counselling for study abroad, visa assistance, and university admissions. Join 5000+ students who achieved their dreams with Nexera.
            </p>

            <ul className="space-y-2">
              {['Free initial counselling session', 'End-to-end visa support', '98% visa success rate'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-blue-100 text-sm">
                  <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold px-7 py-3.5 rounded-full transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-gold-400/30 hover:-translate-y-0.5"
              >
                Free Counselling <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="border border-white/30 hover:border-white/60 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:bg-white/10"
              >
                Our Services
              </Link>
            </div>
          </div>

          {/* Right - Stats Card */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((s) => (
                    <div key={s.label} className="bg-white/10 rounded-2xl p-5 text-center">
                      <div className="text-3xl font-bold font-display text-white">{s.value}</div>
                      <div className="text-blue-200 text-sm mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl p-4 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {['A','B','C','D'].map((l,i) => (
                      <div key={i} className="w-9 h-9 rounded-full bg-brand-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                        {l}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">500+ students enrolled this year</div>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-gold-500 fill-current" />
                      ))}
                      <span className="text-gray-500 text-xs ml-1">5.0 rating</span>
                    </div>
                  </div>
                </div>

                <div className="text-center text-blue-200 text-sm">
                  🌏 Trusted by students across Nepal since 2014
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 840 0 720 0C600 0 240 60 0 20L0 60Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
