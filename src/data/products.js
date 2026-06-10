/**
 * Product catalog — single source of truth for showroom items.
 */

export const products = [
  {
    id: 'aurora-sofa',
    slug: 'aurora-modular-sofa',
    name: 'Aurora Modular Sofa',
    category: 'living',
    shortDescription: 'Sculptural seating with Italian leather and brushed brass accents.',
    description:
      'The Aurora Modular Sofa redefines contemporary comfort with flowing lines and modular flexibility. Upholstered in full-grain Italian leather with hand-finished brass detailing, it anchors any living space with quiet confidence.',
    price: 'From AED 42,000',
    featured: true,
    specs: {
      Material: 'Full-grain Italian leather',
      Dimensions: '320 × 95 × 78 cm',
      Finish: 'Brushed brass, walnut base',
      Origin: 'Milan, Italy',
      LeadTime: '8–12 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80&auto=format&fit=crop',
        alt: 'Aurora modular sofa in luxury living room setting',
      },
      {
        src: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80&auto=format&fit=crop',
        alt: 'Close-up of Aurora sofa leather texture and brass detail',
      },
      {
        src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80&auto=format&fit=crop',
        alt: 'Aurora sofa side profile in minimalist interior',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&auto=format&fit=crop',
      alt: 'Aurora modular sofa thumbnail',
    },
  },
  {
    id: 'obsidian-table',
    slug: 'obsidian-dining-table',
    name: 'Obsidian Dining Table',
    category: 'dining',
    shortDescription: 'Monolithic black marble with gold inlay — a centerpiece of distinction.',
    description:
      'Carved from Nero Marquina marble, the Obsidian Dining Table commands attention with its dramatic veining and precision gold inlay. Seats eight with effortless elegance.',
    price: 'From AED 68,000',
    featured: true,
    specs: {
      Material: 'Nero Marquina marble',
      Dimensions: '280 × 110 × 75 cm',
      Finish: '24k gold inlay, polished surface',
      Origin: 'Carrara, Italy',
      LeadTime: '10–14 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80&auto=format&fit=crop',
        alt: 'Obsidian marble dining table in elegant dining room',
      },
      {
        src: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1200&q=80&auto=format&fit=crop',
        alt: 'Marble dining table detail with designer chairs',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80&auto=format&fit=crop',
      alt: 'Obsidian dining table thumbnail',
    },
  },
  {
    id: 'serene-bed',
    slug: 'serene-platform-bed',
    name: 'Serene Platform Bed',
    category: 'bedroom',
    shortDescription: 'Floating platform design in warm walnut with integrated lighting.',
    description:
      'The Serene Platform Bed creates a sanctuary of calm. Its floating silhouette, integrated ambient lighting, and hand-oiled walnut frame embody understated luxury.',
    price: 'From AED 38,500',
    featured: true,
    specs: {
      Material: 'Solid American walnut',
      Dimensions: '220 × 200 × 95 cm',
      Finish: 'Hand-oiled, integrated LED',
      Origin: 'Copenhagen, Denmark',
      LeadTime: '6–10 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80&auto=format&fit=crop',
        alt: 'Serene platform bed in luxury bedroom',
      },
      {
        src: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80&auto=format&fit=crop',
        alt: 'Bedroom interior with serene ambient lighting',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80&auto=format&fit=crop',
      alt: 'Serene platform bed thumbnail',
    },
  },
  {
    id: 'luminance-pendant',
    slug: 'luminance-pendant-light',
    name: 'Luminance Pendant',
    category: 'lighting',
    shortDescription: 'Hand-blown glass spheres with warm gold suspension cables.',
    description:
      'A constellation of hand-blown glass spheres suspended on braided gold cables. The Luminance Pendant casts a warm, diffused glow that transforms any space.',
    price: 'From AED 18,200',
    featured: false,
    specs: {
      Material: 'Hand-blown Murano glass',
      Dimensions: 'Ø 45 cm × H 120 cm',
      Finish: 'Brushed gold hardware',
      Origin: 'Venice, Italy',
      LeadTime: '4–6 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1200&q=80&auto=format&fit=crop',
        alt: 'Luminance pendant light in modern interior',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&q=80&auto=format&fit=crop',
      alt: 'Luminance pendant thumbnail',
    },
  },
  {
    id: 'terra-lounge',
    slug: 'terra-outdoor-lounge',
    name: 'Terra Outdoor Lounge',
    category: 'outdoor',
    shortDescription: 'Weather-resistant teak with performance linen cushions.',
    description:
      'Designed for Gulf terraces and poolside retreats. Terra combines sustainably sourced teak with UV-resistant performance linen in a resort-worthy silhouette.',
    price: 'From AED 29,800',
    featured: true,
    specs: {
      Material: 'Grade-A teak, performance linen',
      Dimensions: 'Modular — configurable',
      Finish: 'Natural teak oil, UV-treated fabric',
      Origin: 'Bali, Indonesia',
      LeadTime: '6–8 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1200&q=80&auto=format&fit=crop',
        alt: 'Terra outdoor lounge on luxury terrace',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600&q=80&auto=format&fit=crop',
      alt: 'Terra outdoor lounge thumbnail',
    },
  },
  {
    id: 'atlas-console',
    slug: 'atlas-console-table',
    name: 'Atlas Console',
    category: 'decor',
    shortDescription: 'Sculptural console in travertine and brushed steel.',
    description:
      'The Atlas Console pairs raw travertine with precision-engineered steel legs. A gallery-worthy accent piece for entryways and corridors.',
    price: 'From AED 22,400',
    featured: false,
    specs: {
      Material: 'Travertine, brushed steel',
      Dimensions: '180 × 45 × 85 cm',
      Finish: 'Honed travertine, matte steel',
      Origin: 'Lisbon, Portugal',
      LeadTime: '5–7 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80&auto=format&fit=crop',
        alt: 'Atlas console table in luxury entryway',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80&auto=format&fit=crop',
      alt: 'Atlas console thumbnail',
    },
  },
  {
    id: 'velvet-armchair',
    slug: 'velvet-accent-armchair',
    name: 'Velvet Accent Armchair',
    category: 'living',
    shortDescription: 'Deep emerald velvet with sculpted walnut arms.',
    description:
      'A statement armchair upholstered in rich emerald velvet with sculpted walnut arms. Perfect as a standalone accent or paired with the Aurora collection.',
    price: 'From AED 14,600',
    featured: false,
    specs: {
      Material: 'Cotton velvet, solid walnut',
      Dimensions: '85 × 82 × 78 cm',
      Finish: 'Emerald velvet, oiled walnut',
      Origin: 'London, UK',
      LeadTime: '4–6 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80&auto=format&fit=crop',
        alt: 'Velvet accent armchair in designer interior',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80&auto=format&fit=crop',
      alt: 'Velvet accent armchair thumbnail',
    },
  },
  {
    id: 'noir-mirror',
    slug: 'noir-arch-mirror',
    name: 'Noir Arch Mirror',
    category: 'decor',
    shortDescription: 'Floor-standing arch mirror with antiqued bronze frame.',
    description:
      'The Noir Arch Mirror features a dramatic arched silhouette with an antiqued bronze frame. A sculptural element that amplifies light and space.',
    price: 'From AED 9,800',
    featured: false,
    specs: {
      Material: 'Antiqued bronze, premium glass',
      Dimensions: '200 × 90 cm',
      Finish: 'Antiqued bronze patina',
      Origin: 'Paris, France',
      LeadTime: '3–5 weeks',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80&auto=format&fit=crop',
        alt: 'Noir arch mirror in elegant interior',
      },
    ],
    thumbnail: {
      src: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&q=80&auto=format&fit=crop',
      alt: 'Noir arch mirror thumbnail',
    },
  },
]

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(product, limit = 3) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
}

export function getFeaturedProducts(limit = 4) {
  return products.filter((p) => p.featured).slice(0, limit)
}
