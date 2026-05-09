# 📋 PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Parlor Didii - Beauty Salon Website

**Version:** 1.0  
**Date:** April 27, 2026  
**Status:** Draft  
**Project Type:** Marketing Website with Booking Integration

---

## 1. EXECUTIVE SUMMARY

### 1.1 Purpose
Create an elegant, luxurious beauty parlor website for "Parlor Didii" - a bridal makeup artist and beauty salon. The website will showcase services, display pricing transparently, build trust through a visual gallery, and enable easy WhatsApp-based appointment booking.

### 1.2 Target Audience
- **Primary:** Brides-to-be (ages 22-35) looking for bridal makeup services
- **Secondary:** Women seeking party makeup, hair styling, and skincare treatments
- **Tertiary:** Family members booking services for weddings and events

### 1.3 Key Value Propositions
1. Elegant, luxurious visual experience matching premium service quality
2. Transparent pricing with no hidden costs
3. Easy one-click WhatsApp booking
4. Visual proof of work through before/after gallery
5. Mobile-first design for on-the-go browsing

---

## 2. USER STORIES

### 2.1 As a Bride-to-be, I want to:
| # | User Story | Acceptance Criteria |
|---|------------|---------------------|
| US1 | View bridal makeup packages and prices | All bridal packages displayed with clear pricing |
| US2 | See examples of previous bridal work | Gallery shows minimum 6 bridal before/after images |
| US3 | Book an appointment via WhatsApp | Single click opens WhatsApp with pre-filled message |
| US4 | Learn about the makeup artist's experience | About section with credentials and experience |
| US5 | View services on mobile while wedding planning | Fully responsive design works on all devices |

### 2.2 As a Party Makeup Seeker, I want to:
| # | User Story | Acceptance Criteria |
|---|------------|---------------------|
| US6 | Find party makeup services and pricing | Party makeup section clearly visible |
| US7 | See party makeup examples | Gallery includes party makeup transformations |
| US8 | Quick book for upcoming event | WhatsApp button accessible from all sections |

### 2.3 As a General Visitor, I want to:
| # | User Story | Acceptance Criteria |
|---|------------|---------------------|
| US9 | Understand all services offered | Services section lists all treatments |
| US10 | Contact the salon easily | Multiple contact options available (phone, WhatsApp) |
| US11 | Follow on social media | Instagram and other social links in footer |

---

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 Core Features

#### F1: Responsive Header Navigation
- **Description:** Sticky header with logo and navigation links
- **Requirements:**
  - Logo displays "Parlor Didii" in elegant typography
  - Navigation links: Home, Services, Gallery, About, Contact
  - Mobile: Hamburger menu with slide-out navigation
  - Background becomes solid on scroll

#### F2: Hero Section
- **Description:** Main landing banner with brand message
- **Requirements:**
  - Full-width hero image or gradient background
  - Headline: "Elegant Beauty, Timeless Grace"
  - Subheadline: "Bridal Makeup & Beauty Services"
  - Primary CTA: "Book Now" button (links to WhatsApp)
  - Secondary CTA: "View Services" button (scrolls to services)

#### F3: Services Menu
- **Description:** Complete list of services with pricing
- **Requirements:**
  - Service cards with icon, name, description, price range
  - Categories: Bridal, Party, Hair, Skincare, Additional
  - Price displayed prominently
  - "Book Now" button per service (optional)
  - Minimum 6 services displayed

#### F4: Before/After Gallery
- **Description:** Visual showcase of work
- **Requirements:**
  - Grid layout with hover effects
  - Before/after comparison capability
  - Minimum 8 images
  - Lightbox view on click
  - Category filters (Bridal, Party, Hair)

#### F5: Testimonials Section
- **Description:** Client reviews and feedback
- **Requirements:**
  - Carousel/slider of testimonials
  - Client name, service used, rating (stars)
  - Minimum 5 testimonials
  - Auto-play with manual navigation

#### F6: About Section
- **Description:** Parlor Didii introduction
- **Requirements:**
  - Photo of makeup artist
  - Brief bio and experience
  - Specializations listed
  - Years of experience

#### F7: Contact & Booking
- **Description:** Multiple contact methods
- **Requirements:**
  - WhatsApp button (primary booking method)
  - Phone number display
  - Physical address (if applicable)
  - Operating hours
  - Instagram link

#### F8: Footer
- **Description:** Site-wide footer
- **Requirements:**
  - Logo
  - Quick navigation links
  - Social media icons
  - Copyright notice

### 3.2 Non-Functional Requirements

#### Performance
- **NFR1:** Page load time < 3 seconds on 3G
- **NFR2:** First Contentful Paint < 1.5 seconds
- **NFR3:** Images lazy-loaded below the fold

#### Responsive Design
- **NFR4:** Perfect rendering on 320px - 1920px screens
- **NFR5:** Touch-friendly buttons (min 44x44px)
- **NFR6:** Readable text without zooming

#### Accessibility
- **NFR7:** Color contrast ratio minimum 4.5:1
- **NFR8:** Alt text for all images
- **NFR9:** Keyboard navigation support
- **NFR10:** Screen reader friendly structure

