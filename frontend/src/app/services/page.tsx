import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ServicesSection from '@/components/sections/ServicesSection'
import Link from 'next/link'

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="hero-gradient text-white py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-blue-100 text-lg">Comprehensive support for every stage of your study abroad journey.</p>
          </div>
        </div>
        <ServicesSection />
        <div className="py-16 bg-gray-50 text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-gray-500 mb-8">Book a free counselling session with our experts.</p>
          <Link href="/contact" className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-md">
            Book Free Session
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
