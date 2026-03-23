'use client'
import { useEffect, useState } from 'react'
import { Star, Quote } from 'lucide-react'
import api from '@/lib/api'

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<any[]>([])

  useEffect(() => {
    api.get('/testimonials').then(r => setTestimonials(r.data)).catch(() => {})
  }, [])

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Student Stories</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            What Our Students <span className="gradient-text">Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="card-hover bg-gray-50 border border-gray-100 rounded-2xl p-7 relative">
              <Quote className="w-8 h-8 text-brand-200 mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.university} • {t.country}</div>
                </div>
                <div className="ml-auto flex items-center gap-0.5">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-gold-500 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
