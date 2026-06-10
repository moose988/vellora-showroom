# VELLORA — Premium Showroom Website

A luxury showroom website built with React, Vite, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── data/           # Centralized content & images (edit here)
│   ├── showroomData.js   # Brand, contact, hero images
│   ├── products.js       # Product catalog
│   ├── collections.js    # Collection categories
│   ├── gallery.js        # Gallery images
│   ├── services.js       # Services
│   ├── testimonials.js   # Client testimonials
│   └── adminSchema.js    # Future admin dashboard schema
├── components/
│   ├── layout/     # Header, Footer, Layout
│   ├── ui/         # Buttons, Cards, Lightbox
│   ├── animations/ # Scroll reveals, parallax, text animations
│   └── home/       # Homepage sections
├── pages/          # Route pages
└── styles/         # Global CSS & design tokens
```

## Customization

### Images
Replace all image URLs in `src/data/` files. Every component reads from these centralized data files.

### Brand & Contact
Edit `src/data/showroomData.js` for brand name, contact info, WhatsApp link, and social media.

### Products
Add or edit items in `src/data/products.js`.

### Colors & Typography
Design tokens are in `src/styles/variables.css`.

## Pages

- **Home** — Hero, collections, products, gallery preview, process, testimonials
- **About** — Brand story and values
- **Showroom** — Filterable product catalog with search
- **Product Detail** — Gallery, specs, inquiry buttons
- **Gallery** — Masonry grid with lightbox
- **Services** — Service offerings
- **Contact** — Form, map, business hours

## Future Admin

See `src/data/adminSchema.js` for the planned admin dashboard entity structure.
