# ODILIA STYLE Luxury E-commerce Website

Production-ready starter for a Europe-focused women’s fashion brand.

## Includes
- Next.js 15 + React + TypeScript + Tailwind CSS + Framer Motion frontend
- Node.js + Express + MongoDB backend
- JWT auth routes plus Google/Facebook OAuth placeholders
- Product, shop, category, cart, checkout, account, legal and contact route scaffolds
- EUR default, VAT-ready order model, GDPR/cookie-ready UX placeholders
- Uploaded ODILIA STYLE logo integrated in header, footer, favicon and newsletter
- Luxury color system: Champagne Gold, Ivory, Soft Rose, Charcoal, Luxury Cream, Sage, Taupe

## Run locally
```bash
cd odilia-style
npm install
npm --prefix frontend install
npm --prefix backend install
cp backend/.env.example backend/.env
npm run dev
```

Frontend: http://localhost:3000  
Backend: http://localhost:4000/health

## Deploy
- Frontend: Vercel
- Backend: Render/Railway/Fly.io or Vercel serverless after adapting Express
- Database: MongoDB Atlas
- Payments: Stripe + PayPal production keys

## Next production steps
1. Replace Unsplash placeholder campaign photos with owned/licensed ODILIA STYLE images.
2. Add real product database seed data and inventory.
3. Connect Google/Facebook OAuth credentials.
4. Connect Stripe, PayPal, Apple Pay, Google Pay production accounts.
5. Add GDPR cookie consent provider and privacy policy text reviewed for Europe.
6. Add real Instagram API token and Google Maps embed.
