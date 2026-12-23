import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import MenuSection from './components/MenuSection'
import WhyChooseUs from './components/WhyChooseUs'
import GallerySection from './components/GallerySection'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import LocationSection from './components/LocationSection'
import EnquiryForm from './components/EnquiryForm'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenis.on('scroll', ScrollTrigger.update)

    const tickerFn = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerFn)
      lenis.destroy()
    }
  }, [])

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#FFF6E9] text-[#171717]">
        <Navbar onOrderClick={() => scrollToSection('#menu')} />
        <main>
          <HeroSection
            onExploreMenu={() => scrollToSection('#menu')}
            onOrderClick={() => scrollToSection('#menu')}
          />
          <AboutSection />
          <MenuSection />
          <WhyChooseUs />
          <GallerySection />
          <HowItWorks />
          <Testimonials />
          <LocationSection />
          <EnquiryForm />
          <CTASection
            onOrderClick={() => scrollToSection('#menu')}
            onContactClick={() => scrollToSection('#enquiry')}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
