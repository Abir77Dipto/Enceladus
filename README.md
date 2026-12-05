# Enceladus

Storefront and lookbook for Enceladus fine leather goods across four collections (`Bags`, `Belt`, `Misc`, and `Wallet`), built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Multi-Angle Product Photography**: Every item across all 34 catalog entries includes multiple verified studio angles (`Three-Quarter View`, `Side Profile`, `Hardware & Grain`, and top zipper pull detail on travel weekenders), with second-angle hover previews in grids and interactive thumbnail switching + zoom lightbox on product pages.
- **Collection Classification Matrix**: Filter and analyze products in real time by category, structural style, leather hide grade (`Full-Grain Cowhide`, `Nappa Leather`, `Saffiano Leather`, `Pull-Up Cowhide`, `Pebbled Cowhide`, `Crazy Horse Leather`, `Shaded Cowhide`, `Suede Leather`), and price tier.
- **Static & GitHub Pages Ready**: Configured with relative Vite asset resolution (`base: './'`) and client-side hash routing (`#/collection?category=Bags`, `#/collection/41`, `#/brochure`) so deep links and page refreshes never 404 on GitHub Pages.
- **Storefront Utilities**: Search overlay, persistent shopping bag, corporate batch estimator, printable lookbook table, and light/dark theme toggle.

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Scripts

- `npm run dev` — Start the Vite development server
- `npm test` — Run unit tests for catalog categorization, pricing, cart totals, and asset integrity
- `npm run lint` — Type-check with TypeScript
- `npm run build` — Build the production bundle into `dist/`

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. In your GitHub repository settings, open **Settings -> Pages** and set **Source** to **GitHub Actions**.
3. The included workflow in `.github/workflows/deploy.yml` runs tests, builds `./dist`, and deploys automatically on every push to `main`.
