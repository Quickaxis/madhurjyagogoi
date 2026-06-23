# Design Specification — Madhurjya Gogoi Personal Brand Website
**Single Source of Truth (SSOT)**

This document defines the visual identity, typography system, color tokens, page structure, and SEO specifications for the personal brand website of **Madhurjya Gogoi**.

---

## 1. Brand Identity & Positioning

Madhurjya Gogoi is a prominent entrepreneur based in Dibrugarh, Assam. His work spans multiple key regional sectors including hospitality (The White House Homestay), healthcare (Northeast Healthcare & Hospitals), and tea-sector ventures (Gogoi and Co / NE Tea Garden). The digital presence must reflect:
*   **Aesthetics**: Soft luxury editorial, clean, space-heavy, and founder-led (not commercial, medical, or booking-oriented).
*   **Tone**: Trustworthy, premium, calm, and professional.
*   **SEO Relevance**: High keyword alignment to rank for searches of his name, location, and key executive roles.

---

## 2. Color Palette (Design Tokens)

The color palette features warm, organic tones reflecting Upper Assam's heritage, balanced by a dark forest green and a premium muted gold accent.

```css
:root {
  /* Backgrounds & Canvas */
  --color-ivory: #F6F1E7;       /* Main canvas background */
  --color-forest: #1F332B;      /* Deep green for dark sections & structural elements */
  --color-sage: #C8D0B3;        /* Soft green accent for background offsets & badges */
  --color-beige: #E8DDC8;       /* Warm secondary canvas / section backgrounds */
  --color-white-card: #FFFDF8;  /* High-contrast off-white for glass-like container panels */

  /* Typography Colors */
  --color-text-charcoal: #141414; /* Primary high-contrast readability text */
  --color-text-muted: #4A524D;    /* Muted charcoal for descriptions & labels */
  --color-text-white: #FFFDF8;    /* Text color on forest green sections */

  /* Accents */
  --color-gold: #B8A35B;        /* Muted gold for decorations, borders, & select CTAs */

  /* Glassmorphism & Rounded Corners Variables */
  --radius-sm: 14px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --radius-xl: 36px;
  --radius-xxl: 48px;
  --glass-bg: rgba(255, 253, 248, 0.58);
  --glass-bg-strong: rgba(255, 253, 248, 0.72);
  --glass-border: rgba(255, 255, 255, 0.55);
  --glass-dark: rgba(31, 51, 43, 0.55);
  --glass-shadow: 0 12px 32px rgba(31, 51, 43, 0.10); /* Softened default shadow */
  --glass-blur: blur(10px); /* Lower default blur */
}
```

---

## 3. Typography & Typesetting

We use a high-contrast pairing of an elegant serif font and a clean, legible sans-serif font.

*   **Heading Font**: `Playfair Display` or `Cormorant Garamond` (Elegant Serif)
*   **Body Font**: `Inter` or `Manrope` (Clean Sans-Serif)
*   **Accent Font**: The Serif font in *italic* is reserved for editorial callouts, select subheadings, or emphasis words.

### Typography Scale

| Role | Font Family | Size (Fluid Clamp scale) | Weight | Line Height | Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Name (H1)** | Playfair Display | `clamp(3rem, 12vw, 7rem)` | 700 (Bold) | 1.05 | TitleCase |
| **Section Title (H2)** | Playfair Display | `clamp(2rem, 4.5vw, 3.5rem)` | 600 (Medium) | 1.2 | TitleCase |
| **Card Heading (H3)** | Playfair Display | `clamp(1.25rem, 3vw, 1.75rem)` | 600 (Medium) | 1.3 | Sentence |
| **Body text** | Inter / Manrope | `clamp(1rem, 3.8vw, 1.15rem)` | 400 (Regular) | 1.7 | Sentence |
| **Eyebrow Label** | Inter / Manrope | `clamp(0.75rem, 2vw, 0.875rem)` | 600 (SemiBold) | 1.4 | UPPERCASE |

---

## 4. Visual Assets Specification

We use real photographic assets of Madhurjya Gogoi and his ventures from the local `photos/` folder. All images are styled with premium rounded corners and sit inside glassmorphism frames with soft shadows:

