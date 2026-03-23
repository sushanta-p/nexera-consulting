'use client'
import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import api from '@/lib/api'

export default function DestinationsSection() {
  const [destinations, setDestinations] = useState<any[]>([])

  useEffect(() => {
    api.get('/destinations').then(r => setDestinations(r.data)).catch(() => {})
  }, [])

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Study Destinations</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Where Do You Want to <span className="gradient-text">Study?</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From Australia to the UK, we guide students to top universities across the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d) => (
            <div
              key={d.id}
              className="card-hover group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer"
            >
              <div className="h-36 bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
                  backgroundSize: '24px 24px'
                }} />
                <span className="text-7xl relative z-10">{d.flag_emoji}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-xl font-bold text-gray-900">{d.country}</h3>
                  <ArrowRight className="w-5 h-5 text-brand-500 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{d.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
