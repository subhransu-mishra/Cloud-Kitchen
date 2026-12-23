import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Flame, Sparkles } from 'lucide-react'
import { menuCategories, menuItems } from '../data/menuData'
import { buildWhatsAppUrl } from '../data/brandConfig'

function DietaryIndicator({ dietary }) {
  const isVeg = dietary === 'veg'
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian dish' : 'Non-Vegetarian dish'}
      className={`inline-flex h-5 w-5 items-center justify-center rounded-[5px] border bg-[#FFF6E9]/95 shadow-sm ${
        isVeg ? 'border-emerald-700' : 'border-[#8B1E2D]'
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${isVeg ? 'bg-emerald-700' : 'bg-[#8B1E2D]'}`}
      />
    </span>
  )
}

function MenuCard({ item, index }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 7,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  const orderHref = buildWhatsAppUrl(
    `Hello! I would like to order "${item.name}". Please share availability and current pricing.`
  )

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.22s ease-out',
      }}
      className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#FFF6E9]/14 bg-[#2A0B12]/70 shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-colors duration-300 hover:border-[#D9A441]/55"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#19060B]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19060B]/75 via-transparent to-[#19060B]/20"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
          <DietaryIndicator dietary={item.dietary} />
          {item.badges.slice(0, 1).map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1 rounded-full border border-[#D9A441]/55 bg-[#21090F]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#EBCA7F] backdrop-blur-md"
            >
              <Sparkles className="h-3 w-3" />
              {badge}
            </span>
          ))}
        </div>

        {/* Bottom Subtle Note */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-[#FFF6E9]/88">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Flame className="h-3.5 w-3.5 text-[#D9A441]" />
            {item.prepNote}
          </span>
          <span className="rounded-full bg-[#FFF6E9]/14 px-2.5 py-0.5 text-[10px] tracking-wider uppercase backdrop-blur-sm">
            {item.spiceLevel}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-semibold leading-snug text-[#FFF6E9] transition-colors group-hover:text-[#EBCA7F]">
            {item.name}
          </h3>
          <div className="shrink-0 text-right">
            <p className="font-serif text-xl font-semibold text-[#D9A441]">{item.priceLabel}</p>
            <p className="text-[10px] tracking-wide text-[#FFF6E9]/50 uppercase">
              {item.priceNote}
            </p>
          </div>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#FFF6E9]/72">{item.description}</p>

        <div className="mt-6 flex items-center justify-between border-t border-[#FFF6E9]/12 pt-4">
          <span className="text-xs font-medium tracking-[0.14em] text-[#FFF6E9]/55 uppercase">
            {item.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
          </span>
          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A441] px-4 py-2 text-xs font-semibold text-[#171717] transition-all duration-300 hover:bg-[#EBCA7F]"
          >
            <span>Order Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.categories.includes(activeCategory))

  return (
    <section
      id="menu"
      className="bg-grain relative overflow-hidden bg-[linear-gradient(180deg,#21090F_0%,#390E18_52%,#21090F_100%)] py-24 text-[#FFF6E9] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#D9A441]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#D9A441] uppercase">
              <span className="h-px w-8 bg-[#D9A441]" />
              Signature Menu
            </p>
            <h2 className="font-serif text-3xl leading-[1.1] font-semibold text-[#FFF6E9] sm:text-4xl lg:text-5xl">
              Dishes Crafted To <span className="italic font-normal text-[#EBCA7F]">Linger.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FFF6E9]/72 sm:text-base">
              Explore our curated favourites across heirloom biryanis, velvety slow-simmered
              gravies, ember-grilled starters, and saffron desserts.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter menu categories"
            className="flex flex-wrap items-center gap-2 rounded-full border border-[#FFF6E9]/14 bg-[#1A060B]/60 p-1.5 backdrop-blur-md"
          >
            {menuCategories.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 sm:text-sm ${
                    isActive ? 'text-[#171717]' : 'text-[#FFF6E9]/78 hover:text-[#FFF6E9]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#D9A441]"
                    />
                  )}
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <MenuCard key={item.id} item={item} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Honest placeholder pricing note */}
        <p className="mt-10 text-center text-xs tracking-wide text-[#FFF6E9]/50">
          Prices shown as editable INR placeholders — update{' '}
          <code className="rounded bg-[#FFF6E9]/10 px-1.5 py-0.5 text-[#EBCA7F]">
            src/data/menuData.js
          </code>{' '}
          with your verified menu prices before publishing.
        </p>
      </div>
    </section>
  )
}
