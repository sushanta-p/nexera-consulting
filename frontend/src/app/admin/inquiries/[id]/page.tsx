'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Mail, Phone, Globe, Calendar, MessageSquare } from 'lucide-react'
import api from '@/lib/api'
import toast from 'react-hot-toast'

export default function InquiryDetail() {
  const { id } = useParams()
  const router = useRouter()
  const [inquiry, setInquiry] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ status: '', notes: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.get(`/admin/inquiries/${id}`)
      .then(r => {
        setInquiry(r.data)
        setForm({ status: r.data.status, notes: r.data.notes || '' })
      })
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false))
  }, [id])

  const save = async () => {
    setSaving(true)
    try {
      const { data } = await api.put(`/admin/inquiries/${id}`, form)
      setInquiry(data)
      toast.success('Updated successfully')
    } catch { toast.error('Failed to update') }
    finally { setSaving(false) }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!inquiry) return <div className="text-center py-20 text-gray-400">Inquiry not found</div>

  return (
    <div className="max-w-3xl space-y-6">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Inquiries
      </button>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xl font-bold font-display">
              {inquiry.name?.charAt(0)}
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-gray-900">{inquiry.name}</h1>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${inquiry.status === 'new' ? 'bg-blue-100 text-blue-700' : inquiry.status === 'converted' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {inquiry.status}
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-400">{new Date(inquiry.created_at).toLocaleString()}</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {[
            { icon: Mail, label: 'Email', value: inquiry.email, href: `mailto:${inquiry.email}` },
            { icon: Phone, label: 'Phone', value: inquiry.phone || 'Not provided', href: inquiry.phone ? `tel:${inquiry.phone}` : undefined },
            { icon: Globe, label: 'Destination', value: inquiry.destination || 'Not specified' },
            { icon: MessageSquare, label: 'Service', value: inquiry.service || 'General Inquiry' },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
              <Icon className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs text-gray-400 font-medium">{label}</div>
                {href ? (
                  <a href={href} className="text-sm text-brand-600 hover:underline font-medium">{value}</a>
                ) : (
                  <div className="text-sm text-gray-800 font-medium">{value}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-xl p-5 mb-6">
          <div className="text-xs text-gray-400 font-medium mb-2">Message</div>
          <p className="text-gray-700 text-sm leading-relaxed">{inquiry.message}</p>
        </div>
      </div>

      {/* Update form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-5">Update Status</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
            <select
              value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 bg-white"
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Internal Notes</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
              placeholder="Add notes about this inquiry..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none"
            />
          </div>
          <button
            onClick={save} disabled={saving}
            className="bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
