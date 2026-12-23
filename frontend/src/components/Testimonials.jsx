import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { placeholderTestimonials } from '../data/siteContent'

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = placeholderTestimonials.length
  const current = placeholderTestimonials[activeIndex]

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#FFF6E9] py-24 text-[#171717] sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#681C2B] uppercase">
            <span className="h-px w-8 bg-[#D9A441]" />
            Customer Reviews
            <span className="h-px w-8 bg-[#D9A441]" />
          </p>
          <h2 className="font-serif text-3xl leading-[1.12] font-semibold sm:text-4xl lg:text-5xl">
            Kind Words From Our <span className="italic font-normal text-[#681C2B]">Guests.</span>
          </h2>
          <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-[#681C2B]/20 bg-[#E9DDCF]/60 px-4 py-1.5 text-xs font-medium text-[#681C2B]">
            Placeholder Review Slot — Replace with verified customer feedback before launch
          </p>
        </div>

        {/* Carousel Card */}
        <div className="relative mt-14 rounded-[2.25rem] border border-[#681C2B]/14 bg-[#FFFFFF] px-6 py-12 shadow-[0_28px_70px_rgba(104,28,43,0.08)] sm:px-14 sm:py-16">
          <Quote
            aria-hidden="true"
            className="mx-auto mb-6 h-10 w-10 text-[#D9A441]/55"
          />

          <div className="min-h-[190px] sm:min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="mb-5 flex items-center justify-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#D9A441] text-[#D9A441]"
                    />
                  ))}
                </div>

                <blockquote className="mx-auto max-w-3xl font-editorial text-2xl leading-relaxed text-[#171717] italic sm:text-3xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8">
                  <p className="font-serif text-lg font-semibold text-[#681C2B]">{current.author}</p>
                  <p className="mt-0.5 text-xs font-medium tracking-[0.18em] text-[#171717]/55 uppercase">
                    {current.role} &middot; {current.platform}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#681C2B]/20 text-[#681C2B] transition-all hover:border-[#681C2B] hover:bg-[#681C2B] hover:text-[#FFF6E9]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {placeholderTestimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review ${idx + 1}`}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-8 bg-[#681C2B]' : 'w-2.5 bg-[#E9DDCF] hover:bg-[#D9A441]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#681C2B]/20 text-[#681C2B] transition-all hover:border-[#681C2B] hover:bg-[#681C2B] hover:text-[#FFF6E9]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
