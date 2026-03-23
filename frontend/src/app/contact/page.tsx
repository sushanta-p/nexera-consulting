import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/sections/ContactForm'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <div className="hero-gradient text-white py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl font-bold mb-4">Get In Touch</h1>
            <p className="text-blue-100 text-lg">Book your free counselling session today. Our experts are ready to guide you.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Info */}
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Contact Information</h2>
                <p className="text-gray-500 text-sm">Reach us through any of these channels.</p>
              </div>
              {[
                { icon: Phone, label: 'Phone', value: '+977 1 5970315', href: 'tel:+9771234567890' },
                { icon: Mail, label: 'Email', value: 'info@nexera.com.np', href: 'mailto:info@nexera.com.np' },
                { icon: MapPin, label: 'Address', value: 'Kathmandu, Nepal', href: '#' },
                { icon: Clock, label: 'Office Hours', value: 'Sun–Fri: 9AM – 6PM', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-brand-200 hover:bg-brand-50 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</div>
                    <div className="text-gray-800 font-medium text-sm mt-0.5">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Book a Free Counselling</h2>
              <p className="text-gray-500 text-sm mb-8">Fill in the form and we'll get back to you within 24 hours.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
