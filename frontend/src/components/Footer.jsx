import { brandConfig } from '../data/brandConfig'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Signature Menu', href: '#menu' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-[#D9A441]/20 bg-[#140508] text-[#FFF6E9]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A441]/60 bg-[#681C2B] font-serif text-sm font-semibold text-[#FFF6E9]">
                {brandConfig.monogram}
              </span>
              <div>
                <p className="font-serif text-xl font-semibold tracking-wide text-[#FFF6E9]">
                  {brandConfig.name}
                </p>
                <p className="text-[10px] tracking-[0.26em] text-[#D9A441] uppercase">
                  {brandConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FFF6E9]/68">
              {brandConfig.shortDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FFF6E9]/75">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#EBCA7F]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
              Kitchen Desk
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FFF6E9]/75">
              <li>{brandConfig.contact.addressLine1}</li>
              <li>{brandConfig.contact.addressLine2}</li>
              <li>{brandConfig.contact.phoneDisplay}</li>
              <li>
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="transition-colors hover:text-[#EBCA7F]"
                >
                  {brandConfig.contact.email}
                </a>
              </li>
              <li className="text-xs text-[#FFF6E9]/55">{brandConfig.contact.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FFF6E9]/10 pt-8 text-xs text-[#FFF6E9]/52 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {brandConfig.legal.copyrightHolder}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span title={brandConfig.legal.privacyNote}>Privacy Policy</span>
            <span title={brandConfig.legal.termsNote}>Terms &amp; Conditions</span>
            <span className="text-[#D9A441]/80">Placeholder data active</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
