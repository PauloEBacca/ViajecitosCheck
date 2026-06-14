# ViajecitosCheck — Design System

> Upload this file directly to Claude Design (Add assets) or attach in chat.
> For visual references, also upload `viajecitoscheck-claude-design-import.zip`.

---

## 1. Brand & Identity

**Product:** ViajecitosCheck — web app for emotional and practical travel planning.

**Tagline:** *Convierte tus sueños de viaje en experiencias reales.*

**Audience:** Spanish-speaking travelers (25–45), couples or solo, value calm premium UX.

**Voice:** Warm, aspirational, calm. Spanish (tú). Moderate travel emojis (✈️ 💛 🌍).

**Mood:** Premium accessible — blend of wellness app calm + Notion clarity + travel photography warmth.

**Demo persona:** Laura + Mateo planning Kyoto, Japan (Aug 15–28, 2026).

**Do not use:** Legacy lilac/pink theme (#7C3AED, #DB2777, #FDF4FF). Canonical palette only.

---

## 2. Color Palette & Semantics

### Brand (raw)

| Name | Hex | Usage |
|------|-----|-------|
| Brand Blue | `#3B82F6` | Links, focus, accents |
| Brand Purple | `#8B5CF6` | Gradients, secondary accent |
| Brand Yellow | `#FFD60A` | CTA gradient third stop, highlights |

### Light mode

| Token | Hex | Usage |
|-------|-----|-------|
| Text primary | `#0F172A` | Body, headings |
| Text muted | `#64748B` | Secondary text, meta |
| Surface 0 | `#F8FAFC` | Page background base |
| Surface 1 | `#FFFFFF` | Cards |
| Surface 2 | `#EEF2FF` | Subtle panels |
| Glass bg | `rgba(255,255,255,0.56)` | Cards, panels |
| Glass soft | `rgba(255,255,255,0.42)` | Header, pills |
| Glass stroke | `rgba(255,255,255,0.58)` | Borders |
| Danger | `#B91C1C` | Errors |
| Success | `#15803D` | Completed states |

### Dark mode

| Token | Hex |
|-------|-----|
| Text primary | `#E2E8F0` |
| Text muted | `#94A3B8` |
| Surface 0 | `#020617` |
| Surface 1 | `#0F172A` |
| Glass bg | `rgba(15,23,42,0.60)` |

### Gradients

- **Page background:** 3 soft radial blobs (purple top-left, blue top-right, yellow bottom-center) on surface-0
- **CTA buttons:** `linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #FFD60A 100%)`
- **Hero panels:** blue → purple → yellow at low opacity (32%, 28%, 24%)

---

## 3. Typography

| Role | Font | Weights |
|------|------|---------|
| Display / headings | Poppins | 600, 700, 800 |
| Body / UI | Inter | 400, 500, 600, 700 |

**Google Fonts:** Inter + Poppins

### Scale

| Level | Size |
|-------|------|
| xs | 0.82rem |
| sm | 0.88rem |
| base | 1rem |
| lg | 1.04–1.24rem (fluid) |
| xl | 1.5–2.3rem (fluid) |
| 2xl | 2.1–3.8rem (fluid) |
| hero | 1.85–2.95rem (fluid) |

**Line height:** 1.6 body, 1.3 headings  
**Letter spacing headings:** -0.015em to -0.02em  
**Rule:** Poppins only on logo, h1–h6, card titles. Everything else Inter.

---

## 4. Layout Principles

- **Max container:** 1200px, 1rem horizontal padding
- **Spacing scale (4-based):** 8, 12, 16, 24, 32, 44, 64px
- **Section rhythm:** generous whitespace; avoid dense dashboards
- **Global shell:** sticky glass header → optional demo banner → page content
- **Nav items:** Inicio, Agenda, Mapa de sueños, Blog, Inspiración, Frases, Descubrir

### Page layouts

| Page | Layout |
|------|--------|
| Home | 2-col hero (copy left, photo right) + stats row + ritual cards + dream preview |
| Agenda | Full-width progress bar + 2×2 checklist grid + budget panel + energy slider |
| Mapa de sueños | 2-col: form (~380px) left, spotlight + filters + 3-col dream grid right |
| Blog | Reflection panel + create form + post grid |
| Inspiración | Featured hero article + editorial grid |
| Frases | Large quote card + favorites + phrase grid |
| Descubrir | Quiz steps + result card with destination image |

---

## 5. Depth & Elevation

### Border radius

| Token | Value |
|-------|-------|
| sm | 16px |
| md | 20px |
| lg | 24px |
| pill | 999px |

### Shadows (light)

- sm: `0 10px 26px rgba(15,23,42,0.10)`
- md: `0 16px 44px rgba(15,23,42,0.14)`
- lg: `0 26px 58px rgba(15,23,42,0.18)`
- focus: `0 0 0 3px rgba(59,130,246,0.22)`

### Glassmorphism recipe

- Background: glass-bg token
- backdrop-filter: blur(18px)
- Border: 1px glass-stroke
- Shadow: md on cards, sm on pills

---

## 6. Components

| Component | Spec |
|-----------|------|
| Primary button | CTA gradient, pill radius, white text, shadow md |
| Secondary button | Glass bg, subtle border, dark text |
| Card / shell | Glass, radius lg, stroke, shadow md |
| Progress bar | Light track, gradient fill |
| Badge / pill | Glass soft, xs/sm bold text |
| Input | Radius 16px, semi-transparent bg, blue focus ring |
| Stat pill | Inline metric with label |
| Dream card | 4:3 photo, title overlay, priority + status badges |
| Demo banner | Dashed border, soft blue bg, info icon |

---

## 7. Do's and Don'ts

### Do

- Use glass surfaces on gradient backgrounds
- Show travel photography (Unsplash quality) in heroes and dream cards
- Celebrate progress (49% checklist, savings bar, countdown)
- Keep copy in Spanish, warm tone
- Design empty states for no dreams / no posts
- Support light + dark theme via token swap

### Don't

- Lilac/pink legacy palette or Quicksand font
- Floating heart decorations
- Gradient text on every heading
- Generic AI template look
- Overcrowded layouts without breathing room
- Design login flows (out of scope for this mockup phase)

---

## 8. Responsive Behavior

| Breakpoint | Behavior |
|------------|----------|
| Desktop | 1440px primary mockup target |
| Tablet | 2-col grids collapse thoughtfully |
| Mobile 390px | Hamburger nav, stacked hero, single-col checklist |

- Touch targets min 44px on mobile
- Header nav → hamburger below ~768px
- Dream grid: 3 → 2 → 1 columns
- Respect prefers-reduced-motion

---

## 9. Screens & Demo Content

**Users:** Laura García + Mateo Ruiz  
**Trip:** Kyoto, Japan · Aug 15–28, 2026 · 14 days  
**Checklist:** 17/35 done (49%)  
**Budget:** €4,200 total · €2,450 saved  
**Energy slider:** 72%  
**Dream destinations (8):** Kyoto (in progress), Santorini, Patagonia, Bali, Lisbon (achieved), Iceland, Marrakech, New Zealand  
**Blog posts:** 6 (Kyoto-focused)  
**Inspiration articles:** 9 editorial cards  
**Quotes:** 15 + favorites  
**Quiz:** 5 questions → suggests Kyoto  

**Existing visual references (in import zip):** Home, Agenda, Mapa de sueños mockups — refine, don't restart from scratch.

---

## 10. Prompt Guide

Use this when starting a prototype in Claude Design:

```
Design all 7 screens for ViajecitosCheck using this DESIGN.md and the reference mockups in the uploaded zip.

Style: modern glassmorphism, brand blue #3B82F6 + purple #8B5CF6 + yellow #FFD60A.
Fonts: Inter (body) + Poppins (headings). Spanish UI copy.

Deliverables:
- Desktop 1440×900 for all 7 pages
- Dark mode variants for Home and Agenda
- Mobile 390×844 for Home and Agenda

Narrative: Laura and Mateo planning Kyoto Aug 2026. Show realistic demo data (49% checklist, €4200 budget, 8 dream destinations).

Improve over existing mockups: clearer typographic hierarchy, consistent 8px spacing, mobile nav, hover/focus states.
```

---

## Technical context (optional)

- Stack: React 19 + Vite + CSS design tokens
- Backend (future): Supabase auth + PostgreSQL + image storage
- Routes: /, /agenda, /mapa-suenos, /blog, /inspiracion, /frases, /descubre
