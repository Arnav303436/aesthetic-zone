# Aesthetic Zone — Resale & Thrift Demo

A frontend-only pitch demo for **Aesthetic Zone**, a curated 1-of-1 pre-loved clothing store. Built with **React + TypeScript + Vite + Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `src/data/products.json` — 22 mock 1-of-1 vintage & pre-loved products (prices in ₹, measurements, condition grades `A` / `B` / `Worn-in`)
- `src/context/StoreContext.tsx` — local cart & wishlist state (persisted to `localStorage`)
- `src/components/` — `Navbar`, `MarqueeTicker`, `ProductCard`, `CartDrawer`, `Footer`
- `src/pages/` — `HomePage`, `ShopPage`, `ProductDetailPage`, `SellWithUsPage`, `AboutPage`
- `tailwind.config.js` — reusable design tokens (`bone`, `ink`, `tomato`, `mustard`, `sage`, `Anton`, `Space Grotesk`, `JetBrains Mono`, hard offset `brutal` shadows)
