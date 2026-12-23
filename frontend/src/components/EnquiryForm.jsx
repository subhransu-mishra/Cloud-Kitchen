import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { brandConfig } from '../data/brandConfig'

const enquiryTypes = [
  'General Enquiry',
  'Bulk Orders',
  'Catering',
  'Business Collaboration',
  'Other',
]

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  enquiryType: 'General Enquiry',
  message: '',
}

export default function EnquiryForm() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    const cleanPhone = formData.phone.replace(/[^\d+]/g, '')
    if (!cleanPhone || cleanPhone.length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (status.state !== 'idle') {
      setStatus({ state: 'idle', text: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({ state: 'error', text: 'Please review the highlighted fields below.' })
      return
    }

    setStatus({ state: 'loading', text: '' })

    try {
      if (brandConfig.ordering.enquiryEndpoint) {
        const res = await fetch(brandConfig.ordering.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        // Ready for Node/Express/MongoDB integration: simulated graceful delay
        await new Promise((resolve) => setTimeout(resolve, 850))
      }

      setStatus({
        state: 'success',
        text: brandConfig.ordering.enquiryEndpoint
          ? 'Thank you! Your enquiry has been received. Our team will respond shortly.'
          : 'Enquiry validated successfully (demo mode). Connect your Node/Express/MongoDB endpoint in brandConfig.js to persist submissions.',
      })
      setFormData(initialForm)
      setErrors({})
    } catch {
      setStatus({
        state: 'error',
        text: 'We could not send your enquiry right now. Please try again or reach us via WhatsApp.',
      })
    }
  }

  const inputBase =
    'w-full rounded-xl border bg-[#FFF6E9]/55 px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/40 transition-all duration-200 focus:border-[#681C2B] focus:bg-[#FFFFFF] focus:outline-none focus:ring-3 focus:ring-[#D9A441]/25'

  return (
    <section id="enquiry" className="relative bg-[#E9DDCF]/40 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="overflow-hidden rounded-[2.25rem] border border-[#681C2B]/14 bg-[#FFFFFF] p-7 shadow-[0_30px_70px_rgba(104,28,43,0.09)] sm:p-12"
        >
          <div className="text-center">
            <p className="mb-3 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#681C2B] uppercase">
              <span className="h-px w-8 bg-[#D9A441]" />
              Enquiry Desk
              <span className="h-px w-8 bg-[#D9A441]" />
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171717] sm:text-4xl">
              Planning A Feast Or <span className="italic font-normal text-[#681C2B]">Collaboration?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#171717]/70 sm:text-base">
              Share your event details, bulk order requirements, or general questions — we will get
              back to you promptly.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#681C2B] uppercase">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`${inputBase} ${errors.fullName ? 'border-red-600' : 'border-[#681C2B]/18'}`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#681C2B] uppercase">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  className={`${inputBase} ${errors.phone ? 'border-red-600' : 'border-[#681C2B]/18'}`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#681C2B] uppercase">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`${inputBase} ${errors.email ? 'border-red-600' : 'border-[#681C2B]/18'}`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="enquiryType" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#681C2B] uppercase">
                  Enquiry Type
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  className={`${inputBase} border-[#681C2B]/18`}
                >
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#681C2B] uppercase">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your order, preferred date, guest count, or enquiry..."
                aria-invalid={Boolean(errors.message)}
                className={`${inputBase} resize-none ${errors.message ? 'border-red-600' : 'border-[#681C2B]/18'}`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
              )}
            </div>

            {/* Status Banners */}
            {status.state === 'success' && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-700/25 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{status.text}</span>
              </div>
            )}

            {status.state === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-700/25 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                <span>{status.text}</span>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#681C2B] px-9 py-3.5 text-sm font-semibold text-[#FFF6E9] shadow-[0_14px_32px_rgba(104,28,43,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#48101C] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status.state === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Enquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
