# A1 Liquidation Bargain — Homepage

Homepage for **A1 Liquidation Bargain** (by Ascent Groups LLC), Alabama's discount home appliance retailer.

## Tech Stack

- **Next.js 16** (App Router) · TypeScript · Tailwind CSS v4
- **shadcn/ui v4** (base-ui primitives) · lucide-react · Framer Motion
- **next/font** — Plus Jakarta Sans (headings) + Inter (body)
- **next/image** — optimized image loading

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # lint check
```

## Folder Structure

```
src/
  app/
    layout.tsx          fonts, metadata, JSON-LD, header/footer wrappers
    page.tsx            homepage composed of sections
    globals.css         Tailwind v4 CSS config + brand color tokens
  components/
    layout/
      TopBar.tsx        announcement bar (dismissible on mobile)
      Header.tsx        sticky navbar + scroll shrink + search
      MobileNav.tsx     sheet-based slide-in mobile menu
      Footer.tsx        multi-column footer
    home/
      Hero.tsx          hero with headline, stats, CTAs, image
      TrustBar.tsx      5 trust icon strip
      Categories.tsx    8-card category grid
      FeaturedDeals.tsx tabbed product cards with condition badges
      HowItWorks.tsx    3-step process with icons
      ConditionGuide.tsx 4 condition grade cards
      WhyChooseUs.tsx   split layout with 6 benefit points
      BulkBuyers.tsx    dark navy B2B CTA band
      Testimonials.tsx  Embla carousel of 6 reviews
      FAQ.tsx           accordion of 8 Q&As
      Newsletter.tsx    email signup with client-side validation
      ContactCTA.tsx    3 contact cards
      FloatingElements.tsx  floating call button + back-to-top
  data/
    homepage.ts         typed data: categories, products, testimonials, FAQ
  lib/
    utils.ts            cn, formatPrice, savingsPercent helpers
  types/
    index.ts            shared TypeScript interfaces
```

## Brand Tokens (Tailwind v4)

Defined in `src/app/globals.css` as `@theme` custom properties, usable as Tailwind utilities:

| Token | Color | Usage |
|---|---|---|
| `brand-navy` | `#0F2A44` | Primary (trust) |
| `brand-orange` | `#F97316` | Accent, CTAs, prices |
| `brand-green` | `#16A34A` | Success, savings badges |
| `brand-bg` | `#F8FAFC` | Page background |
| `brand-text` | `#0F172A` | Body text |
| `brand-muted` | `#64748B` | Secondary text |

---

## ✅ Items to Confirm with Client

All `// TODO: confirm with client` items across the codebase:

### Business Details
- [ ] **Full store address** — currently shows "Alabama, USA" in footer and ContactCTA
- [ ] **Google Maps link** — ContactCTA "Visit Us" card href is `#`
- [ ] **Store hours** — not included yet

### Policies (FAQ answers)
- [ ] **Warranty terms** — currently says "30-day functional guarantee"
- [ ] **Return policy details** — currently says "7 days for undisclosed defects"
- [ ] **Delivery radius and fees** — currently says "across Alabama"
- [ ] **Payment methods** — currently says "Cash, cards, Zelle, CashApp"

### Statistics (Hero)
- [ ] **5,000+ Happy Customers** — confirm real number
- [ ] **1,000+ Appliances Sold Monthly** — confirm real number
- [ ] **Same-Week Delivery** — confirm availability

### Reviews
- [ ] **4.9 ★ average rating** — replace with real Google review badge or aggregate when available
- [ ] **Testimonials** — replace placeholder quotes with real customer reviews

### Social media
- [ ] Social links in footer are `href="#"` — add real URLs for Facebook, Instagram, TikTok, YouTube

### Images
- [ ] All images use `picsum.photos` placeholders — replace with real product/store photos
- [ ] Configure actual Unsplash photo IDs if Unsplash is preferred over own photos

### Products
- [ ] Product data in `src/data/homepage.ts` is example data — replace with real inventory
- [ ] Product slugs link to `/shop/{slug}` which is a placeholder route

### Legal
- [ ] Privacy Policy, Terms of Service, Return Policy, Shipping & Delivery, Warranty pages (all link to placeholder routes)
