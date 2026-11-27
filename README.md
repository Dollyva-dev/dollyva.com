# Dollyva — Official Website (`dollyva.com`)

Marketing and studio showcase website for **Dollyva**, built with Next.js 16 (App Router + Turbopack), React 19, Tailwind CSS v4, Three.js (`@react-three/fiber` + `@react-three/drei`), GSAP, Lenis, and Nodemailer.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your Zoho SMTP credentials for the contact form Server Action:
   ```bash
   cp .env.example .env.local
   ```
   Required variables:
   - `ZOHO_SMTP_HOST` (default: `smtp.zoho.com`)
   - `ZOHO_SMTP_PORT` (default: `465`)
   - `ZOHO_SMTP_USER`
   - `ZOHO_SMTP_PASS`
   - `CONTACT_FORM_TO`

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build optimized production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint across the repository

## Project Structure

- `src/app/` — App Router routes (`/`, `/about`, `/services`, `/portfolio`, `/coming-soon`, `/privacy-policy`, `/terms-and-conditions`), metadata (`robots.ts`, `sitemap.ts`), error boundaries (`error.tsx`, `global-error.tsx`, `not-found.tsx`), and Server Actions (`actions/sendEmail.ts`)
- `src/components/layout/` — `Header`, `Footer`, `LoadingScreen`, `Scene3D`, `Scene3DWrapper`, `SmoothScroll`
- `src/components/sections/` — Page sections (`HeroSection`, `WhatWeDoSection`, `WhyDollyvaSection`, `AboutSection`, `AboutUsSection`, `TeamPhotosSection`, `ServicesSection`, `PortfolioSection`, `ContactSection`)
- `src/components/ui/` — Reusable UI primitives (`AnimatedButton`)
- `src/data/` — Shared content modules (`services.ts`)
- `public/` — Static WebP team/member/backdrop media and brand logo
