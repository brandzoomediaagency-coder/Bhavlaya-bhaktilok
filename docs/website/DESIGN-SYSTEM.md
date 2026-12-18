# BhaktiNagari — Website Design System

Source of truth for the brand: the BhaktiNagari brand guide and logo files in the Android repository
(`Bhavlaya-android-app/docs/brand/` and `assets/brand/bhaktinagari/`). The website reuses those
files so web and app look the same. Logo files are copied into `public/brand/`.

## 1. Colour

### Brand palette (exact values, `--color-brand-*`)

| Token | Hex | Name | Use |
|---|---|---|---|
| `brand-temple` | `#39251F` | Temple Brown | Headings, primary dark surfaces, app bar |
| `brand-ivory` | `#FFF8ED` | Warm Ivory | Page background |
| `brand-cream` | `#F5EBDD` | Soft Cream | Tinted panels, highlights |
| `brand-gold` | `#B58B55` | Antique Gold | Ornaments, borders, rules, logo accents |
| `brand-saffron` | `#C7804B` | Muted Saffron | Diya flame, icons, fills, large text |
| `brand-sage` | `#435B50` | Deep Sage | Calm accents, Panchang, success |
| `brand-text` | `#292722` | Primary Text | Body text |
| `brand-muted` | `#777269` | Secondary Text | Captions on white/ivory (large or non-essential) |
| `brand-divider` | `#EAE5DC` | Divider | Hairlines, card borders |
| — | `#FFFFFF` | White | Card surface where contrast is needed |

### Working tokens (what components use)

Existing components were written against `saffron`, `gold`, `maroon`, `charcoal`, `stone`, `ivory`,
`cream`. Rather than rewrite ~2,500 class names, these names now point at BhaktiNagari tones. Any
token used for **small text** meets WCAG AA (4.5:1) on both Warm Ivory and white:

| Token | Hex | Contrast on ivory | Notes |
|---|---|---|---|
| `maroon` | `#39251F` | 13.7:1 | = Temple Brown |
| `charcoal` | `#292722` | 14.1:1 | = Primary Text |
| `saffron` | `#9B5624` | 5.3:1 | Deep tone of Muted Saffron for links, buttons, accent text. White text on it: 5.6:1 |
| `saffron-light` | `#C7804B` | 3.0:1 | = Muted Saffron. Icons, fills, ≥ 24px text only |
| `saffron-dark` | `#7A4119` | — | Hover/pressed |
| `gold` | `#8A6534` | 5.0:1 | Text tone of Antique Gold |
| `gold-light` | `#B58B55` | 2.9:1 | = Antique Gold. Decorative only |
| `sage` | `#435B50` | 7.0:1 | = Deep Sage |
| `stone` | `#6B665D` | 5.4:1 | Secondary text |
| `stone-light` | `#777269` | 4.5:1 | = Secondary Text |
| `stone-lighter` | `#EAE5DC` | — | = Divider |
| `ivory` | `#FFF8ED` | — | = Warm Ivory |
| `cream` | `#FFFCF7` | — | Card surface (one step lighter than ivory) |
| `soft-cream` | `#F5EBDD` | — | = Soft Cream |

Rule: never put Muted Saffron or Antique Gold small text on a light background. Use `saffron` / `gold`.

## 2. Typography

| Role | Font | Token / class |
|---|---|---|
| UI and body, Hindi and English | **Mukta** (300–700) | `font-sans` (default) |
| Headings, verses, shlokas | **Tiro Devanagari Hindi** (400, italic) | `font-serif` |
| Festive accent (sparingly, e.g. festival hero) | Yatra One — not loaded yet; add only where used | — |

Both loaded through `next/font/google` with `display: swap` and Devanagari + Latin subsets.
Mukta also covers English, so no third family is loaded (Inter was removed). Body line-height 1.7–1.8
for Devanagari; verses (`.text-sanskrit`) line-height 2.

## 3. Logo

| File | Use |
|---|---|
| `public/brand/logo-symbol.svg` | Header/footer emblem on light backgrounds |
| `public/brand/logo-symbol-dark.svg` | Emblem on Temple Brown |
| `public/brand/logo-horizontal.svg`, `-2x.png` | Share images, documents |
| `public/brand/logo-stacked.svg` | Square placements |
| `public/brand/logo-monochrome.svg` | One-colour print |
| `public/brand/wordmark-hi.svg`, `wordmark-en.svg` | Wordmarks alone |
| `public/brand/app-icon-master.svg` → `src/app/icon.svg` | Favicon |
| `public/icons/*.png` | PWA icons, generated from `app-icon-1024.png` (maskable versions have a 10% safe margin on Temple Brown) |

`<BrandLogo />` shows the SVG emblem beside a live-text wordmark (भक्तिनगरी + BhaktiNagari) so the name
stays sharp, translatable and readable by screen readers.

## 4. Shape, spacing, depth

* Radius: cards 12px, buttons 8px, modals 16px, pills full.
* Shadows are soft and warm; prefer a 1px `stone-lighter` border over heavy shadow.
* Spacing follows Tailwind's 4px scale; section rhythm 48–64px desktop, 32–40px mobile.
* Max content width 1280px (`max-w-7xl`); reading pages 768px (`max-w-3xl`).

## 5. Motion

* Only gentle fades and the slow mandala rotation. All animation stops under
  `prefers-reduced-motion: reduce` (in `globals.css`).
* No autoplaying audio, ever.

## 6. Accessibility rules

* Focus ring: 2px `saffron`, offset 2px, on every interactive element.
* Tap targets ≥ 44×44px on mobile.
* Icons next to text are `aria-hidden`; icon-only buttons have `aria-label`.
* Hindi pages declare `lang="hi"`; English blocks inside them get `lang="en"`.

## 7. Change log

* 18 Dec 2026 — BhaktiNagari palette, Mukta + Tiro Devanagari Hindi, shared logo files, new favicon,
  PWA icons, manifest colours and share image.
