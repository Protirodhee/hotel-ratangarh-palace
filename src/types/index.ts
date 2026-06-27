/**
 * Design System Configuration
 * ============================
 *
 * This file defines the design tokens and utility types for the hotel website.
 * All spacing, typography, and animation values are centralized here for consistency.
 *
 * To customize for a new hotel:
 * 1. Copy the hotel configuration in src/data/hotel.ts
 * 2. Update the values with the new hotel's information
 * 3. Theme colors can be adjusted in tailwind.config.js
 */

// ============================================================
// SPACING SCALE (8px base unit)
// ============================================================
export const spacing = {
  section: {
    mobile: 'py-28',         // 112px - vertical padding for sections on mobile
    desktop: 'lg:py-40',     // 160px - vertical padding for sections on desktop
  },
  container: {
    mobile: 'px-6',          // 24px - horizontal padding on mobile
    desktop: 'lg:px-20',     // 80px - horizontal padding on desktop
  },
  card: {
    padding: 'p-7',          // 28px - internal card padding
    paddingLarge: 'p-8 lg:p-10', // 32px-40px - larger card padding
  },
  gap: {
    tight: 'gap-4',          // 16px - tight spacing
    normal: 'gap-6',         // 24px - normal spacing
    wide: 'gap-10',          // 40px - wide spacing
    section: 'gap-12 lg:gap-20', // Section-level gaps
  },
  divider: {
    width: 'w-10',           // 40px - divider width
    height: 'h-px',          // 1px - divider height
  },
} as const;

// ============================================================
// TYPOGRAPHY SCALE
// ============================================================
export const typography = {
  heading: {
    h1: 'text-4xl lg:text-5xl xl:text-6xl',     // 36px → 48px → 60px
    h2: 'text-4xl lg:text-5xl xl:text-6xl',     // 36px → 48px → 60px (same as h1 for section headings)
    h3: 'text-xl lg:text-2xl',                  // 20px → 24px
    h4: 'text-lg lg:text-xl',                   // 18px → 20px
  },
  body: {
    base: 'text-sm lg:text-base',              // 14px → 16px
    large: 'text-base lg:text-lg',              // 16px → 18px
    small: 'text-xs lg:text-sm',                // 12px → 14px
    micro: 'text-[10px] lg:text-xs',            // 10px → 12px
  },
  label: {
    standard: 'text-[10px] lg:text-xs tracking-widest uppercase',
  },
} as const;

// ============================================================
// ANIMATION DURATIONS
// ============================================================
export const duration = {
  fast: 300,       // Quick interactions (hover, focus)
  normal: 400,     // Standard transitions
  slow: 600,       // Smooth section reveals
  reveal: 800,     // Content fade-in
  hero: 1200,      // Hero animations
  image: 900,      // Image hover zoom
  slide: 10000,    // Extended image parallax
} as const;

// ============================================================
// CUSTOM EASING FUNCTIONS
// ============================================================
export const easing = {
  luxury: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',       // Premium smooth ease
  bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',          // Subtle bounce
  smooth: 'cubic-bezier(0.23, 1, 0.32, 1)',             // Smooth out
  easeOut: 'cubic-bezier(0.0, 0.0, 0.2, 1)',            // Material ease out
} as const;

// ============================================================
// COMPONENT VARIANTS
// ============================================================
export const variants = {
  button: {
    primary: 'bg-charcoal-900 text-cream-50 hover:bg-terracotta-600',
    secondary: 'border border-charcoal-300 text-charcoal-800 hover:bg-charcoal-900 hover:text-cream-50',
    ghost: 'border-b border-charcoal-300 text-charcoal-700 hover:text-terracotta-600 hover:border-terracotta-400',
    dark: 'bg-terracotta-500 text-white hover:bg-terracotta-400',
  },
  card: {
    default: 'bg-white border border-stone-100 hover:border-stone-200 hover:shadow-md',
    dark: 'bg-charcoal-900 text-cream-50',
    accent: 'bg-stone-50 border border-stone-200',
  },
  section: {
    light: 'bg-cream-50',
    neutral: 'bg-stone-50',
    dark: 'bg-charcoal-900',
    accent: 'bg-cream-100',
  },
} as const;

// ============================================================
// INTERSECTION OBSERVER THRESHOLDS
// ============================================================
export const observerThreshold = {
  low: 0.1,      // Trigger early
  normal: 0.2,   // Standard trigger
  high: 0.3,     // Trigger late
} as const;

// ============================================================
// LAYOUT CONSTANTS
// ============================================================
export const layout = {
  maxWidth: 'max-w-7xl',        // 1280px max container width
  navHeight: 88,               // Navigation height in pixels
  mobileCTAHeight: 73,         // Sticky mobile CTA height
} as const;

// ============================================================
// Z-INDEX SCALE
// ============================================================
export const zIndex = {
  base: 0,
  nav: 50,
  modal: 50,
  mobileMenu: 40,
  stickyCTA: 40,
  tooltip: 60,
  lightbox: 60,
  toast: 70,
} as const;

// ============================================================
// TYPE DEFINITIONS
// ============================================================

export interface HotelInfo {
  name: string;
  tagline: string;
  classification: string;
  totalRooms: number;
  address: string;
  neighbourhood: string;
  city: string;
  fullAddress: string;
  phone: {
    landline: string;
    landlineDisplay: string;
    mobile: string;
    mobileDisplay: string;
  };
  checkIn: string;
  checkOut: string;
  instagram: string;
  email: string | null;
  whatsapp: string | null;
  googleMapsUrl: string;
  googleMapsEmbed: string;
  ratings: Record<string, {
    score: string;
    total: string;
    reviews: number;
    label: string;
  }>;
}

export interface Room {
  id: string;
  name: string;
  size: string;
  view: string;
  beds: string;
  image: string;
  features: string[];
  description: string;
}

export interface Amenity {
  category: string;
  items: Array<{
    name: string;
    detail: string;
  }>;
}

export interface Attraction {
  name: string;
  distance: string;
  time: string;
}

export interface Review {
  id: number;
  text: string;
  author: string;
  source: string;
  rating: number;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  span: 'normal' | 'tall' | 'large';
}
