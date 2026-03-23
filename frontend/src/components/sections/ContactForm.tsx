'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '@/lib/api'

const services = ['Study Abroad Counselling','University Admission','Visa Assistance','IELTS / TOEFL Prep','Scholarship Guidance','Pre-Departure Support']
const destinations = ['Australia','Canada','United Kingdom','United States','Germany','New Zealand','Ireland','Other']

export default function ContactForm() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', service:'', destination:'', message:'' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: any) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/inquiries', form)
      toast.success('Thank you! We will contact you shortly.')
      setForm({ name:'', email:'', phone:'', service:'', destination:'', message:'' })
    } catch {
      toast.error('Failed to submit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
          <input
            name="name" value={form.name} onChange={handleChange} required
            placeholder="Your full name"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
          <input
            name="email" value={form.email} onChange={handleChange} required type="email"
            placeholder="your@email.com"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
          <input
            name="phone" value={form.phone} onChange={handleChange}
            placeholder="+977 XXXXXXXXXX"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Interested In</label>
          <select
            name="service" value={form.service} onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all bg-white"
          >
            <option value="">Select a service</option>
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Destination</label>
        <select
          name="destination" value={form.destination} onChange={handleChange}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all bg-white"
        >
          <option value="">Select destination</option>
          {destinations.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
        <textarea
          name="message" value={form.message} onChange={handleChange} required rows={4}
          placeholder="Tell us about your plans and how we can help..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all resize-none"
        />
      </div>

      <button
        type="submit" disabled={loading}
        className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-brand-500/30"
      >
        {loading ? 'Submitting...' : 'Book Free Counselling Session'}
      </button>
    </form>
  )
}
