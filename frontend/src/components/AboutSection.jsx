import { motion } from 'framer-motion'
import { Award, Sparkles } from 'lucide-react'
import { storyPillars } from '../data/siteContent'

export default function AboutSection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#FFF6E9] py-24 text-[#171717] sm:py-32"
    >
      {/* Subtle decorative warm beige accent panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-[#E9DDCF]/45 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photography Side */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[#681C2B]/15 bg-[#E9DDCF] shadow-[0_32px_70px_rgba(104,28,43,0.14)]">
              <img
                src="/images/about-kitchen.jpg"
                alt="Chef garnishing a freshly prepared dish with saffron strands in the Kesar & Hearth kitchen"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21090F]/65 via-transparent to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between text-[#FFF6E9]">
                <div>
                  <p className="font-serif text-lg font-medium">Artisanal Precision</p>
                  <p className="text-xs tracking-[0.18em] text-[#EBCA7F] uppercase">
                    Every Plate Inspected
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A441]/50 bg-[#21090F]/65 text-[#D9A441] backdrop-blur-md">
                  <Sparkles className="h-5 w-5" />
                </span>
              </div>
            </div>

            {/* Offset heritage note card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="absolute -right-4 -bottom-6 hidden max-w-[230px] rounded-2xl border border-[#D9A441]/35 bg-[#681C2B] p-5 text-[#FFF6E9] shadow-[0_24px_50px_rgba(104,28,43,0.28)] sm:block lg:-right-10"
            >
              <div className="flex items-center gap-2 text-[#EBCA7F]">
                <Award className="h-4 w-4" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                  Our Promise
                </span>
              </div>
              <p className="mt-2 font-editorial text-lg leading-snug italic text-[#FFF6E9]/95">
                &ldquo;Respect the spice, honor the flame, seal every aroma at its peak.&rdquo;
              </p>
            </motion.div>
          </motion.div>

          {/* Brand Story Copy Side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#681C2B] uppercase">
                <span className="h-px w-8 bg-[#D9A441]" />
                Our Story &amp; Philosophy
              </p>

              <h2 className="font-serif text-3xl leading-[1.12] font-semibold text-[#171717] sm:text-4xl lg:text-5xl">
                More Than Just Food,
                <br />
                It&apos;s An <span className="italic font-normal text-[#681C2B]">Experience.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#171717]/75 sm:text-lg">
                Born from a belief that delivery food deserves the same care, patience, and artistry
                as a fine dining room, Kesar &amp; Hearth operates as a focused culinary studio.
                Without the distractions of a crowded floor, every minute goes into hand-roasting
                whole spices, slow-simmering heirloom gravies, and balancing each dish fresh to
                order.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#171717]/75">
                From spotless stainless-steel preparation zones to insulated, tamper-evident
                packaging, our kitchen is built around one standard: the moment you lift the lid
                at home, it should feel unmistakably special.
              </p>
            </motion.div>

            {/* Animated Pillars Grid */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {storyPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-[#681C2B]/12 bg-[#FFFFFF]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A441]/60 hover:shadow-[0_18px_40px_rgba(104,28,43,0.08)]"
                >
                  <p className="font-serif text-3xl font-semibold text-[#681C2B] transition-colors group-hover:text-[#85283A]">
                    {pillar.value}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold tracking-wide text-[#171717]">
                    {pillar.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]/65">{pillar.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
