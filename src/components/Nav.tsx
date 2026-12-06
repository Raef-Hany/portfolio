import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { profile } from '@content/profile'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu on Escape (returning focus to the toggle) and when the layout becomes desktop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = () => mq.matches && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''))
    const observers: IntersectionObserver[] = []

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-40% 0px -55% 0px' },
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled ? 'liquid-glass' : '',
      )}
    >
      <div className="relative z-10 flex items-center justify-between px-6 md:px-8 py-5 max-w-7xl mx-auto">
        {/* Logo */}
        <a
          href="#home"
          className="text-2xl md:text-3xl tracking-tight text-foreground shrink-0"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Raef<sup className="text-xs align-super">®</sup>
        </a>

        {/* Desktop links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href.replace('#', '') ? 'location' : undefined}
              className={cn(
                'text-sm transition-colors duration-200',
                activeSection === link.href.replace('#', '')
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={profile.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-transform duration-200 shrink-0"
        >
          Resume<span className="sr-only"> (opens in new tab)</span>
        </a>

        {/* Mobile hamburger */}
        <button
          ref={toggleRef}
          className="md:hidden text-foreground p-1"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="md:hidden liquid-glass px-6 py-6 flex flex-col gap-5 border-t border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground text-center mt-2"
            onClick={() => setMobileOpen(false)}
          >
            Resume<span className="sr-only"> (opens in new tab)</span>
          </a>
        </nav>
      )}
    </header>
  )
}
