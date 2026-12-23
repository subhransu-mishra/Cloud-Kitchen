import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'

export default function CTASection({ onOrderClick, onContactClick }) {
  return (
    <section className="relative overflow-hidden bg-[#19060B] py-28 text-[#FFF6E9] sm:py-36">
      {/* Background Cinematic Feast Photography */}
      <img
        src="/images/cta-feast.jpg"
        alt="Candlelit feast spread from Kesar & Hearth"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(23,6,10,0.92)_0%,rgba(54,13,22,0.78)_52%,rgba(23,6,10,0.68)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.28em] text-[#EBCA7F] uppercase">
            <span className="h-px w-8 bg-[#D9A441]" />
            Elevate Tonight&apos;s Table
            <span className="h-px w-8 bg-[#D9A441]" />
          </p>

          <h2 className="font-serif text-4xl leading-[1.08] font-semibold text-[#FFF6E9] sm:text-5xl lg:text-6xl">
            Good Food Is Just{' '}
            <span className="italic font-normal text-[#D9A441]">One Click</span> Away.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#FFF6E9]/82 sm:text-lg">
            Whether it&apos;s a quiet evening craving or a celebratory spread for everyone you love,
            our kitchen is warming up something memorable.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOrderClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#D9A441] px-8 py-4 text-sm font-semibold text-[#171717] shadow-[0_18px_42px_rgba(217,164,65,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EBCA7F]"
            >
              <span>Order Now</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#FFF6E9]/40 bg-[#FFF6E9]/10 px-8 py-4 text-sm font-medium text-[#FFF6E9] backdrop-blur-md transition-all duration-300 hover:border-[#D9A441] hover:bg-[#FFF6E9]/16"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Us</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
