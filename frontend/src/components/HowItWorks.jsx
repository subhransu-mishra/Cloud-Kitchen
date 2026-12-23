import { motion } from 'framer-motion'
import { BookOpen, ShoppingBag, UtensilsCrossed } from 'lucide-react'
import { howItWorksSteps } from '../data/siteContent'

const stepIconMap = {
  BookOpen,
  ShoppingBag,
  UtensilsCrossed,
}

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#171717] py-24 text-[#FFF6E9] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#D9A441] uppercase">
            <span className="h-px w-8 bg-[#D9A441]" />
            How It Works
            <span className="h-px w-8 bg-[#D9A441]" />
          </p>
          <h2 className="font-serif text-3xl leading-[1.12] font-semibold sm:text-4xl lg:text-5xl">
            From Our Hearth To Your <span className="italic font-normal text-[#EBCA7F]">Table.</span>
          </h2>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {/* Connecting gold line on desktop */}
          <div
            aria-hidden="true"
            className="gold-hairline pointer-events-none absolute top-11 left-[16%] right-[16%] hidden h-px md:block"
          />

          {howItWorksSteps.map((step, idx) => {
            const Icon = stepIconMap[step.icon] || BookOpen
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative flex h-22 w-22 items-center justify-center rounded-full border border-[#D9A441]/50 bg-[#250A11] text-[#EBCA7F] shadow-[0_0_40px_rgba(217,164,65,0.16)] transition-transform duration-500 hover:scale-105">
                  <Icon className="h-8 w-8" />
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#D9A441] text-xs font-bold text-[#171717]">
                    {step.step}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-2xl font-medium text-[#FFF6E9]">{step.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#FFF6E9]/68">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
