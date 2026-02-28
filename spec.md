# StartupFlora

## Current State
New project — no existing pages or components.

## Requested Changes (Diff)

### Add
- Full homepage for StartupFlora, an Indian startup consultancy platform
- 13 sections in top-to-bottom order:
  1. News Ticker Bar — infinite scrolling green announcement strip
  2. Sticky Navigation Bar — logo, nav links, phone number, CTA button; mobile hamburger drawer
  3. Hero Section — headline "Indian Business Ecosystem", two CTA buttons, animated botanical SVG decorations
  4. Stats Marquee Strip — infinite-scrolling 5-stat strip (400+ employees, 10,000+ clients, 100% visible process, 5+ offices, 4.5 rating)
  5. Bento Grid "Growth with Flora" — 8-card asymmetric CSS grid with animated stat counters on scroll
  6. Testimonial Image Carousel — auto-play carousel with dot navigation, pause on hover
  7. Social Proof Strip — avatar stack, Google rating, satisfaction score
  8. Incubation Partners Strip — logo marquee with heading and CTA link
  9. "Guide Me FLORA" Tab Section — 4-tab switcher (START NEW, MARKET ME, FUND ME, PROTECT ME) with service cards
  10. Blog / Highlights Section — 3 article cards with blinking cursor heading
  11. Newsletter / Funding Guide CTA — email capture form with floating book mockup
  12. Footer — dark green, 4 columns, city photos, disclaimer

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

**Backend:**
- Newsletter signup endpoint: store email subscriptions
- Contact/inquiry endpoint: store contact form submissions

**Frontend:**
- Brand tokens: primary green #1A5C2A, lime #A8D600, dark #0F3D1A, light bg #F0F7F1
- CSS keyframe animations: marquee (infinite scroll), float (botanical bob), blink (cursor), fadeInUp
- Ticker component: green bar, duplicated text for seamless marquee loop
- Navbar: sticky with scroll shadow, desktop nav links, mobile hamburger drawer
- HeroSection: full-viewport, botanical SVG decorations with staggered float animations, entry fade-in
- StatsStrip: marquee strip with 5 stats, pause on hover
- BentoGrid: 4-col CSS grid, 8 cards with scroll-triggered stagger reveal; stat counters count up from 0
- TestimonialCarousel: auto-play every 4s, pause on hover, dot indicators, arrow navigation
- SocialProof: avatar stack + Google rating + satisfaction score
- IncubationStrip: heading with CTA + logo marquee
- GuideFloraTab: 4-tab switcher with AnimatePresence fade transitions, 4 service cards per tab
- BlogSection: 3 article cards, blinking cursor heading, image zoom on hover
- NewsletterCTA: email form with loading/success states, floating book mockup
- Footer: dark green, 4-column grid, city thumbnails, accordion on mobile
- Full responsive layout: desktop 1440px, tablet 768px, mobile 390px