*   **Hero Portrait**: `photos/madhurjya1.jpg`
    *   *Alt*: `Madhurjya Gogoi entrepreneur from Dibrugarh Assam`
    *   *Styling*: 42px border-radius, desktop min-height: 560px, mobile height: 420px min.
*   **About Profile Photo**: `photos/madhurjya2.jpg`
    *   *Alt*: `Madhurjya Gogoi founder profile`
    *   *Styling*: 36px border-radius, desktop height: 520px, mobile height: 380px.
*   **Dibrugarh Roots / Work Moment**: `photos/madhurjyawork.jpg`
    *   *Alt*: `Madhurjya Gogoi professional work moment`
    *   *Styling*: 36px border-radius, 16/10 aspect-ratio.
*   **The White House Homestay Card**: `photos/whitehousehomestay.jpg`
    *   *Alt*: `The White House Homestay Dibrugarh`
    *   *Styling*: 26px height (desktop 260px / mobile 240px), rounded inside card.
*   **Northeast Healthcare Card**: `photos/nehealthcare&hospitals.jpg`
    *   *Alt*: `Northeast Healthcare and Hospitals Dibrugarh`
    *   *Styling*: 26px height (desktop 260px / mobile 240px), rounded inside card.
*   **Venture 3 (Gogoi and Co / NE Tea Garden)**: Remains a stylized CSS placeholder (`.image-placeholder`) as no image is currently provided for this venture.
*   **Gallery Grid**: Uses all 5 available images mapping to the respective gallery nodes, and opens the original image files directly in the lightbox with caption displays.
*   **Open Graph / Twitter Card Image**: Uses `photos/madhurjya1.jpg` for clean, professional social preview cards.

---

## 5. Page Structure & Hierarchy

The website must be implemented as a responsive, semantic single-page layout divided into the following sections:
1.  **Header**: Pinned minimalist menu with blurred backdrop. Logo: `Madhurjya Gogoi`. Menu: `About, Ventures, Journey, Dibrugarh, FAQ, Contact`. CTA: `Connect`.
2.  **Hero**: Central statement of positioning with the only `<h1>` tag: `Madhurjya Gogoi`. Left column has typography copy, right column holds the large portrait placeholder.
3.  **Intro / Founder Profile**: Asymmetric editorial layout with stats cards highlighting regional presence.
4.  **Ventures**: 3 cards (The White House Homestay, Northeast Healthcare & Hospitals, Gogoi and Co / NE Tea Garden).
5.  **About**: Rich narrative about his entrepreneurial roots in Upper Assam.
6.  **Journey Timeline**: Step-by-step display of milestones.
7.  **Dibrugarh Roots**: Sage green background section with huge editorial typography showing cultural/economic alignment.
8.  **Editorial Gallery**: Visual grid of 5 image placeholders displaying structural balance.
9.  **SEO FAQ Accordion**: Interactive questions matching targeting parameters.
10. **Contact**: Form compiling communication strings into a single direct WhatsApp link redirect.
11. **Footer**: Clean footer containing navigation, canonicals, copyright, and active social handles.

---

## 6. SEO & Schema Rules

To ensure maximum organic performance on targeted local search queries, the codebase must enforce:
*   **Title Tag**: `Madhurjya Gogoi | White House Homestay Founder & NE Healthcare Chairman`
*   **Meta Description**: `Official website of Madhurjya Gogoi, entrepreneur from Dibrugarh, Assam, founder of The White House Homestay and Chairman & Director of Northeast Healthcare & Hospitals.`
*   **H1 Constraint**: Exactly one `<h1>` tag on the page: `"Madhurjya Gogoi"`.
*   **Canonical Tag**: `<link rel="canonical" href="https://madhurjyagogoi.com/">`
*   **JSON-LD schemas**:
    *   `Person` schema for Madhurjya Gogoi (address, worksFor, image placeholders, links).
    *   `Organization` schema for The White House Homestay.
    *   `Organization` schema for Northeast Healthcare & Hospitals.
    *   `FAQPage` schema matching the 6 accordion FAQs exactly.
*   **Robots.txt & Sitemap.xml**: Deployed to ensure seamless crawler discovery.
