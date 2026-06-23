# Implementation Plan — Optimizations, Roots Image Fix, SEO, & Favicon Updates

This plan details the updates to optimize website speed, fix the Roots section image layout, align text content, metadata, and JSON-LD schemas with targeted search keywords, and set up a custom "MG" favicon/manifest branding for the **Madhurjya Gogoi** personal brand website.

---

## User Review Required

> [!IMPORTANT]
> **Performance, Visual, SEO, and Branding Enhancements**:
> 1. **Performance**: We are reducing backdrop filters and box shadows, implementing image lazy loading, event delegation, and touch-hover limits to make the page load and scroll smoothly.
> 2. **Visuals (Roots Section)**: We are setting the image in the "Rooted in Dibrugarh, Assam" section to `object-fit: contain` inside a padded frame with a dark background to show the full photo clearly without aggressive cropping.
> 3. **SEO Updates**: We are updating title/meta tags, subheadings, inserting a new visible "Who is Madhurjya Gogoi?" section, updating card copy, replacing generic link anchors with descriptive ones, and rewriting JSON-LD schemas and FAQ blocks to match exactly.
> 4. **Branding (Favicon & Manifest)**: We are adding a new SVG favicon (`favicon.svg`) and a web app manifest (`site.webmanifest`) to set custom browser tab icons and themed accent colors.

---

## Proposed Changes

We will modify/create the following files:
1. `[NEW] favicon.svg` — Custom SVG favicon containing the premium "MG" design.
2. `[NEW] site.webmanifest` — Standard web manifest file specifying site icons, names, and theme colors.
3. `[MODIFY] index.html` — Update page title, meta description, and keywords; insert favicon/manifest `<link>` headers; replace hero headings and descriptions; insert the new "Who is Madhurjya Gogoi?" intro section; update venture cards (text, link anchors, image optimization attributes); update image alt attributes; modify the FAQ section markup and canonical mappings; and update JSON-LD schema blocks (Person and FAQPage).
4. `[MODIFY] style.css` — Lower backdrop blur and shadow dimensions, disable hover effects on mobile, expand the roots visual column grid, implement the padded containment frame for the roots image, and define classes for the new SEO intro section.
5. `[MODIFY] main.js` — Simplify IntersectionObserver triggers, implement event delegation on the gallery grid for lightbox triggers, and execute scripts safely on DOMContentLoaded.
6. `[MODIFY] design.md` — Align design spec rules for optimized glassmorphism, roots visual frame styling, updated SEO keywords/target schemas, and branding specifications.

---

### Component-Level Breakdown

---

#### [NEW] [favicon.svg](file:///c:/Users/chitr/Downloads/my%20websites/madhrujya%20gogoi/favicon.svg)
*   Create a 512x512 SVG with deep green (`#1F332B`) rounded background, gold (`#B8A35B`) border ring, and bold serif `"MG"` text in ivory (`#F6F1E7`).

---

#### [NEW] [site.webmanifest](file:///c:/Users/chitr/Downloads/my%20websites/madhrujya%20gogoi/site.webmanifest)
*   Deploy JSON configuration linking to `/favicon.svg`, setting `theme_color` to `#1F332B` and `background_color` to `#F6F1E7`.

---

#### [MODIFY] [index.html](file:///c:/Users/chitr/Downloads/my%20websites/madhrujya%20gogoi/index.html)

*   **SEO Meta Headers & Favicon links**:
    *   Title: `Madhurjya Gogoi | White House Homestay Founder & NE Healthcare Chairman`
    *   Meta Description: `Official website of Madhurjya Gogoi, entrepreneur from Dibrugarh, Assam, founder of The White House Homestay and Chairman & Director of Northeast Healthcare & Hospitals.`
    *   Meta Keywords: `Madhurjya Gogoi, who is Madhurjya Gogoi, Madhurjya Gogoi Dibrugarh, Madhurjya Gogoi Assam, White House Homestay owner, White House Homestay founder, The White House Homestay Dibrugarh owner, NE Healthcare owner, Northeast Healthcare and Hospitals owner, Northeast Healthcare Chairman, NE Healthcare Dibrugarh, Gogoi and Co owner, NE Tea Garden owner, Assam entrepreneur, Dibrugarh entrepreneur`
    *   Headers: Add links for `favicon.svg` and `site.webmanifest` and theme color meta tags. Remove any old duplicates.
*   **Hero Section**:
    *   H1 stays: `Madhurjya Gogoi`
    *   Hero Subheading: `Founder of The White House Homestay and Chairman & Director of Northeast Healthcare & Hospitals, Madhurjya Gogoi is an entrepreneur from Dibrugarh, Assam.`
    *   Hero Paragraph: `Madhurjya Gogoi is an entrepreneur based in Dibrugarh, Assam. He is known for his association with The White House Homestay, Northeast Healthcare & Hospitals, and regional business interests connected with Gogoi and Co / NE Tea Garden.`
    *   Hero Image: Set `alt="Madhurjya Gogoi entrepreneur from Dibrugarh Assam"`, `fetchpriority="high"`, `decoding="async"`, `width="800"`, `height="1000"`.
*   **[NEW SECTION] SEO Intro Section**:
    *   Insert a visible, premium section directly after the Hero section (`id="seo-intro"`):
        *   Heading: `Who is Madhurjya Gogoi?`
        *   Content paragraph: `Madhurjya Gogoi is an entrepreneur from Dibrugarh, Assam, associated with hospitality, healthcare and tea-sector ventures. He is the founder of The White House Homestay and is associated with Northeast Healthcare & Hospitals as Chairman & Director. His work connects local business growth with Dibrugarh’s hospitality, healthcare and tea-linked economy.`
