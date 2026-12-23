/**
 * Centralized brand configuration.
 * Replace placeholder values below with verified business details before production launch.
 */
export const brandConfig = {
  name: 'Kesar & Hearth',
  monogram: 'KH',
  tagline: 'Freshly Prepared. Delivered With Care.',
  shortDescription:
    'A culinary cloud kitchen dedicated to slow-cooked heritage recipes, seasonal ingredients, and elevated dining delivered straight to your doorstep.',
  isPlaceholderNotice: true,

  contact: {
    phoneDisplay: '+91 XXXXX XXXXX (Placeholder)',
    phoneHref: null, // Set to e.g. "tel:+919876543210" once verified
    whatsappNumber: '', // Set digits only with country code e.g. "919876543210"
    email: 'hello@kesarandhearth.example',
    addressLine1: '[Kitchen Unit / Street Address Placeholder]',
    addressLine2: '[Neighbourhood, City, State — PIN Code]',
    hours: 'Daily · [Opening Hours Placeholder, e.g. 12:00 PM – 11:30 PM]',
  },

  map: {
    // Update embedUrl & directionsUrl with your verified Google Maps coordinates
    embedUrl:
      'https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://maps.google.com/?q=India',
    label: 'Placeholder Map — Update with verified kitchen location',
  },

  ordering: {
    // Replace with your live direct-ordering or partner platform URL
    orderUrl: '#menu',
    enquiryEndpoint: '', // Optional: set POST endpoint e.g. "/api/enquiries" for Node/Express/MongoDB backend
  },

  socials: [
    { id: 'instagram', label: 'Instagram', href: '#contact', placeholder: true },
    { id: 'facebook', label: 'Facebook', href: '#contact', placeholder: true },
    { id: 'youtube', label: 'YouTube', href: '#contact', placeholder: true },
  ],

  legal: {
    copyrightHolder: 'Kesar & Hearth',
    privacyNote: 'Privacy Policy — Configure link or modal content before launch.',
    termsNote: 'Terms & Conditions — Configure link or modal content before launch.',
  },
}

export function buildWhatsAppUrl(customMessage) {
  const defaultMsg =
    customMessage ||
    `Hello ${brandConfig.name}, I would like to place an order or enquire about your menu.`
  const encoded = encodeURIComponent(defaultMsg)
  if (brandConfig.contact.whatsappNumber) {
    return `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encoded}`
  }
  return `https://wa.me/?text=${encoded}`
}
