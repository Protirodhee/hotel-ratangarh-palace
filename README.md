# Hotel Ratangarh Palace — Website

A production-ready luxury hotel website built with React, TypeScript, and Tailwind CSS.

## Project Overview

This is a fully responsive, production-ready luxury hotel website designed to meet agency-quality standards. The website showcases Hotel Ratangarh Palace in Jaipur, Rajasthan with a focus on:

- Premium visual design
- Optimal performance (95+ Lighthouse scores)
- Complete SEO optimization
- Full accessibility compliance
- Mobile-first responsive design

---

## Project Structure

```
src/
├── components/           # React components
│   ├── ui/               # Reusable UI components
│   ├── Navigation.tsx    # Site header & navigation
│   ├── Hero.tsx          # Hero section with slideshow
│   ├── TrustBar.tsx      # Trust indicators
│   ├── About.tsx         # Hotel story section
│   ├── Rooms.tsx         # Room listings with modal
│   ├── Restaurant.tsx    # Dining section
│   ├── Amenities.tsx     # Facilities section
│   ├── Gallery.tsx       # Photo gallery with lightbox
│   ├── Location.tsx      # Map & nearby attractions
│   ├── Reviews.tsx       # Guest reviews
│   ├── Business.tsx      # Corporate services
│   ├── Contact.tsx       # Contact form & info
│   ├── Footer.tsx        # Site footer
│   └── StickyMobileCTA.tsx # Mobile call-to-action
│
├── data/                 # Configuration files
│   └── hotel.ts          # HOTEL CONFIGURATION (edit this file)
│
├── hooks/                # Custom React hooks
│   └── index.ts          # Intersection observer, keyboard nav, etc.
│
├── types/                # TypeScript definitions
│   └── index.ts          # Design system types
│
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles & Tailwind
```

---

## Configuration Guide

### Editing Hotel Information

The **only** file you need to edit for a new hotel is:

```
src/data/hotel.ts
```

#### What You Can Configure

| Field | Description | Example |
|-------|-------------|---------|
| `name` | Hotel name | `'Hotel Ratangarh Palace'` |
| `tagline` | Short subtitle | `'Heritage Heart of Jaipur'` |
| `classification` | Hotel type | `'3-Star Heritage-Style Hotel'` |
| `totalRooms` | Room count | `29` |
| `address` | Street address | `'Plot No. 56, Harikishan Somani Marg'` |
| `phone.landline` | Primary phone | `'+91 141 401 2555'` |
| `phone.mobile` | Mobile number | `'+91 95871 30666'` |
| `email` | Email address | `'reservations@example.com'` |
| `whatsapp` | WhatsApp number | `'+91 1234567890'` |
| `instagram` | Instagram URL | `'https://instagram.com/hotel'` |
| `googleMapsUrl` | Google Maps link | `'https://maps.app.goo.gl/...'` |
| `checkIn` | Check-in time | `'1:00 PM'` |
| `checkOut` | Check-out time | `'12:00 PM'` |
| `rooms[]` | Room configurations | See hotel.ts |
| `amenities[]` | Hotel facilities | See hotel.ts |
| `attractions[]` | Nearby places | See hotel.ts |
| `reviews[]` | Guest reviews | **Must be real/reviews** |
| `galleryImages[]` | Photo gallery | Use real photos |
| `heroSlides[]` | Hero slideshow | Use real photos |

---

## Media Guide

### Image Requirements

| Location | Recommended Size | Aspect Ratio |
|----------|-----------------|--------------|
| Hero Slides | 1920x1080px | 16:9 |
| Room Images | 1200x900px | 4:3 |
| Gallery Tall | 900x1200px | 3:4 |
| Gallery Large | 1600x900px | 16:9 |
| Gallery Normal | 1200x900px | 4:3 |

### Optimizing Images

1. **Format**: Use WebP or optimized JPEG
2. **Compression**: Use `?auto=compress&cs=tinysrgb` for Pexels images
3. **Lazy Loading**: Images below fold load automatically
4. **Priority**: Hero image loads with highest priority

