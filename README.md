# DHAAN TEXTILE — Women's Wholesale Textile Catalog

Production-ready B2B wholesale fabric catalog and WhatsApp inquiry storefront built with **React**, **React Router**, **Vite**, **Tailwind CSS** (`darkMode: 'class'`), and **Lucide React**.

## Routes

- `/` — **Home** (Hero Banner, Featured Wholesale Fabrics, B2B Trust Pillars, Bulk Inquiry Callout)
- `/catalog` — **Wholesale Catalog** (Full searchable & category-filterable inventory, supports `?category=...`)
- `/about` — **About Us** (Brand Heritage, Quality Control, 3-Step Wholesale Ordering Workflow)
- `/inquiry` — **Bulk Inquiry** (Volume Tiers & Pre-formatted WhatsApp Quotation Form)
- `/contact` — **Contact** (Showroom Location, Business Hours, Direct Channels & Inquiry Form)

## Project Structure

```text
dhaan-textile/
├── index.html                        # SEO meta tags, Open Graph, Google Fonts, Dark Mode pre-init
├── vercel.json                       # Vercel SPA route rewrites
├── package.json
├── tailwind.config.js                # Brand colors (#0A1D4E Deep Navy, #C89B3C Metallic Gold), darkMode: 'class'
├── postcss.config.js
├── vite.config.js
├── public/
│   ├── _redirects                    # Netlify SPA route fallback
│   ├── favicon.svg
│   ├── logo-placeholder.svg          # Replace with your DHAAN TEXTILE logo
│   └── images/
│       ├── hero-textiles.jpg
│       └── fabrics/                  # High-resolution fabric swatches & textures
└── src/
    ├── main.jsx
    ├── App.jsx                       # BrowserRouter & Route definitions
    ├── index.css
    ├── config/
    │   └── brand.js                  # Centralized WhatsApp number, showroom details, & logo path
    ├── data/
    │   └── products.js               # Women's wholesale fabric catalog (Silk, Diric, Chiffon, Cotton, Abaya Crepe, Lace)
    ├── hooks/
    │   └── useDarkMode.js            # Light/Dark mode hook persisted to localStorage
    ├── utils/
    │   └── whatsapp.js               # Pre-filled WhatsApp order & inquiry URL builders
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── CatalogPage.jsx
    │   ├── AboutPage.jsx
    │   ├── BulkInquiryPage.jsx
    │   ├── ContactPage.jsx
    │   └── NotFoundPage.jsx
    └── components/
        ├── Layout.jsx
        ├── PageHeader.jsx
        ├── Navbar.jsx
        ├── HeroSection.jsx
        ├── CatalogSection.jsx
        ├── ProductCard.jsx
        ├── ProductQuickViewModal.jsx
        ├── WhyChooseSection.jsx
        ├── AboutAndProcessSection.jsx
        ├── ContactSection.jsx
        ├── Footer.jsx
        └── FloatingWhatsApp.jsx
```

## Quick Customization

1. **WhatsApp Number & Showroom Details:** Edit `src/config/brand.js` and update `whatsappNumber` (digits only, e.g. `'971501234567'`), `whatsappDisplay`, `email`, and `location`.
2. **Brand Logo:** Place your `logo.png` or `logo.svg` in `public/` and update `logoPath` in `src/config/brand.js`.
3. **Products & Pricing:** Edit `src/data/products.js` to adjust fabric codes, GSM, MOQ, tier pricing, or color swatches.

## Local Development & Deployment

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build in dist/
```

Deploy `dist/` to **Vercel** or **Netlify** with build command `npm run build` and output directory `dist`. Both `vercel.json` and `public/_redirects` are already included so direct route refreshes work out of the box.
