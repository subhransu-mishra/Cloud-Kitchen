import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand, X } from 'lucide-react'
import { galleryItems } from '../data/siteContent'

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null)

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#E9DDCF]/45 py-24 text-[#171717] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#681C2B] uppercase">
              <span className="h-px w-8 bg-[#D9A441]" />
              Our Food Experience
            </p>
            <h2 className="font-serif text-3xl leading-[1.12] font-semibold text-[#171717] sm:text-4xl lg:text-5xl">
              Crafted For The <span className="italic font-normal text-[#681C2B]">Senses.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#171717]/70 sm:text-base">
            From simmering earthenware pots to bespoke burgundy-and-gold packaging, take a closer
            look inside our culinary gallery. Click any photo to inspect.
          </p>
        </div>

        {/* Asymmetric Bento / Masonry Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:auto-rows-[230px] md:grid-cols-3">
          {galleryItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className={`group relative cursor-pointer overflow-hidden rounded-[1.75rem] border border-[#681C2B]/12 bg-[#21090F] text-left shadow-[0_18px_45px_rgba(23,23,23,0.1)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] ${item.layout}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full min-h-[240px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#21090F]/85 via-[#21090F]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />

              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF6E9]/25 bg-[#21090F]/55 text-[#FFF6E9] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>

              <div className="absolute inset-x-5 bottom-5">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#EBCA7F] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#FFF6E9]">{item.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#140508]/90 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#D9A441]/30 bg-[#21090F] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFF6E9]/25 bg-[#21090F]/80 text-[#FFF6E9] transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[70vh] w-full object-cover"
              />
              <div className="flex flex-col gap-1 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                    {selectedItem.category}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FFF6E9]">
                    {selectedItem.title}
                  </h3>
                </div>
                <p className="max-w-md text-sm text-[#FFF6E9]/72">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