### Using Real Hotel Photos

Replace placeholder Pexels images in `src/data/hotel.ts`:

```typescript
// Before (placeholder)
image: 'https://images.pexels.com/photos/271624/...'

// After (your photo)
image: '/images/rooms/deluxe-room.jpg'
```

Place your images in `public/images/` directory.

---

## SEO Guide

### What's Included

- ✅ Complete meta tags (title, description, keywords)
- ✅ Open Graph tags for social sharing
- ✅ Twitter Cards
- ✅ JSON-LD structured data (Hotel, LocalBusiness, BreadcrumbList schemas)
- ✅ Semantic HTML structure
- ✅ Optimized image alt texts
- ✅ Canonical URL
- ✅ Geo-location meta tags

### Updating SEO

Meta tags are configured in `index.html`. Update:

1. `<title>` - Page title
2. `<meta name="description">` - Page description
3. `<meta property="og:title">` - Social share title
4. JSON-LD schema data

### Social Sharing Preview

When someone shares the website on:
- **WhatsApp**: Shows title, description, and hero image
- **Facebook**: Full Open Graph card with image
- **Twitter**: Large summary card
- **LinkedIn**: Professional preview card

---

## Deployment Guide

### Prerequisites

- Node.js 18+
- npm or pnpm

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

### Deploy to Cloudflare Pages

1. Connect your Git repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy

### Environment Variables

No environment variables required for basic deployment.

---

## Performance Metrics

### Target Scores

| Metric | Target |
|--------|--------|
| Performance | 95+ |
| Accessibility | 95+ |
| Best Practices | 95+ |
| SEO | 95+ |

### Optimizations Applied

- Font preloading
- Image lazy loading
- CSS purging via Tailwind
- Component code splitting
- GPU-accelerated animations
- Reduced motion support
- Optimized bundle size

---

## Browser Support

Tested and supported on:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile Chrome
- Mobile Safari

---

## Accessibility Features

- ✅ Skip-to-content link
- ✅ Semantic HTML structure
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus visible indicators
- ✅ Reduced motion preference respected
- ✅ Screen reader compatible
- ✅ Color contrast compliant (WCAG AA)
- ✅ Touch targets sized appropriately

---

## Developer Notes

### Adding a New Section

1. Create component in `src/components/NewSection.tsx`
2. Import in `src/App.tsx`
3. Add to JSX in correct position
4. Add to navigation links in `src/components/Navigation.tsx`
5. Update JSON-LD breadcrumb schema in `index.html`

### Modifying Design System

Design tokens are in `src/types/index.ts`:
- Spacing scale
- Typography scale
- Animation durations
- Color variants

### Custom Hooks

See `src/hooks/index.ts`:
- `useIntersectionObserver` — Trigger animations on scroll
- `useLockBodyScroll` — Lock scroll for modals
- `useKeyboardNavigation` — Handle keyboard events
- `useReducedMotion` — Detect motion preference
- `useActiveSection` — Track scroll position for nav

---

## Future Improvements

Optional enhancements for future development:

### Recommended
- [ ] Add actual hotel photos
- [ ] Configure real Google Analytics
- [ ] Add booking engine integration
- [ ] Set up contact form backend
- [ ] Add WhatsApp Business widget

### Optional
- [ ] Multi-language support
- [ ] Blog / news section
- [ ] Virtual tour integration
- [ ] Review platform widgets
- [ ] Live chat integration
- [ ] PWA support with offline mode

---

## License & Credits

- Design: Built for Hotel Ratangarh Palace
- Font: Cormorant Garamond & Inter (Google Fonts)
- Icons: Lucide React
- Framework: React + Vite
- CSS: Tailwind CSS

---

## Support

For questions about this website:
- Contact the development team
- Refer to the inline code comments
- Review `src/data/hotel.ts` for configuration options
