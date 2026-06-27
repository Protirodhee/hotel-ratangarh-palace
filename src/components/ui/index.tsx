/**
 * Reusable UI Components
 * =======================
 * These components form the design system foundation.
 * Use these throughout the application for consistency.
 */

import React from 'react';

// ============================================================
// BUTTON COMPONENTS
// ============================================================

interface ButtonBaseProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

interface ButtonProps extends ButtonBaseProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'default' | 'large';
}

interface LinkButtonProps extends ButtonBaseProps, React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'default' | 'large';
}

const buttonVariants = {
  primary: 'bg-charcoal-900 text-cream-50 hover:bg-terracotta-600',
  secondary: 'border border-charcoal-300 text-charcoal-800 hover:bg-charcoal-900 hover:text-cream-50 hover:border-charcoal-900',
  ghost: 'border-b border-charcoal-300 text-charcoal-700 hover:text-terracotta-600 hover:border-terracotta-400',
  dark: 'bg-terracotta-500 text-white hover:bg-terracotta-400',
};

const buttonSizes = {
  default: 'px-8 py-4 text-[11px]',
  large: 'px-10 py-5 text-xs',
};

export function Button({
  children,
  variant = 'primary',
  size = 'default',
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2.5
        font-sans font-medium tracking-widest uppercase
        transition-all duration-500 ease-luxury
        disabled:opacity-40 disabled:cursor-not-allowed
        ${buttonVariants[variant]}
        ${buttonSizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  children,
  variant = 'primary',
  size = 'default',
  className = '',
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={`
        inline-flex items-center justify-center gap-2.5
        font-sans font-medium tracking-widest uppercase
        transition-all duration-500 ease-luxury
        ${buttonVariants[variant]}
        ${buttonSizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </a>
  );
}

// ============================================================
// SECTION HEADING COMPONENT
// ============================================================

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : '';

  return (
    <div className={`${alignClass} ${className}`}>
      {label && (
        <p className="section-label mb-4">{label}</p>
      )}
      <h2 className="display-heading text-4xl lg:text-5xl xl:text-6xl">
        {title}
      </h2>
      <Divider centered={align === 'center'} />
      {description && (
        <p className="body-text max-w-xl mt-4 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

// ============================================================
// DIVIDER COMPONENT
// ============================================================

interface DividerProps {
  className?: string;
  centered?: boolean;
  color?: 'terracotta' | 'gold';
}

export function Divider({ className = '', centered = false, color = 'terracotta' }: DividerProps) {
  const colorClass = color === 'gold' ? 'bg-gold-400/60' : 'bg-terracotta-400/70';

  return (
    <div className={`w-10 h-px ${colorClass} my-5 ${centered ? 'mx-auto' : ''} ${className}`} />
  );
}

// ============================================================
// CARD COMPONENT
// ============================================================

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'dark' | 'accent';
  padding?: 'normal' | 'large';
  hover?: boolean;
  className?: string;
}

const cardVariants = {
  default: 'bg-white border border-stone-100',
  dark: 'bg-charcoal-900 text-cream-50',
  accent: 'bg-stone-50 border border-stone-200',
};

const cardPaddings = {
  normal: 'p-7',
  large: 'p-8 lg:p-10',
};

export function Card({
  children,
  variant = 'default',
  padding = 'normal',
  hover = false,
  className = '',
}: CardProps) {
  const hoverClass = hover
    ? 'hover:border-stone-200 hover:shadow-md hover:-translate-y-0.5'
    : '';

  return (
    <div
      className={`
        transition-all duration-700 ease-luxury
        ${cardVariants[variant]}
        ${cardPaddings[padding]}
        ${hoverClass}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// ============================================================
// IMAGE WRAPPER COMPONENT (with lazy loading)
// ============================================================

interface ImageWrapperProps {
  src: string;
  alt: string;
  aspectRatio?: '4/3' | '3/2' | '16/9' | '4/5' | '1/1';
  priority?: boolean;
  className?: string;
  overlay?: boolean;
}

export function ImageWrapper({
  src,
  alt,
  aspectRatio = '4/3',
  priority = false,
  className = '',
  overlay = false,
}: ImageWrapperProps) {
  const aspectClasses: Record<string, string> = {
    '4/3': 'aspect-[4/3]',
    '3/2': 'aspect-[3/2]',
    '16/9': 'aspect-video',
    '4/5': 'aspect-[4/5]',
    '1/1': 'aspect-square',
  };

  return (
    <div className={`relative overflow-hidden ${aspectClasses[aspectRatio]} ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-[900ms] ease-luxury hover:scale-105"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
      />
      {overlay && (
        <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/10 transition-all duration-500" />
      )}
    </div>
  );
}

// ============================================================
// BADGE COMPONENT
// ============================================================

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'terracotta' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

const badgeVariants = {
  default: 'bg-cream-100 text-charcoal-700',
  terracotta: 'bg-terracotta-50 text-terracotta-600',
  dark: 'bg-charcoal-900 text-cream-200',
};

const badgeSizes = {
  sm: 'text-[9px] px-2.5 py-1',
  md: 'text-[10px] px-3 py-1.5',
};

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`
        inline-block font-sans tracking-widest uppercase
        ${badgeVariants[variant]}
        ${badgeSizes[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

// ============================================================
// CONTAINER COMPONENT
// ============================================================

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'main';
}

export function Container({ children, className = '', as: Component = 'div' }: ContainerProps) {
  return (
    <Component className={`max-w-7xl mx-auto px-6 lg:px-20 ${className}`}>
      {children}
    </Component>
  );
}

// ============================================================
// SECTION WRAPPER COMPONENT
// ============================================================

interface SectionWrapperProps {
  children: React.ReactNode;
  variant?: 'light' | 'neutral' | 'dark' | 'accent';
  id?: string;
  ariaLabelledBy?: string;
  className?: string;
}

const sectionVariants = {
  light: 'bg-cream-50',
  neutral: 'bg-stone-50',
  dark: 'bg-charcoal-900',
  accent: 'bg-cream-100',
};

export function SectionWrapper({
  children,
  variant = 'light',
  id,
  ariaLabelledBy,
  className = '',
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`py-28 lg:py-40 ${sectionVariants[variant]} ${className}`}
    >
      {children}
    </section>
  );
}

// ============================================================
// LOADING SKELETON COMPONENT
// ============================================================

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular';
}

export function Skeleton({ className = '', variant = 'rectangular' }: SkeletonProps) {
  const variantClasses = {
    text: 'h-4 rounded',
    rectangular: 'rounded',
    circular: 'rounded-full',
  };

  return (
    <div
      className={`animate-pulse bg-stone-200 ${variantClasses[variant]} ${className}`}
      aria-hidden="true"
    />
  );
}

// ============================================================
// REVEAL ANIMATION WRAPPER
// ============================================================

interface RevealProps {
  children: React.ReactNode;
  isVisible: boolean;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  className?: string;
}

export function Reveal({
  children,
  isVisible,
  delay = 0,
  direction = 'up',
  className = '',
}: RevealProps) {
  const transforms: Record<string, string> = {
    up: 'translate-y-8',
    down: 'translate-y-[-2rem]',
    left: 'translate-x-8',
    right: 'translate-x-[-2rem]',
    fade: '',
  };

  return (
    <div
      className={`
        transition-all duration-800 ease-luxury
        ${isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${transforms[direction]}`}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={className}>{children}</div>
    </div>
  );
}
