import { motion } from 'framer-motion'
import {
  Award,
  BadgeIndianRupee,
  Flame,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { whyChooseUsItems } from '../data/siteContent'

const iconMap = {
  Flame,
  Sparkles,
  ShieldCheck,
  Award,
  Truck,
  BadgeIndianRupee,
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-[#FFF6E9] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#681C2B] uppercase">
            <span className="h-px w-8 bg-[#D9A441]" />
            Why Choose Us
            <span className="h-px w-8 bg-[#D9A441]" />
          </p>
          <h2 className="font-serif text-3xl leading-[1.12] font-semibold text-[#171717] sm:text-4xl lg:text-5xl">
            Every Detail Designed For <span className="italic font-normal text-[#681C2B]">Pure</span> Taste.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#171717]/72">
            A modern cloud kitchen blends culinary discipline with seamless logistics so every meal
            feels thoughtfully prepared and effortlessly delivered.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsItems.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-[#681C2B]/12 bg-[#FFFFFF] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D9A441]/60 hover:shadow-[0_26px_55px_rgba(104,28,43,0.1)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#681C2B] text-[#EBCA7F] shadow-[0_12px_28px_rgba(104,28,43,0.22)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-serif text-3xl font-light text-[#E9DDCF] transition-colors group-hover:text-[#D9A441]/60">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-xl font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#171717]/70">{item.description}</p>

                <div
                  aria-hidden="true"
                  className="mt-6 h-0.5 w-10 bg-[#D9A441]/55 transition-all duration-500 group-hover:w-24 group-hover:bg-[#681C2B]"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
