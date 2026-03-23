'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Globe, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <span className={`text-2xl font-bold font-display transition-colors ${scrolled ? 'text-brand-700' : 'text-white'}`}>
            Nexera
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-medium text-sm transition-colors hover:text-brand-400 ${scrolled ? 'text-gray-700' : 'text-white/90'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+9771234567890" className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${scrolled ? 'text-gray-600' : 'text-white/80'}`}>
            <Phone className="w-4 h-4" />
            <span>+977 1 5970315</span>
          </a>
          <Link
            href="/contact"
            className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-brand-500/30"
          >
            Free Counselling
          </Link>
        </div>

        {/* Mobile menu btn */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-xl px-4 py-4 space-y-2">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-4 text-gray-700 font-medium rounded-lg hover:bg-brand-50 hover:text-brand-600 transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block mt-2 text-center bg-brand-600 text-white font-semibold py-3 rounded-xl"
          >
            Free Counselling
          </Link>
        </div>
      )}
    </header>
  )
}
