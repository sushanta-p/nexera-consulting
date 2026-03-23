'use client'
import { useEffect, useState } from 'react'
import { GraduationCap, School, FileText, BookOpen, Award, Plane } from 'lucide-react'
import api from '@/lib/api'

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-7 h-7" />,
  School: <School className="w-7 h-7" />,
  FileText: <FileText className="w-7 h-7" />,
  BookOpen: <BookOpen className="w-7 h-7" />,
  Award: <Award className="w-7 h-7" />,
  Plane: <Plane className="w-7 h-7" />,
}

const colors = [
  'from-blue-500 to-brand-600',
  'from-purple-500 to-pink-500',
  'from-emerald-500 to-teal-500',
  'from-orange-500 to-amber-500',
  'from-rose-500 to-pink-600',
  'from-indigo-500 to-blue-600',
]

export default function ServicesSection() {
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    api.get('/services').then(r => setServices(r.data)).catch(() => {})
  }, [])

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive support at every step of your international education journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={s.id} className="group card-hover bg-white border border-gray-100 rounded-2xl p-7 shadow-sm">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colors[i % colors.length]} text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {iconMap[s.icon] || <GraduationCap className="w-7 h-7" />}
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
