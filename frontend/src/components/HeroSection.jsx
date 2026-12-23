import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Flame, Sparkles, Star } from 'lucide-react'
import SpiceSceneCanvas from './SpiceSceneCanvas'
import { brandConfig } from '../data/brandConfig'

export default function HeroSection({ onExploreMenu, onOrderClick }) {
  const sectionRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 })

  const plateRotateY = useTransform(smoothX, [-1, 1], [-10, 10])
  const plateRotateX = useTransform(smoothY, [-1, 1], [8, -8])
  const plateTranslateX = useTransform(smoothX, [-1, 1], [-14, 14])
  const plateTranslateY = useTransform(smoothY, [-1, 1], [-10, 10])

  const badge1X = useTransform(smoothX, [-1, 1], [18, -18])
  const badge1Y = useTransform(smoothY, [-1, 1], [14, -14])
  const badge2X = useTransform(smoothX, [-1, 1], [-22, 22])
  const badge2Y = useTransform(smoothY, [-1, 1], [-12, 12])

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-grain relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(circle_at_74%_44%,#681C2B_0%,#3C0F19_42%,#1C070C_100%)] pt-28 pb-20 text-[#FFF6E9]"
    >
      {/* Subtle atmospheric glow orbs */}
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-[#D9A441]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-[#85283A]/35 blur-[130px]"
      />

      {/* Interactive Three.js Ambient 3D Scene */}
      <SpiceSceneCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D9A441]/40 bg-[#FFF6E9]/8 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D9A441]" />
            <span className="text-xs font-medium tracking-[0.22em] text-[#FFF6E9]/92 uppercase">
              {brandConfig.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-[#FFF6E9] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Crafted With <span className="italic font-normal text-[#EBCA7F]">Passion.</span>
            <br />
            Served With <span className="text-[#D9A441]">Love.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#FFF6E9]/78 sm:text-lg"
          >
            {brandConfig.shortDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onOrderClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-semibold text-[#171717] shadow-[0_14px_38px_rgba(217,164,65,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EBCA7F]"
            >
              <span>Order Now</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreMenu}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#FFF6E9]/35 bg-[#FFF6E9]/6 px-7 py-3.5 text-sm font-medium text-[#FFF6E9] backdrop-blur-md transition-all duration-300 hover:border-[#D9A441] hover:bg-[#FFF6E9]/12"
            >
              <span>Explore Our Menu</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </motion.div>

          {/* Editorial Micro Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#FFF6E9]/15 pt-7"
          >
            <div>
              <p className="font-serif text-2xl font-semibold text-[#EBCA7F]">Small-Batch</p>
              <p className="text-xs tracking-[0.16em] text-[#FFF6E9]/65 uppercase">
                Freshly Cooked Daily
              </p>
            </div>
            <div className="hidden h-8 w-px bg-[#FFF6E9]/15 sm:block" />
            <div>
              <p className="font-serif text-2xl font-semibold text-[#EBCA7F]">Sealed Hot</p>
              <p className="text-xs tracking-[0.16em] text-[#FFF6E9]/65 uppercase">
                Insulated Packaging
              </p>
            </div>
            <div className="hidden h-8 w-px bg-[#FFF6E9]/15 sm:block" />
            <div>
              <p className="font-serif text-2xl font-semibold text-[#EBCA7F]">Pure Craft</p>
              <p className="text-xs tracking-[0.16em] text-[#FFF6E9]/65 uppercase">
                Zero Shortcuts
              </p>
            </div>
          </motion.div>
        </div>

        {/* Interactive 3D Floating Hero Plate */}
        <div className="perspective-card relative flex items-center justify-center lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{
              rotateY: plateRotateY,
              rotateX: plateRotateX,
              x: plateTranslateX,
              y: plateTranslateY,
            }}
            className="preserve-3d relative w-full max-w-[490px]"
          >
            {/* Outer delicate gold ring frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full border border-[#D9A441]/30 sm:-inset-6"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-9 rounded-full border border-dashed border-[#FFF6E9]/12"
            />

            {/* Hero Dish Image */}
            <div className="animate-slow-float relative aspect-square overflow-hidden rounded-full border border-[#D9A441]/40 bg-[#1D080D] p-2 shadow-[0_38px_90px_rgba(0,0,0,0.62)]">
              <img
                src="/images/hero-plate.jpg"
                alt="Signature artisanal saffron butter masala dish crafted by Kesar & Hearth"
                className="h-full w-full rounded-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              {/* Subtle vignette sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#FFF6E9]/15"
              />
            </div>

            {/* Floating Glass Card Top-Left */}
            <motion.div
              style={{ x: badge1X, y: badge1Y }}
              className="glass-dark absolute -left-2 top-8 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl sm:-left-8"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9A441]/20 text-[#D9A441]">
                <Flame className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-[#FFF6E9]">Cooked to Order</p>
                <p className="text-[11px] text-[#FFF6E9]/65">Heirloom spices</p>
              </div>
            </motion.div>

            {/* Floating Glass Card Bottom-Right */}
            <motion.div
              style={{ x: badge2X, y: badge2Y }}
              className="glass-dark absolute -right-2 bottom-8 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl sm:-right-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#681C2B] text-[#EBCA7F]">
                <Star className="h-4 w-4 fill-[#D9A441] text-[#D9A441]" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-[#FFF6E9]">Chef&apos;s Signature</p>
                <p className="text-[11px] text-[#FFF6E9]/65">Saffron &amp; char</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#story"
        aria-label="Scroll to Our Story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#FFF6E9]/60 transition-colors hover:text-[#D9A441] md:flex"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-[#D9A441] to-transparent" />
      </motion.a>
    </section>
  )
}
