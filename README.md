# E26 Media — Creative Web

Modern, responsive agency website for **E26 Media** featuring scroll-driven animations, interactive case study showcases, and service pages.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** GSAP (ScrollTrigger) & Framer Motion
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `src/components/` — UI sections, navigation, case study stack, and service pages
- `src/App.tsx` — Main application layout, routing, and scroll-state coordination

## Technical SEO build

The production build renders the same React page components to route-specific HTML,
then lets the browser mount the existing interactive UI. The canonical manifest in
src/seo.ts drives the sitemap, canonical tags and page metadata. Historical service
paths are only restored when they match a service in the existing source data.
The hosting configuration serves extension-free routes and a real 404 rather
than rewriting unknown URLs to the homepage.

Run npm run build followed by npm run test:seo. Verify clean URLs and redirects
on a Vercel preview before merging. The historical location/industry/knowledge
pages not represented in the current source still require prior source or
Search Console exports before restoration. Do not redirect them in bulk.
