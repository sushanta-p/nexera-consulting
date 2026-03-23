import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { CheckCircle, Users, Globe, Award } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="hero-gradient text-white py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl font-bold mb-4">About Nexera</h1>
            <p className="text-blue-100 text-lg">Empowering Nepali students to reach global heights since 2014.</p>
          </div>
        </div>

        {/* Mission */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Our Mission</span>
              <h2 className="font-display text-4xl font-bold text-gray-900 mt-2 mb-6">Bridging Nepal to the World's Best Universities</h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Nexera Consulting was founded with a single mission: to make quality international education accessible to every ambitious Nepali student. Over the past decade, we have helped 5000+ students secure admissions to world-class universities.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Our team of certified counsellors, visa specialists, and test-prep coaches works closely with each student to create a personalized roadmap to success.
              </p>
              <ul className="space-y-3">
                {['Certified QEAC and BC counsellors', 'Official partner of 200+ universities', 'Transparent and ethical consulting', 'Student-first approach always'].map(i => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-brand-500 shrink-0" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: 'Students Served', value: '5,000+' },
                { icon: Globe, label: 'Destinations', value: '15+ Countries' },
                { icon: Award, label: 'Success Rate', value: '98% Visa' },
                { icon: CheckCircle, label: 'Experience', value: '10+ Years' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-brand-50 border border-brand-100 rounded-2xl p-6 text-center">
                  <Icon className="w-8 h-8 text-brand-600 mx-auto mb-3" />
                  <div className="font-display text-2xl font-bold text-brand-800">{value}</div>
                  <div className="text-brand-600 text-xs mt-1 font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900">Our Core Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: 'Integrity', desc: 'We provide honest and unbiased advice, always prioritizing your best interests.' },
                { title: 'Excellence', desc: 'We strive for the highest standards in every service we deliver.' },
                { title: 'Empowerment', desc: 'We equip students with knowledge and confidence for global opportunities.' },
              ].map(v => (
                <div key={v.title} className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm">
                  <h3 className="font-display text-2xl font-bold text-brand-700 mb-3">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="py-16 text-center">
          <Link href="/contact" className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-md">
            Start Your Journey
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
