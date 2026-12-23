import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { brandConfig } from '../data/brandConfig'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onOrderClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -48% 0px' }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    setActiveHref(href)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#D9A441]/20 bg-[#21090F]/92 py-3 shadow-[0_12px_40px_rgba(23,10,13,0.28)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#17060A]/75 via-[#17060A]/30 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9A441]/60 bg-[#681C2B]/80 font-serif text-sm font-semibold tracking-wider text-[#FFF6E9] shadow-[0_0_24px_rgba(217,164,65,0.2)] transition-transform duration-300 group-hover:scale-105">
            {brandConfig.monogram}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-wide text-[#FFF6E9] sm:text-xl">
              {brandConfig.name}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.26em] text-[#D9A441] uppercase">
              Cloud Kitchen
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              data-active={activeHref === link.href}
              className="nav-underline text-sm font-medium tracking-wide text-[#FFF6E9]/88 transition-colors duration-200 hover:text-[#FFF6E9]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOrderClick}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-[#D9A441] px-5 py-2.5 text-sm font-semibold text-[#171717] shadow-[0_10px_30px_rgba(217,164,65,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EBCA7F] sm:inline-flex"
          >
            <span>Order Now</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFF6E9]/25 bg-[#21090F]/50 text-[#FFF6E9] transition-colors hover:border-[#D9A441] hover:text-[#D9A441] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D9A441]/20 bg-[#21090F]/98 backdrop-blur-2xl lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className={`flex items-center justify-between border-b border-[#FFF6E9]/10 py-3.5 text-base font-medium transition-colors ${
                    activeHref === link.href ? 'text-[#D9A441]' : 'text-[#FFF6E9]/90 hover:text-[#D9A441]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOrderClick()
                }}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#EBCA7F]"
              >
                <span>Order Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