#### Browser Support
- **NFR11:** Chrome (latest 2 versions)
- **NFR12:** Firefox (latest 2 versions)
- **NFR13:** Safari (latest 2 versions)
- **NFR14:** Edge (latest 2 versions)

---

## 4. UI/UX REQUIREMENTS

### 4.1 Visual Design

#### Color Scheme
| Element | Color | Hex |
|---------|-------|-----|
| Primary Background | Soft Pink | #F8BBD9 |
| Secondary Background | Light Pink | #FCE4EC |
| Accent/CTA | Deep Pink | #EC407A |
| Premium Elements | Gold | #D4AF37 |
| Text Primary | Dark Gray | #2D2D2D |
| Text Secondary | Medium Gray | #666666 |
| Cards | White | #FFFFFF |
| Borders | Light Gold | #E8D5B7 |

#### Typography
| Element | Font | Size |
|---------|------|------|
| Logo | Playfair Display | 32px |
| H1 | Playfair Display | 48px (desktop), 32px (mobile) |
| H2 | Playfair Display | 36px (desktop), 28px (mobile) |
| H3 | Playfair Display | 24px |
| Body | Poppins | 16px |
| Small Text | Poppins | 14px |
| Button | Poppins | 16px (semi-bold) |

#### Spacing System
- Base unit: 8px
- Section padding: 80px (desktop), 48px (mobile)
- Card padding: 24px
- Element gaps: 16px / 24px / 32px

### 4.2 Component States

#### Buttons
- **Default:** Deep pink background, white text
- **Hover:** Slightly darker pink, subtle shadow
- **Active:** Pressed effect (scale 0.98)
- **Disabled:** Gray background, reduced opacity

#### Cards
- **Default:** White background, subtle shadow
- **Hover:** Elevated shadow, slight scale (1.02)
- **Transition:** 0.3s ease

#### Links
- **Default:** Gold color, underline none
- **Hover:** Darker gold, underline appears

---

## 5. CONTENT REQUIREMENTS

### 5.1 Services Data

| Service | Description | Price Range |
|---------|-------------|-------------|
| Bridal Makeup | Complete bridal look for wedding day | ₹15,000 - ₹50,000 |
| Engagement Makeup | Makeup for engagement ceremony | ₹8,000 - ₹15,000 |
| Party Makeup | Glam look for parties and events | ₹3,000 - ₹8,000 |
| Hair Styling | Bridal hairstyling with extensions | ₹1,500 - ₹5,000 |
| Facial Treatment | Deep cleansing and glow facial | ₹1,000 - ₹3,500 |
| Skin Care | Anti-aging, hydrating treatments | ₹2,000 - ₹5,000 |
| Mehandi | Bridal and party mehandi designs | ₹500 - ₹2,000 |
| Saree Draping | Traditional saree styling | ₹500 - ₹1,000 |

### 5.2 Placeholder Content

#### Hero Section
- Headline: "Elegant Beauty, Timeless Grace"
- Subhead: "Your Dream Bridal Look Starts Here"

#### About Section
- Name: Parlor Didii
- Tagline: "Bridal Makeup Artist & Beauty Expert"
- Experience: 10+ years (placeholder)

---

## 6. TECHNICAL REQUIREMENTS

### 6.1 Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | React | 18.x |
| Build Tool | Vite | 5.x |
| Styling | Tailwind CSS | 3.x |
| Animations | Framer Motion | 11.x |
| Icons | Lucide React | Latest |
| Deployment | Vercel | - |

### 6.2 Project Structure
```
beauty-parlor-website/
├── public/
│   └── images/
│       ├── hero.jpg
│       ├── gallery/
│       └── about.jpg
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

### 6.3 WhatsApp Integration
- Format: `https://wa.me/91{PHONE}?text={PREDEFINED_MESSAGE}`
- Pre-filled message: "Hi Parlor Didii, I'm interested in booking your services. Please share available dates."

---

## 7. OUT OF SCOPE

The following are NOT in scope for Version 1.0:
- [ ] Online payment processing
- [ ] Real-time appointment calendar
- [ ] Admin panel for content management
- [ ] Blog/News section
- [ ] Email newsletter signup
- [ ] Live chat support
- [ ] Multi-language support
- [ ] Video content/YouTube integration

---

## 8. SUCCESS METRICS

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 3 seconds | Lighthouse audit |
| Mobile Traffic | > 50% | Analytics |
| WhatsApp Clicks | > 100/month | UTM tracking |
| Bounce Rate | < 40% | Analytics |
| Gallery Views | > 500/month | Page views |

---

## 9. RISKS & MITIGATION

| Risk | Impact | Mitigation |
|------|--------|------------|
| Image loading slow | High | Use WebP format, lazy loading |
| WhatsApp not installed | Medium | Show phone number as fallback |
| Mobile navigation issues | High | Test on multiple devices |
| Color contrast issues | Medium | Use contrast checker tool |

---

## 10. APPROVAL

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Owner | [TBD] | | |
| Designer | [TBD] | | |
| Developer | [TBD] | | |

---

*Document created: April 27, 2026*