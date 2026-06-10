/**
 * Central brand, contact, and site-wide image configuration.
 * Replace URLs here to update images across the entire website.
 */

export const brand = {
  name: 'VELLORA',
  tagline: 'Curated Luxury Showroom',
  statement:
    'Experience a curated showroom built around detail, quality, and refined presentation.',
  description:
    'Designed for clients who expect a higher standard. Explore selected pieces, premium finishes, and tailored solutions for every space.',
  founded: '2018',
  location: 'Dubai Design District, UAE',
}

export const contact = {
  phone: '+971 4 123 4567',
  phoneLink: 'tel:+97141234567',
  whatsapp: '+971501234567',
  whatsappLink: 'https://wa.me/971501234567',
  email: 'inquiries@vellora.ae',
  emailLink: 'mailto:inquiries@vellora.ae',
  address: 'Building 7, Dubai Design District, Dubai, UAE',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178509744!2d55.2744!3d25.1972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDExJzUwLjAiTiA1NcKwMTYnMjcuOCJF!5e0!3m2!1sen!2sae!4v1700000000000',
  hours: [
    { day: 'Monday – Friday', time: '10:00 AM – 8:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
    { day: 'Sunday', time: 'By Appointment' },
  ],
  socials: [
    { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'Pinterest', url: 'https://pinterest.com', icon: 'pinterest' },
  ],
}

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Showroom', path: '/showroom' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
]

export const images = {
  hero: {
    src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80&auto=format&fit=crop',
    alt: 'Luxury modern showroom interior with curated furniture and ambient lighting',
  },
  heroVideo: {
    src: '/hero-video.mp4',
    startTime: 17,
  },
  about: {
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80&auto=format&fit=crop',
    alt: 'Elegant showroom space with premium interior design',
  },
  experience: {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80&auto=format&fit=crop',
    alt: 'Immersive luxury living space with refined finishes',
  },
  experienceSecondary: {
    src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80&auto=format&fit=crop',
    alt: 'Detail shot of premium materials and textures',
  },
  cta: {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop',
    alt: 'Architectural luxury residence exterior at dusk',
  },
  parallax: {
    src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80&auto=format&fit=crop',
    alt: 'Spacious contemporary interior with floor-to-ceiling windows',
  },
}

export const processSteps = [
  {
    step: '01',
    title: 'Visit',
    description: 'Tour our showroom and experience each collection in person.',
  },
  {
    step: '02',
    title: 'Choose',
    description: 'Select pieces that align with your vision and lifestyle.',
  },
  {
    step: '03',
    title: 'Customize',
    description: 'Refine finishes, dimensions, and details to your preference.',
  },
  {
    step: '04',
    title: 'Confirm',
    description: 'Finalize your selection with dedicated concierge support.',
  },
]

export const whyChooseUs = [
  {
    icon: 'diamond',
    title: 'Curated Selection',
    description: 'Every piece is hand-selected for quality, design integrity, and lasting value.',
  },
  {
    icon: 'shield',
    title: 'Authentic Quality',
    description: 'Premium materials and verified craftsmanship you can trust.',
  },
  {
    icon: 'sparkle',
    title: 'Bespoke Service',
    description: 'Personalized guidance from consultation through delivery.',
  },
  {
    icon: 'globe',
    title: 'Global Standards',
    description: 'International design sensibility with Gulf-region expertise.',
  },
]
