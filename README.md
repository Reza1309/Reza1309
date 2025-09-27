# Flying Tumbleweed — Website

Affordable luxury, crafted with love. This repository contains a fully responsive marketing website for Flying Tumbleweed, a Palestinian soft drink company with global distribution.

## What's Included
- Conversion-optimized landing page with 15 sections
- Products catalogue and product detail template
- Blog index and sample post
- Structured information page (shipping, sourcing, FAQs)
- Lightweight interactivity (cart count, newsletter, carousel, product loading)

## Quick Start
Serve the site with any static server:

```bash
# Python
python3 -m http.server 8000
# Or Node (if installed)
npx serve .
```
Then open `http://localhost:8000/`.

## Structure
```
/workspace
├─ index.html            # Landing page (15 sections)
├─ products.html         # Catalogue
├─ product.html          # Product detail (populated via ?sku=)
├─ info.html             # Information page
├─ blog.html             # Blog index
├─ blog-post.html        # Sample blog post
├─ assets/
│  ├─ css/style.css      # Brand system + components
│  ├─ js/main.js         # Interactivity & product data
│  └─ img/logo.svg       # Brand mark
└─ README.md
```

## Landing Page Sections
1) Hero  2) Value Proposition  3) Featured Product  4) Catalogue CTA Strip  5) About the Team  6) Testimonials  7) Global Distribution Map  8) Product Grid  9) Why Choose Us  10) Promo Banner  11) Blog Highlights  12) Sustainability & Care  13) Newsletter CTA  14) Social Proof  15) Footer

## Customization
- Brand colors: edit CSS variables in `assets/css/style.css` under `:root` (dominant orange).
- Hero gradient: `.hero { background: linear-gradient(...); }`
- Buttons: `.btn-primary` and `.btn-white` for orange/white styles.
- Sections: each block is wrapped in a `.section` with its own class.

## Products
- Catalogue cards: update `products.html` and the "Popular Picks" in `index.html`.
- Product details: `product.html` is populated by `assets/js/main.js` from the `productData` map using `?sku=`.
- Add a new product: add a card in the grid(s) and extend `productData` with `{ name, price, desc, theme }`.

## Interactivity
- Cart: simple localStorage counter; buttons with `.add-to-cart` update `#cart-count`.
- Newsletter: client-side email validation with status messaging.
- Testimonials: prev/next buttons scroll the carousel.
- Map: animated distribution dots.

## Accessibility & Performance
- Semantic landmarks, labeled sections, focus-visible outlines.
- Reduced motion support via `prefers-reduced-motion`.
- Images as CSS art/SVG for fast loads.

## Deployment
Any static hosting works (Netlify, Vercel, GitHub Pages, S3). Ensure paths remain rooted at `/`.