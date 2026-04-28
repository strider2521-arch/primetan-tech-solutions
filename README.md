# PRIMETAN Tech Solutions

> **Managed IT + Web Development for UK Businesses**
> Premium IT services, web development, and digital growth for ambitious UK businesses.

## 🚀 Quick Deploy

### Deploy to Cloudflare Pages

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build and deploy
npm run build
wrangler pages deploy dist --project-name=primetan-tech-solutions

# Or deploy with custom domain
wrangler pages deploy dist --project-name=primetan-tech-solutions --branch production
```

### Deploy to Vercel

**Option 1: Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Option 2: Vercel Dashboard**
1. Push to GitHub/GitLab/Bitbucket
2. Import repo in [Vercel](https://vercel.com/new)
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy!

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **Animation:** Motion (Framer Motion)
- **Routing:** React Router 7
- **Icons:** Lucide React
- **SEO:** React Helmet Async

## 🏗️ Project Structure

```
primetan-tech-solutions/
├── public/              # Static assets
│   ├── _headers        # Cloudflare Pages headers
│   ├── _redirects      # Cloudflare Pages redirects
│   ├── robots.txt      # SEO
│   └── sitemap.xml     # SEO
├── src/
│   ├── components/     # React components
│   ├── App.tsx         # Root app with routing
│   ├── constants.tsx   # Business data & content
│   ├── index.css       # Global styles
│   └── main.tsx        # Entry point
├── index.html          # HTML template
├── vercel.json         # Vercel config
├── wrangler.toml       # Cloudflare Pages config
└── vite.config.ts      # Vite config
```

## 🌐 Features

- **Responsive Design** — Mobile-first, works on all devices
- **SEO Optimised** — Structured data, meta tags, sitemap
- **Performance** — Code splitting, lazy loading, optimised builds
- **Accessibility** — ARIA labels, keyboard navigation, screen reader support
- **Security** — Security headers, CSP, HTTPS enforcement
- **Analytics Ready** — Easy to add GA4, Plausible, or Fathom

## 📄 License

Private — All rights reserved. PRIMETAN Tech Solutions © 2024
