'use client'
import { useEffect, useState } from 'react'
import { MessageSquare, TrendingUp, Users, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  converted: 'bg-green-100 text-green-700',
  closed: 'bg-gray-100 text-gray-600',
}

export default function Dashboard() {
  const [stats, setStats] = useState<any>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/inquiries/stats')
      .then(r => setStats(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const cards = [
    { label: 'Total Inquiries', value: stats.total || 0, icon: MessageSquare, color: 'bg-blue-500', change: '+12%' },
    { label: 'New Inquiries', value: stats.new || 0, icon: AlertCircle, color: 'bg-purple-500', change: 'This week' },
    { label: 'Contacted', value: stats.contacted || 0, icon: Clock, color: 'bg-orange-500', change: 'In progress' },
    { label: 'Converted', value: stats.converted || 0, icon: CheckCircle, color: 'bg-green-500', change: 'Students enrolled' },
  ]

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${c.color} text-white flex items-center justify-center`}>
                <c.icon className="w-5 h-5" />
              </div>
              <span className="text-xs text-gray-400 font-medium">{c.change}</span>
            </div>
            <div className="text-3xl font-bold font-display text-gray-900">{c.value}</div>
            <div className="text-gray-500 text-sm mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Recent inquiries */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between p-6 border-b border-gray-50">
          <h2 className="font-semibold text-gray-900">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-sm text-brand-600 hover:underline">View all</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {stats.recent?.length === 0 && (
            <div className="p-8 text-center text-gray-400 text-sm">No inquiries yet</div>
          )}
          {stats.recent?.map((inq: any) => (
            <Link key={inq.id} href={`/admin/inquiries/${inq.id}`} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-bold">
                  {inq.name?.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-gray-900 text-sm">{inq.name}</div>
                  <div className="text-gray-400 text-xs">{inq.email} · {inq.service || 'General'}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[inq.status] || 'bg-gray-100 text-gray-600'}`}>
                  {inq.status}
                </span>
                <span className="text-gray-300 text-xs">
                  {new Date(inq.created_at).toLocaleDateString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Manage Inquiries', href: '/admin/inquiries', color: 'bg-blue-50 text-blue-700 border-blue-100' },
          { label: 'Manage Testimonials', href: '/admin/testimonials', color: 'bg-purple-50 text-purple-700 border-purple-100' },
          { label: 'Manage Services', href: '/admin/services', color: 'bg-green-50 text-green-700 border-green-100' },
          { label: 'Site Settings', href: '/admin/settings', color: 'bg-orange-50 text-orange-700 border-orange-100' },
        ].map(q => (
          <Link key={q.href} href={q.href} className={`border rounded-xl p-4 text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-sm ${q.color}`}>
            {q.label} →
          </Link>
        ))}
      </div>
    </div>
  )
}