*   **About Section**:
    *   Profile Image: Set `alt="Madhurjya Gogoi founder of The White House Homestay"`, `loading="lazy"`, `decoding="async"`, `width="800"`, `height="1000"`.
*   **Venture Cards**:
    *   Venture 1 (White House Homestay):
        *   Role: `Founder`
        *   Description: `Madhurjya Gogoi is associated as the founder of The White House Homestay, a government registered homestay in Dibrugarh focused on cozy stays, guest comfort and hospitality service.`
        *   Link Anchor: `Visit The White House Homestay Website`
        *   Image: Set `alt="The White House Homestay Dibrugarh founded by Madhurjya Gogoi"`, `loading="lazy"`, `decoding="async"`, `width="800"`, `height="500"`.
    *   Venture 2 (Northeast Healthcare & Hospitals):
        *   Role: `Chairman & Director`
        *   Description: `Madhurjya Gogoi is associated with Northeast Healthcare & Hospitals, Dibrugarh as Chairman & Director. Many people search for NE Healthcare owner or Northeast Healthcare and Hospitals owner, and this website provides the official profile information around his role.`
        *   Link Anchor: `Visit Northeast Healthcare & Hospitals Website`
        *   Image: Set `alt="Northeast Healthcare and Hospitals Dibrugarh associated with Madhurjya Gogoi"`, `loading="lazy"`, `decoding="async"`, `width="800"`, `height="500"`.
    *   Venture 3 (Gogoi and Co / NE Tea Garden):
        *   Role: `Owner / Associated Venture`
        *   Description: `Madhurjya Gogoi is also associated with Gogoi and Co / NE Tea Garden, connected to Assam’s tea-sector business ecosystem. Details can be updated after client confirmation.`
*   **Roots Section**:
    *   Roots Image: Set `alt="Madhurjya Gogoi business owner from Dibrugarh"`, `loading="lazy"`, `decoding="async"`, `width="800"`, `height="600"`.
*   **FAQ Accordion Section**:
    *   Update accordion list to map exactly to the 8 user-provided FAQs.
*   **JSON-LD Schema Blocks**:
    *   Update `Person` schema:
        *   Add `alternateName`: `["Madhurjya Gogoi Dibrugarh", "Madhurjya Gogoi Assam", "White House Homestay Founder", "Northeast Healthcare Chairman"]`.
        *   Add `jobTitle`: `Entrepreneur`.
        *   Add `description`: `Madhurjya Gogoi is an entrepreneur from Dibrugarh, Assam, associated with The White House Homestay, Northeast Healthcare & Hospitals, and Gogoi and Co / NE Tea Garden.`
        *   Add `knowsAbout`: `["Hospitality", "Healthcare", "Tea Sector", "Business Development", "Entrepreneurship in Assam", "Dibrugarh Business"]`.
    *   Update `FAQPage` schema to map exactly to the 8 visible FAQs.

---

#### [MODIFY] [style.css](file:///c:/Users/chitr/Downloads/my%20websites/madhrujya%20gogoi/style.css)

*   **Optimizations**:
    *   Reduce default backdrop blur: `--glass-blur: blur(10px);`.
    *   Soften default card shadow: `--glass-shadow: 0 12px 32px rgba(31, 51, 43, 0.10);`.
    *   Remove backdrop-filters from stats cards, timeline contents, small buttons, and lightbox elements. Keep it only on navbar, hero, venture cards, FAQ accordion items, and contact panels.
    *   Disable backdrop-filter on full-width header (`.main-header`), and target it inside `.header-container`.
    *   Add `@media (hover: none)` overrides to disable touchscreen hover shifts.
*   **SEO Intro Section Layout**:
    *   Add styling for `.seo-intro-section` and its container, creating a premium glass container card with warm text and appropriate typography spacing.
*   **Roots Image Frame**:
    *   Increase visual column width by changing `.roots-grid` to `1fr 1fr`.
    *   Redesign `.roots-portrait-frame` with transparency and padding:
        *   `background: rgba(255, 255, 255, 0.04);`
        *   `border: 1px solid rgba(255, 255, 255, 0.08);`
        *   `padding: 24px;`
        *   `aspect-ratio: 1.15;`
    *   Update `.roots-portrait-frame img` to use:
        *   `width: 100%; height: 100%;`
        *   `object-fit: contain; object-position: center;`
        *   `border-radius: 20px;` (smaller radius inside the frame).

---

#### [MODIFY] [main.js](file:///c:/Users/chitr/Downloads/my%20websites/madhrujya%20gogoi/main.js)

*   **Animation Refinements**:
    *   Update transition properties on `.reveal-up` to a lightweight `translateY(16px)` transformation with `0.5s ease` transition timings.
*   **Event Delegation**:
    *   In `initGalleryLightbox()`, use single-parent event delegation on `.gallery-grid` for gallery clicks.

---

#### [MODIFY] [design.md](file:///c:/Users/chitr/Downloads/my%20websites/madhrujya%20gogoi/design.md)

*   Update shadow, glassmorphism, roots framing, and SEO guidelines for single-source-of-truth alignment.

---

## Verification Plan

### Automated Tests
*   Validate HTML syntax and verify that there are no console errors or broken links.

### Manual Verification
*   **SEO & Favicon Inspection**: Use browser devtools to verify favicon link resolving, site manifests, page title, meta descriptions, alt attributes, and schema code blocks.
*   **Image Fit Check**: Verify the Roots section image shows the full profile of Madhurjya Gogoi without zooming or cutting off heads/limbs, sitting in a premium padded frame.
*   **Scroll & Mobile Audit**: Ensure touch gestures operate cleanly and desktop scrolls show zero stuttering.
