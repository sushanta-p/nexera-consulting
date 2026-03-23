import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import DestinationsSection from '@/components/sections/DestinationsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <DestinationsSection />
        <TestimonialsSection />

        {/* Why Choose Us */}
        <section className="py-24 hero-gradient text-white relative overflow-hidden">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Why Nexera</span>
                <h2 className="font-display text-4xl lg:text-5xl font-bold mt-2 mb-6 leading-tight">
                  The Most Trusted Consulting Partner in Nepal
                </h2>
                <p className="text-blue-200 text-lg leading-relaxed mb-8">
                  With over a decade of experience and 5000+ success stories, Nexera is Nepal's go-to destination for overseas education consulting.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    'Certified education counsellors',
                    'Direct university partnerships worldwide',
                    'Free visa consultation included',
                    'Scholarship application support',
                    'Post-arrival assistance abroad',
                  ].map(item => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-gold-400 shrink-0" />
                      <span className="text-blue-100">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold px-7 py-3.5 rounded-full transition-all shadow-lg hover:-translate-y-0.5">
                  Start Your Journey
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: '5000+', l: 'Students Placed' },
                  { v: '98%', l: 'Visa Success' },
                  { v: '15+', l: 'Destinations' },
                  { v: '10+', l: 'Years of Excellence' },
                ].map((s) => (
                  <div key={s.l} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 text-center">
                    <div className="text-4xl font-bold font-display text-gold-400">{s.v}</div>
                    <div className="text-blue-200 text-sm mt-2">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">Ready to Study Abroad?</h2>
            <p className="text-gray-500 text-lg mb-8">Book a free counselling session with our experts today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-md hover:-translate-y-0.5">
                Book Free Session
              </Link>
              <a href="tel:+9771234567890" className="border-2 border-brand-600 text-brand-600 hover:bg-brand-50 font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Call Us Now
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
