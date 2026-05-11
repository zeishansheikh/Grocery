---
name: Modern Heritage
colors:
  surface: '#fff9ed'
  surface-dim: '#e0d9ca'
  surface-bright: '#fff9ed'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf3e3'
  surface-container: '#f4eddd'
  surface-container-high: '#efe8d8'
  surface-container-highest: '#e9e2d2'
  on-surface: '#1e1c12'
  on-surface-variant: '#46483c'
  inverse-surface: '#333026'
  inverse-on-surface: '#f7f0e0'
  outline: '#76786a'
  outline-variant: '#c6c8b8'
  surface-tint: '#56642a'
  primary: '#536127'
  on-primary: '#ffffff'
  primary-container: '#6b7a3d'
  on-primary-container: '#f9ffdb'
  inverse-primary: '#bdce88'
  secondary: '#735b25'
  on-secondary: '#ffffff'
  secondary-container: '#fedb99'
  on-secondary-container: '#785f29'
  tertiary: '#4c6227'
  on-tertiary: '#ffffff'
  tertiary-container: '#647b3d'
  on-tertiary-container: '#f5ffdd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9eaa1'
  primary-fixed-dim: '#bdce88'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3e4c14'
  secondary-fixed: '#ffdea0'
  secondary-fixed-dim: '#e3c282'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5a430f'
  tertiary-fixed: '#d2eca2'
  tertiary-fixed-dim: '#b6d088'
  on-tertiary-fixed: '#131f00'
  on-tertiary-fixed-variant: '#394d14'
  background: '#fff9ed'
  on-background: '#1e1c12'
  surface-variant: '#e9e2d2'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-tablet: 32px
  margin-mobile: 16px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

This design system embodies a "Modern Heritage" aesthetic—a fusion of traditional luxury and cutting-edge enterprise SaaS efficiency. The brand personality is mature and composed, designed to evoke a sense of established trust while utilizing the spaciousness and clarity of premium modern startups.

The visual style leans heavily into **Minimalism** with **Tactile** undertones. It prioritizes high-quality white space, a restricted organic palette, and floating architecture. Every interaction should feel intentional and high-value, moving away from frantic consumer retail patterns toward a curated, editorial experience.

## Colors

The color strategy utilizes a foundation of warm, organic neutrals to distance the interface from the coldness of typical enterprise software. 

- **Primary Olive (#6B7A3D):** Used for primary wayfinding, active navigation states, and standard success actions.
- **Champagne Gold (#C8A96B):** Reserved exclusively for high-value AI-driven features, premium tier indicators, and primary "Buy" or "Subscribe" CTAs.
- **Neutral Layers:** Backgrounds use a hierarchical layering technique: `Soft Beige` for the canvas, `Warm Cream` for secondary containers, and `Ivory White` for floating interactive cards to create immediate focus.

## Typography

This design system uses **Hanken Grotesk** for headings to provide a sharp, contemporary startup feel with high legibility. **Manrope** is used for body copy and UI labels to maintain a balanced, professional tone that feels calm and trustworthy.

Typography follows a strict hierarchy. Headlines should use tight tracking and bold weights to command attention, while body text uses generous line heights to ensure a relaxed, premium reading experience. Use "All Caps" with increased letter spacing for `label-sm` to denote categories or metadata.

## Layout & Spacing

The layout philosophy centers on a **Fixed Grid** system for desktop, ensuring content remains centered and curated, avoiding the "stretched" look of standard web apps. 

- **Desktop (1440px+):** 12-column grid, 24px gutters, 64px side margins.
- **Tablet (768px - 1439px):** 8-column grid, 24px gutters, 32px side margins.
- **Mobile (Up to 767px):** 4-column grid, 16px gutters, 16px side margins.

Horizontal spacing should be generous to maintain the "luxury" feel. Avoid information density; instead, use vertical stacks (stack-lg) to separate distinct logical sections of the commerce ecosystem.

## Elevation & Depth

This design system uses **Ambient Shadows** and **Tonal Layering** to define depth. The primary depth metaphor is "floating cards" on a structured ground.

- **Level 0 (Base):** Soft Beige (#EDE6D6) background. No shadow.
- **Level 1 (Cards):** Ivory White (#FFFDF8) surfaces with a very soft, large-radius shadow: `0px 10px 30px rgba(107, 122, 61, 0.05)`. Note the subtle olive tint in the shadow to maintain color harmony.
- **Level 2 (Dropdowns/Modals):** Ivory White surfaces with a more pronounced shadow: `0px 20px 50px rgba(31, 31, 31, 0.08)`.

Outlines are rarely used. Depth is instead communicated through color shifts between Soft Beige, Warm Cream, and Ivory White.

## Shapes

The shape language is defined by significant **Roundedness**. This softens the "Enterprise" nature of the system, making it feel more approachable and modern.

- **Buttons & Inputs:** 12px (min) to 16px corner radius.
- **Floating Cards:** 24px corner radius to emphasize the "contained" luxury aesthetic.
- **Product Images:** 20px corner radius to create a consistent, soft visual rhythm across grid views.
- **Chips/Badges:** Fully pill-shaped for distinct contrast against rectangular cards.

## Components

### Buttons
- **Primary:** Solid Primary Olive Green with Ivory White text. 16px radius.
- **Premium (AI):** Champagne Gold background with Primary Text (#1F1F1F). Used for AI-curation features.
- **Secondary:** Transparent background with Stone Gray border (1px) and Primary Text.

### Cards
All cards must be Ivory White with 24px corner radius and Level 1 shadows. Content within cards should have at least 32px of internal padding to maintain the spacious layout.

### Input Fields
Soft Warm Cream (#F7F3EB) background, no border by default. On focus, a 1px Primary Olive Green border appears. 12px corner radius.

### Chips & Tags
Used for categories or mall identifiers. Pill-shaped, Soft Beige background with Secondary Text. Active states use Deep Olive Green with Ivory text.

### AI Discovery Bar
A specialized component for Novamart. A floating search bar with a subtle Champagne Gold glow (shadow) and a "Sparkle" icon to indicate AI-driven multi-mall orchestration.