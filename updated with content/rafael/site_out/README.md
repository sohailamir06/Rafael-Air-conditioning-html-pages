# Rafael Air Conditioning — Website Redesign

A fresh, fully responsive redesign of rafaelairconditioning.com, built with
plain HTML/CSS/JS — no frameworks, no build step. Open `index.html` in a
browser, or upload the whole folder to any web host.

## Folder Structure

```
rafael-air-conditioning/
├── index.html                 → Home page
├── pages/                     → Every inner page (16 total)
│   ├── who-we-are.html
│   ├── emergency-ac-service.html
│   ├── ac-installation.html
│   ├── ac-repair.html
│   ├── ac-maintenance.html
│   ├── ac-duct-cleaning.html
│   ├── heat-pump-repair.html
│   ├── solar-ac-repair.html
│   ├── dryer-vent-cleaning.html
│   ├── ac-leaking-issues.html
│   ├── ac-blowing-hard-air.html
│   ├── brands.html
│   ├── coupons.html
│   ├── going-green.html
│   ├── contact-us.html
│   └── testimonial.html
└── assets/
    ├── css/
    │   ├── style.css          → Global styles: tokens, layout, components
    │   └── responsive.css     → All breakpoints / media queries
    ├── js/
    │   └── script.js          → Sticky header, menu, animations, forms
    └── images/                → Drop your real photos here (see below)
```

## Design System (assets/css/style.css)

- **Color:** deep navy (`--navy`) + cool cyan (`--teal`) as the "cool relief"
  brand pair, with a Miami-sunset coral (`--coral`) reserved for calls to
  action. All tokens are declared once at the top of `style.css` as CSS
  custom properties — change them there and the whole site updates.
- **Type:** Space Grotesk (headings), Inter (body copy), IBM Plex Mono
  (phone numbers, stats, labels — a nod to a digital thermostat readout).
- **Signature element:** the animated cooling gauge in the homepage hero.

## Images

Every image currently points to a placeholder (`placehold.co`) generated
with a descriptive label, e.g. `AC+Technician+At+Work`. Search each HTML
file for `placehold.co` to find every slot, then swap the `src` for your
own photography or AI-generated images saved into `assets/images/`.

## Editing Content

Every page shares the same header/footer markup by design, so updates like
the phone number, address, or nav links should be made consistently across
files. If you're comfortable with Python, `generate.py` + `build_pages.py`
(not included in the delivered folder, available on request) can
regenerate every page from a single source of truth in seconds.

## Browser Support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge). Graceful
fallbacks are included for reduced-motion preferences and older browsers
that don't support `IntersectionObserver` (animations simply show
immediately instead of on scroll).
