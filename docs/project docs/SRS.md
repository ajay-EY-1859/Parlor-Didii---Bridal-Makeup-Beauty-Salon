# 📖 SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## Parlor Didii - Beauty Salon Website

**Version:** 1.0  
**Date:** April 27, 2026  
**Project:** Parlor Didii - Bridal Makeup & Beauty Salon Website  
**Document Type:** Technical Specification

---

## 1. INTRODUCTION

### 1.1 Purpose
This document provides a complete technical specification for the Parlor Didii beauty salon website. It defines all functional and non-functional requirements, system components, and acceptance criteria.

### 1.2 Scope
The website is a single-page marketing application that showcases beauty services, displays pricing, presents a visual gallery of work, and enables WhatsApp-based appointment booking. No backend server is required.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|------------|
| CTA | Call to Action |
| FCP | First Contentful Paint |
| LCP | Largest Contentful Paint |
| PWA | Progressive Web App |
| SRS | Software Requirements Specification |
| UI | User Interface |
| UX | User Experience |
| WebP | Web Picture format (image) |

### 1.4 References
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [WCAG 2.1 Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 2. OVERALL DESCRIPTION

### 2.1 Product Perspective
The Parlor Didii website is a static single-page application (SPA) that serves as a digital storefront for the beauty salon. It operates independently without a backend server, relying on client-side rendering and WhatsApp API for booking functionality.

### 2.2 Product Functions
The website provides the following core functions:

1. **Service Display** - Present all beauty services with descriptions and pricing
2. **Visual Gallery** - Showcase before/after transformations
3. **Information Display** - About section, contact details, operating hours
4. **Booking Integration** - One-click WhatsApp appointment booking
5. **Responsive Navigation** - Smooth scrolling between sections

### 2.3 User Classes and Characteristics

| User Class | Characteristics | Technical Proficiency |
|------------|-----------------|----------------------|
| Brides-to-be | Age 22-35, mobile-first users, planning weddings | Medium |
| Party Seekers | Age 18-45, looking for event makeup | Medium |
| Family Bookers | Parents/siblings booking for brides | Low to Medium |
| General Public | Browsing, social media referrals | Low |

### 2.4 Operating Environment

| Environment | Specification |
|-------------|---------------|
| Browsers | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| Devices | Desktop, Tablet, Mobile |
| OS | Windows, macOS, iOS, Android |
| Network | 3G and above |

---

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 Module: Header Navigation

#### 3.1.1 Description
Sticky navigation header with logo and menu links.

#### 3.1.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| H1 | Display logo "Parlor Didii" in Playfair Display font | Must |
| H2 | Show navigation links: Home, Services, Gallery, About, Contact | Must |
| H3 | Header becomes opaque with shadow on scroll | Should |
| H4 | Mobile hamburger menu with slide-out drawer | Must |
| H5 | Smooth scroll to sections on link click | Must |
| H6 | Active section highlighted in navigation | Should |

#### 3.1.3 User Interactions
- Click logo → Scroll to top
- Click nav link → Smooth scroll to section
- Click hamburger → Open mobile menu
- Click outside menu → Close mobile menu

---

### 3.2 Module: Hero Section

#### 3.2.1 Description
Main landing banner with brand messaging and CTAs.

#### 3.2.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| HR1 | Full-width hero area with pink/gold gradient background | Must |
| HR2 | Headline: "Elegant Beauty, Timeless Grace" | Must |
| HR3 | Subheadline: "Bridal Makeup & Beauty Services" | Must |
| HR4 | Primary CTA "Book Now" links to WhatsApp | Must |
| HR5 | Secondary CTA "View Services" scrolls to Services section | Must |
| HR6 | Hero has subtle animation on load (fade in + slide up) | Should |
| HR7 | Background has floating particle or flower effect | Nice to have |

#### 3.2.3 User Interactions
- Click "Book Now" → Opens WhatsApp with pre-filled message
- Click "View Services" → Smooth scroll to Services section

---

### 3.3 Module: Services Section

#### 3.3.1 Description
Grid display of all beauty services with pricing.

#### 3.3.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| S1 | Display minimum 6 service cards | Must |
| S2 | Each card shows: Icon, Service Name, Description, Price | Must |
| S3 | Services grouped by category (Bridal, Party, Hair, Skincare) | Should |
| S4 | Price displayed prominently in gold color | Must |
| S5 | Card hover effect: slight elevation and scale | Should |
| S6 | "Book Now" button on each card linking to WhatsApp | Should |
| S7 | Responsive grid: 3 columns (desktop), 2 (tablet), 1 (mobile) | Must |

#### 3.3.3 Data Structure

```javascript
Service {
  id: string,
  name: string,
  category: 'bridal' | 'party' | 'hair' | 'skincare' | 'additional',
  description: string,
  priceMin: number,
  priceMax: number,
  icon: string,
  popular: boolean
}
```

---

### 3.4 Module: Gallery Section

#### 3.4.1 Description
Visual showcase of before/after transformations.

#### 3.4.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| G1 | Display minimum 8 images in grid layout | Must |
| G2 | Images have hover effect (zoom or overlay) | Should |
| G3 | Click image opens lightbox modal | Must |
| G4 | Lightbox has: large image, close button, prev/next arrows | Must |
| G5 | Category filter tabs: All, Bridal, Party, Hair | Should |
| G6 | Lazy loading for images below the fold | Must |
| G7 | Responsive grid: 4 columns (desktop), 3 (tablet), 2 (mobile) | Must |

#### 3.4.2 User Interactions
- Hover image → Show zoom effect
- Click image → Open lightbox
- Click filter → Show filtered images
- Click lightbox arrows → Navigate images
- Press Escape / Click outside → Close lightbox

---

### 3.5 Module: Testimonials Section

#### 3.5.1 Description
Client reviews and feedback carousel.

#### 3.5.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| T1 | Display minimum 5 testimonials | Must |
| T2 | Each testimonial shows: Quote, Client Name, Service, Rating | Must |
| T3 | Auto-rotate testimonials every 5 seconds | Should |
| T4 | Manual navigation: dots or arrows | Must |
| T5 | Pause auto-rotate on hover | Should |
| T6 | Smooth slide transition between testimonials | Must |

#### 3.5.3 Data Structure

```javascript
Testimonial {
  id: string,
  quote: string,
  clientName: string,
  service: string,
  rating: number (1-5),
  date: string
}
```

---

### 3.6 Module: About Section

#### 3.6.1 Description
Introduction to Parlor Didii and the makeup artist.

#### 3.6.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| A1 | Display photo of makeup artist | Must |
| A2 | Name: "Parlor Didii" or individual name | Must |
| A3 | Tagline: "Bridal Makeup Artist & Beauty Expert" | Must |
| A4 | Brief bio (2-3 paragraphs) | Must |
| A5 | List specializations (e.g., Bridal, Airbrush, HD Makeup) | Should |
| A6 | Display years of experience | Should |

---

### 3.7 Module: Contact Section

#### 3.7.1 Description
Contact information and WhatsApp booking.

#### 3.7.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| C1 | Large WhatsApp "Book Now" button | Must |
| C2 | Display phone number with click-to-call | Must |
| C3 | Display physical address (if available) | Should |
| C4 | Display operating hours | Should |
| C5 | Instagram profile link | Should |
| C6 | Button has WhatsApp green color (#25D366) | Must |

#### 3.7.3 WhatsApp Integration

```javascript
// WhatsApp URL format
const whatsappUrl = `https://wa.me/91{PHONE}?text=${encodeURIComponent(PREDEFINED_MESSAGE)}`;

// Predefined message
const message = "Hi Parlor Didii, I'm interested in booking your services. Please share available dates.";
```

---

### 3.8 Module: Footer

#### 3.8.1 Description
Site-wide footer with links and copyright.

#### 3.8.2 Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| F1 | Display logo | Must |
| F2 | Quick navigation links | Should |
| F3 | Social media icons (Instagram, Facebook) | Should |
| F4 | Copyright notice with current year | Must |
| F5 | Privacy policy link (optional) | Nice to have |

---

## 4. NON-FUNCTIONAL REQUIREMENTS

### 4.1 Performance Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| P1 | Page load time | < 3 seconds |
| P2 | First Contentful Paint (FCP) | < 1.5 seconds |
| P3 | Largest Contentful Paint (LCP) | < 2.5 seconds |
| P4 | Time to Interactive (TTI) | < 3.5 seconds |
| P5 | Cumulative Layout Shift (CLS) | < 0.1 |
| P6 | Image file size | < 200KB each |
| P7 | Total page weight | < 2MB |

### 4.2 Usability Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| U1 | Mobile-first responsive design | All breakpoints |
| U2 | Touch target minimum size | 44x44px |
| U3 | Readable text without zoom | 16px minimum |
| U4 | Consistent visual hierarchy | All sections |
| U5 | Intuitive navigation | < 3 clicks to any section |

### 4.3 Accessibility Requirements (WCAG 2.1 AA)

| ID | Requirement | Target |
|----|-------------|--------|
| A1 | Color contrast ratio | 4.5:1 minimum |
| A2 | All images have alt text | 100% |
| A3 | Keyboard navigation | All interactive elements |
| A4 | Focus indicators | Visible on all elements |
| A5 | Semantic HTML | Proper heading hierarchy |
| A6 | ARIA labels | Where needed |

### 4.4 Browser Compatibility

| Browser | Minimum Version | Support Level |
|---------|-----------------|---------------|
| Chrome | 90 | Full |
| Firefox | 88 | Full |
| Safari | 14 | Full |
| Edge | 90 | Full |
| Mobile Chrome | 90 | Full |
| Mobile Safari | 14 | Full |

### 4.5 Reliability Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| R1 | Uptime | 99.9% |
| R2 | Error-free pages | 0 JavaScript errors |
| R3 | Broken images | 0 |
| R4 | Broken links | 0 |

---

## 5. INTERFACE REQUIREMENTS

### 5.1 User Interface Layout

```
┌─────────────────────────────────────────┐
│              HEADER (Sticky)            │
│  [Logo]        [Nav Links]    [☰ Menu]  │
├─────────────────────────────────────────┤
│              HERO SECTION               │
│   "Elegant Beauty, Timeless Grace"      │
│   [Book Now]  [View Services]           │
├─────────────────────────────────────────┤
│             SERVICES SECTION            │
│  ┌─────┐ ┌─────┐ ┌─────┐               │
│  │Card │ │Card │ │Card │               │
│  └─────┘ └─────┘ └─────┘               │
├─────────────────────────────────────────┤
│              GALLERY SECTION            │
│  [All] [Bridal] [Party] [Hair]          │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐       │
│  │ Img │ │ Img │ │ Img │ │ Img │       │
│  └─────┘ └─────┘ └─────┘ └─────┘       │
├─────────────────────────────────────────┤
│            TESTIMONIALS                 │
│  ┌─────────────────────────────────┐    │
│  │  "Amazing work!" - Client Name  │    │
│  │        ★ ★ ★ ★ ★               │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│              ABOUT SECTION              │
│   [Photo]         [Bio Text]            │
├─────────────────────────────────────────┤
│             CONTACT SECTION             │
│   [WhatsApp Book Now Button]            │
│   Phone | Address | Hours               │
├─────────────────────────────────────────┤
│                FOOTER                    │
│  [Logo] [Links] [Social] [Copyright]    │
└─────────────────────────────────────────┘
```

### 5.2 Visual Design Specifications

#### Color Palette
| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Primary Pink | #F8BBD9 | 248, 187, 217 | Backgrounds |
| Light Pink | #FCE4EC | 252, 228, 236 | Alt backgrounds |
| Deep Pink | #EC407A | 236, 64, 122 | Buttons, CTAs |
| Gold | #D4AF37 | 212, 175, 55 | Accents, icons |
| Light Gold | #E8D5B7 | 232, 213, 183 | Borders |
| White | #FFFFFF | 255, 255, 255 | Cards, content |
| Dark Text | #2D2D2D | 45, 45, 45 | Headings |
| Medium Text | #666666 | 102, 102, 102 | Body text |

#### Typography
| Element | Font Family | Weight | Size (Desktop) | Size (Mobile) |
|---------|-------------|--------|----------------|---------------|
| Logo | Playfair Display | 700 | 32px | 24px |
| H1 | Playfair Display | 700 | 48px | 32px |
| H2 | Playfair Display | 600 | 36px | 28px |
| H3 | Playfair Display | 600 | 24px | 20px |
| Body | Poppins | 400 | 16px | 16px |
| Small | Poppins | 400 | 14px | 14px |
| Button | Poppins | 600 | 16px | 16px |

#### Spacing System
| Name | Value | Usage |
|------|-------|-------|
| xs | 4px | Tight gaps |
| sm | 8px | Icon gaps |
| md | 16px | Component padding |
| lg | 24px | Section gaps |
| xl | 48px | Section padding (mobile) |
| 2xl | 80px | Section padding (desktop) |

#### Effects
| Effect | Properties |
|--------|------------|
| Card Shadow | `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` |
| Card Hover | `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)` |
| Button Shadow | `0 4px 14px 0 rgba(236, 64, 122, 0.39)` |
| Transition | `all 0.3s ease` |
| Border Radius | Cards: 16px, Buttons: 8px, Images: 12px |

---

## 6. COMPONENT SPECIFICATIONS

### 6.1 Header Component

```javascript
// Props
interface HeaderProps {
  logo: string,
  navLinks: { label: string, href: string }[],
  phone: string
}

// States
- Default: Transparent background
- Scrolled: White background with shadow
- Mobile Menu Open: Slide-in drawer from right
```

### 6.2 Service Card Component

```javascript
// Props
interface ServiceCardProps {
  service: {
    name: string,
    description: string,
    priceMin: number,
    priceMax: number,
    icon: string,
    popular?: boolean
  },
  onBook: () => void
}

// States
- Default: White background, subtle shadow
- Hover: Elevated shadow, scale 1.02
- Popular: Gold border badge
```

### 6.3 Gallery Image Component

```javascript
// Props
interface GalleryImageProps {
  src: string,
  alt: string,
  category: 'bridal' | 'party' | 'hair',
  onClick: () => void
}

// States
- Default: Normal size
- Hover: Scale 1.05, show "View" overlay
- Loading: Skeleton placeholder
```

### 6.4 WhatsApp Button Component

```javascript
// Props
interface WhatsAppButtonProps {
  phone: string,
  message: string,
  label: string
}

// States
- Default: WhatsApp green (#25D366)
- Hover: Darker green (#128C7E)
- Mobile: Full-width on mobile
```

---

## 7. ANIMATION SPECIFICATIONS

### 7.1 Page Load Animations

| Element | Animation | Duration | Delay |
|---------|-----------|----------|-------|
| Hero text | Fade in + slide up | 0.8s | 0s |
| Hero buttons | Fade in | 0.6s | 0.3s |
| Service cards | Stagger fade in | 0.5s each | 0.1s stagger |
| Gallery images | Fade in | 0.4s | 0.05s stagger |

### 7.2 Interaction Animations

| Element | Trigger | Animation | Duration |
|---------|---------|-----------|----------|
| Button | Hover | Scale 1.05, shadow increase | 0.2s |
| Button | Click | Scale 0.95 | 0.1s |
| Card | Hover | Scale 1.02, shadow increase | 0.3s |
| Image | Hover | Scale 1.05 | 0.3s |
| Section | Scroll into view | Fade in + slide up | 0.6s |
| Modal | Open | Fade in + scale from 0.9 | 0.3s |
| Modal | Close | Fade out + scale to 0.9 | 0.2s |

---

## 8. DATA REQUIREMENTS

### 8.1 Static Content Data

All content is stored in JavaScript/JSON files within the codebase:

- `services.js` - Service listings
- `testimonials.js` - Client reviews
- `gallery.js` - Image references
- `content.js` - Text content

### 8.2 External Dependencies

| Resource | Source | Purpose |
|----------|--------|---------|
| Google Fonts | fonts.google.com | Playfair Display, Poppins |
| Lucide Icons | lucide.dev | UI icons |
| Placeholder Images | picsum.photos | Demo images |

---

## 9. ACCEPTANCE CRITERIA

### 9.1 Functional Acceptance

| ID | Criterion | Test Method |
|----|-----------|-------------|
| AC1 | All 6 service cards display with correct information | Visual inspection |
| AC2 | WhatsApp button opens with pre-filled message | Manual test |
| AC3 | All navigation links scroll to correct sections | Manual test |
| AC4 | Gallery lightbox opens and navigates correctly | Manual test |
| AC5 | Mobile menu opens and closes properly | Manual test |
| AC6 | All sections visible on mobile viewport | Responsive test |

### 9.2 Visual Acceptance

| ID | Criterion | Test Method |
|----|-----------|-------------|
| AC7 | Color scheme matches specification | Compare hex codes |
| AC8 | Typography matches specification | Visual inspection |
| AC9 | Spacing is consistent throughout | Visual inspection |
| AC10 | Animations are smooth (60fps) | Performance monitor |
| AC11 | No layout shifts on load | CLS measurement |

### 9.3 Performance Acceptance

| ID | Criterion | Test Method |
|----|-----------|-------------|
| AC12 | Page loads in under 3 seconds | Lighthouse audit |
| AC13 | No JavaScript console errors | DevTools console |
| AC14 | All images load correctly | Network tab |
| AC15 | Lighthouse performance score > 90 | Lighthouse audit |

### 9.4 Accessibility Acceptance

| ID | Criterion | Test Method |
|----|-----------|-------------|
| AC16 | All images have alt text | Code review |
| AC17 | Color contrast passes 4.5:1 | Contrast checker |
| AC18 | Keyboard navigation works | Manual test |
| AC19 | Screen reader announces content | NVDA/VoiceOver |

---

## 10. DELIVERABLES

| Deliverable | Description | Format |
|-------------|-------------|--------|
| D1 | Project source code | React + Vite project |
| D2 | Production build | Static files |
| D3 | Deployed website | Live URL |
| D4 | This SRS document | Markdown |
| D5 | README with setup instructions | Markdown |

---

## 11. APPENDIX

### A.1 Technology Stack Details

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| Vite | 5.0.0 | Build tool |
| Tailwind CSS | 3.4.0 | Styling |
| Framer Motion | 11.0.0 | Animations |
| Lucide React | 0.300.0 | Icons |

### A.2 File Structure

```
beauty-parlor-website/
├── public/
│   └── images/
│       ├── hero-bg.jpg
│       ├── about.jpg
│       └── gallery/
│           ├── bridal-1.jpg
│           ├── bridal-2.jpg
│           ├── party-1.jpg
│           └── ...
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   └── gallery.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

*Document completed: April 27, 2026*  
*Next: Development Phase*