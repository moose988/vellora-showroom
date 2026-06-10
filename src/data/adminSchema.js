/**
 * Admin-ready data schema for future dashboard integration.
 * Connect this structure to a CMS, database, or admin panel later.
 */

export const adminSchema = {
  entities: {
    products: {
      source: 'src/data/products.js',
      fields: ['id', 'slug', 'name', 'category', 'shortDescription', 'description', 'price', 'featured', 'specs', 'images', 'thumbnail'],
      crud: true,
    },
    collections: {
      source: 'src/data/collections.js',
      fields: ['id', 'name', 'slug', 'description', 'image', 'count'],
      crud: true,
    },
    gallery: {
      source: 'src/data/gallery.js',
      fields: ['id', 'src', 'alt', 'category', 'aspect'],
      crud: true,
    },
    services: {
      source: 'src/data/services.js',
      fields: ['id', 'title', 'description', 'image', 'features'],
      crud: true,
    },
    testimonials: {
      source: 'src/data/testimonials.js',
      fields: ['id', 'quote', 'author', 'role', 'rating'],
      crud: true,
    },
    siteSettings: {
      source: 'src/data/showroomData.js',
      fields: ['brand', 'contact', 'images', 'navigation'],
      crud: false,
    },
    inquiries: {
      source: 'future:api/inquiries',
      fields: ['name', 'phone', 'email', 'item', 'message', 'createdAt', 'status'],
      crud: true,
    },
  },
  routes: {
    admin: '/admin',
    login: '/admin/login',
    dashboard: '/admin/dashboard',
    products: '/admin/products',
    gallery: '/admin/gallery',
    inquiries: '/admin/inquiries',
  },
}
