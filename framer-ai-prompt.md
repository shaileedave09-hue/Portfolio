# Framer AI Prompt — Shailee Dave Portfolio

> Paste the content below into Framer AI to generate a fully animated, dark luxury portfolio site.

---

Create a dark, luxury personal portfolio website for Shailee Dave, Associate Vice President – Marketing & Communications. Use a deep near-black background (#0e0e0e), warm gold accents (#c9a26f), and white body text. The aesthetic should feel editorial, cinematic, and premium — like a high-end brand identity piece, not a generic resume site.

---

## SECTIONS (in order)

### 1. NAVBAR
- Sticky, transparent on load → frosted glass blur on scroll
- Logo: "SD" monogram left-aligned in gold
- Nav links: About · Experience · Skills · Certifications · Contact — right-aligned
- Animate: fade-in + slide-down on page load (staggered, 0.05s delay per link)
- On scroll: smooth background opacity transition from 0 → 0.85 with backdrop blur

### 2. HERO
- Full-viewport height
- Large bold headline: "BRANDS" on line 1, "THAT MOVE" on line 2 — each word animates in separately with a staggered upward reveal (clip-path: inset(100% 0 0 0) → inset(0%))
- Subheadline: "8+ years bridging traditional experiential branding with modern digital ecosystems — growing domestic and international B2B/B2C markets for industries from food-tech to industrial machinery."
- Animate subheadline with fade-in + slight upward drift, 0.4s after headline
- Pill tags row: Brand Management · B2B & B2C Marketing · Digital Marketing · SEO & Content · Cross-functional Leadership · Market Expansion — animate in with stagger, each pill slides up and fades in
- Stats row (4 glassmorphism cards): "8+ Years Experience" · "4 Industries Served" · "B2B & B2C Global Reach" · "AVP Seniority" — each card animates in with scale(0.85)→scale(1) + fade, staggered 0.1s
- Background: radial gradient bloom (dark gold glow center), subtle particle/noise texture
- Scroll indicator arrow bouncing at bottom center

### 3. ABOUT
- Two-column layout (photo left, text right) on desktop; stacked on mobile
- Photo: Shailee Dave headshot with a soft gold border glow and wipe-upward reveal animation on scroll enter
- Text block: name + title + 2-paragraph summary
- Three "what I bring" cards (Integrated Marketing / Global Market Expansion / Cross-functional Leadership) — stagger animate in with translateY(40px)→0 + fade on viewport enter
- Section label: small gold all-caps "ABOUT ME" with a decorative line
- Scroll-triggered entrance: everything starts invisible and animates in when 20% of section is visible

### 4. EXPERIENCE (timeline layout)
- Vertical timeline with a left-side line in dark gold
- Each entry: glowing dot on the left line (gold for current role, muted tones for past), period pill, role title, company · location, bullet points
- Current role dot pulses with a subtle glow keyframe animation
- Timeline entries animate in one by one on scroll: slide in from left with fade (translateX(-30px)→0)
- Achievement badge (emerald accent card) for Arrow Digital entry — animates in with a pop scale effect after the parent entry
- Section heading: "Work Experience" — "Experience" in gold with text-glow

**Roles:**
- Nov 2023 – Present · Associate Vice President – Marketing Communications · A. Innovative Food Products Limited (SharEat) · Ahmedabad *(Current Role)*
- Feb 2023 – Nov 2023 · Asst. Manager – Marketing & Business Development · Gateway Group of Companies · Ahmedabad
- Jan 2019 – Jan 2023 · Brand Manager / Product Manager · Arrow Digital Pvt. Ltd. · Ahmedabad *(Key Achievement: Selected to represent Asian countries at an international meeting for Garment Printing Technologies — within the first year of tenure)*
- Oct 2012 – Dec 2018 · E-Marketing Manager · A. Innovative International Ltd. · India

### 5. COMPETENCIES / SKILLS
- 2×2 grid of category cards: Strategy · Content · Technical · Leadership
- Each card: icon top, category title, 4 skill chips inside
- Cards animate in on scroll with stagger: scale(0.9)→1 + opacity 0→1
- Skill chips inside each card stagger-animate after the card appears
- Hover: subtle border glow + lift (translateY(-4px) + gold border opacity up)

**Skills:**
- Strategy: Content Strategy · Integrated Marketing · Brand Management · Go-to-Market Strategy
- Content: Web Content Writing · SEO Writing · Content Management · B2B Marketing
- Technical: Market Analysis · Digital Marketing Tools · Sustainable Print Tech · E-Commerce Platforms
- Leadership: Team Coaching · Stakeholder Management · Cross-functional Leadership · Experiential Marketing

### 6. CERTIFICATIONS
- Grid of 6 cards (3 columns desktop, 2 tablet, 1 mobile)
- Each card: certification title + category badge
- Animate in: cards slide up on scroll enter with stagger
- Hover: card border glows gold, slight scale up

**Certifications:**
1. Digital Marketing Tools and Services — Digital Marketing
2. Ecommerce Fundamentals — E-Commerce
3. Ecommerce with Facebook & Instagram — E-Commerce · Social Commerce
4. B2B Content Marketing Strategy — Content Strategy
5. SEO Writing — Content Strategy
6. Increase Sales with ChatGPT — AI · Sales Strategy

### 7. CONTACT
- Full-width section with centered layout
- Large heading: "Let's" on one line, "Connect" in gold on the next — staggered word reveal on scroll
- Subtext: "Open to strategic marketing leadership roles, consulting opportunities, and brand collaboration conversations."
- 4 contact cards in a wrapping row: Email · Mobile · LinkedIn · Location
- Each card: icon + label + value, glassmorphism style
- Animate: cards stagger-fade-in from below
- Hover: gold border glow + box shadow pulse

**Contact details:**
- Email: dave.shailee@yahoo.in
- Mobile: +91 97274 37956
- LinkedIn: linkedin.com/in/shailee-dave-2944857b
- Location: Ahmedabad, Gujarat, India

### 8. FOOTER
- Minimal: "Shailee Dave © 2025" centered
- Fade in on page load

---

## GLOBAL ANIMATION SYSTEM

- Scroll-triggered animations: trigger at 20% visibility threshold
- All section headings: clip-path word reveal (each word slides up from hidden)
- Smooth scroll behavior site-wide
- Page load sequence: navbar → hero headline → hero subtext → hero pills → hero stats (total stagger ~1.2s)
- Cursor: custom gold dot with a trailing ring that follows with slight spring lag
- Parallax: hero background gradient drifts at 0.3× scroll speed
- All hover/active transitions: spring/ease-out — no linear easing
- Each section fades up as it enters viewport for a flowing scroll experience
- Reduced motion: wrap all animations in `prefers-reduced-motion` check

---

## DESIGN TOKENS

| Token | Value |
|---|---|
| Background | `#0e0e0e` |
| Gold accent | `#c9a26f` |
| Gold glow | `rgba(201, 162, 111, 0.15)` |
| Glass surface | `rgba(255,255,255,0.04)` + `1px border rgba(255,255,255,0.08)` |
| Text primary | `#ffffff` |
| Text secondary | `#9ca3af` |
| Text muted | `#6b7280` |
| Font | Inter or Geist — headings bold/black, body light/regular |

---

## RESPONSIVENESS

- Mobile-first
- Navbar collapses to hamburger on mobile with slide-down menu
- All grids reflow to single column on small screens
- Font sizes scale down proportionally
- Touch-friendly tap targets minimum 44px

---

Make this feel like a world-class personal brand site — cinematic, smooth, and premium.
