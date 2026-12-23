import { motion } from 'framer-motion'
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { brandConfig, buildWhatsAppUrl } from '../data/brandConfig'

export default function LocationSection() {
  const { contact, map, socials } = brandConfig
  const whatsappUrl = buildWhatsAppUrl()

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#21090F] py-24 text-[#FFF6E9] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#D9A441] uppercase">
              <span className="h-px w-8 bg-[#D9A441]" />
              Location &amp; Contact
            </p>
            <h2 className="font-serif text-3xl leading-[1.12] font-semibold sm:text-4xl lg:text-5xl">
              Freshly Dispatched From Our <span className="italic font-normal text-[#EBCA7F]">Kitchen.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FFF6E9]/72 sm:text-base">
              Reach out for direct orders, bespoke event menus, bulk family feasts, or business
              collaborations. Update all placeholder contact details in{' '}
              <code className="rounded bg-[#FFF6E9]/10 px-1.5 py-0.5 text-[#EBCA7F]">
                brandConfig.js
              </code>
              .
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9A441]/30 bg-[#681C2B]/65 text-[#EBCA7F]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D9A441] uppercase">
                    Cloud Kitchen Address
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF6E9]/90">{contact.addressLine1}</p>
                  <p className="text-sm text-[#FFF6E9]/70">{contact.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9A441]/30 bg-[#681C2B]/65 text-[#EBCA7F]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D9A441] uppercase">
                    Phone
                  </h3>
                  {contact.phoneHref ? (
                    <a
                      href={contact.phoneHref}
                      className="mt-1 inline-block text-sm text-[#FFF6E9]/90 transition-colors hover:text-[#D9A441]"
                    >
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-[#FFF6E9]/82">{contact.phoneDisplay}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9A441]/30 bg-[#681C2B]/65 text-[#EBCA7F]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D9A441] uppercase">
                    Email
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 inline-block text-sm text-[#FFF6E9]/90 transition-colors hover:text-[#D9A441]"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9A441]/30 bg-[#681C2B]/65 text-[#EBCA7F]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D9A441] uppercase">
                    Operating Hours
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF6E9]/85">{contact.hours}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3 text-sm font-semibold text-[#171717] transition-all hover:bg-[#EBCA7F]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF6E9]/25 bg-[#FFF6E9]/6 px-6 py-3 text-sm font-medium text-[#FFF6E9] transition-all hover:border-[#D9A441] hover:text-[#EBCA7F]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#FFF6E9]/12 pt-6">
              <span className="text-xs tracking-[0.2em] text-[#FFF6E9]/50 uppercase">Follow</span>
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  className="text-sm font-medium text-[#FFF6E9]/78 underline-offset-4 transition-colors hover:text-[#D9A441] hover:underline"
                >
                  {social.label}
                  {social.placeholder ? ' *' : ''}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Responsive Embedded Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[#D9A441]/30 bg-[#17060A] p-2 shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.5rem]">
                <iframe
                  title="Cloud kitchen location map placeholder"
                  src={map.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[28%] contrast-[1.05]"
                />
                <div className="glass-dark absolute top-4 left-4 right-4 rounded-xl px-4 py-2.5 text-xs text-[#FFF6E9]/90 sm:right-auto">
                  {map.label}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
