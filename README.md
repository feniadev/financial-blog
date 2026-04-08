# FinancialBlog

A modern financial blog built with Next.js 16, Sanity v5, and Tailwind CSS v4. Features Partial Prerendering (PPR), embedded Sanity Studio, dynamic OG images, and full SEO support out of the box.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 16.2.2 | Framework (App Router + PPR) |
| Sanity | 5.20.0 | CMS + embedded Studio |
| Tailwind CSS | 4.2.2 | Styling (CSS-first config) |
| TypeScript | latest | Type safety |

---

## Project Structure

```
app/
├── (main)/               # Public-facing routes (Navbar + Footer)
│   ├── page.tsx          # Homepage with hero + featured posts
│   └── blog/
│       ├── page.tsx      # Blog listing page
│       └── [slug]/
│           ├── page.tsx          # Individual blog post
│           └── opengraph-image.tsx  # Dynamic OG image per post
├── studio/               # Sanity Studio (no Navbar/Footer)
│   └── [[...tool]]/
│       └── page.tsx
├── _components/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── sitemap.ts            # Auto-generated sitemap
├── robots.ts             # robots.txt
└── layout.tsx            # Root layout

lib/sanity/
├── client.ts             # Sanity client
├── queries.ts            # GROQ queries with 'use cache'
└── schemas/
    ├── post.ts
    ├── author.ts
    └── category.ts
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Fill in your Sanity credentials:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Configure Sanity CORS

Go to [sanity.io/manage](https://sanity.io/manage) → your project → **API** → **CORS Origins** and add:

```
http://localhost:3000
```

Check **Allow credentials** and save.

### 4. Run the dev server

```bash
npm run dev
```

- Blog: [http://localhost:3000](http://localhost:3000)
- Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

---

## Content Management

Access the Studio at `/studio` to manage content. Recommended creation order:

1. **Authors** — add writers with name, bio, and photo
2. **Categories** — e.g. Investing, Personal Finance, Markets
3. **Posts** — title, slug, author, category, excerpt, cover image, and body

Published posts appear immediately on `/blog`.

---

## Rendering Strategy

| Route | Strategy | Revalidates |
|-------|----------|-------------|
| `/` | Static (PPR) | Every 1 hour |
| `/blog` | Static (PPR) | Every 1 hour |
| `/blog/[slug]` | Partial Prerender | Every 1 hour |
| `/blog/[slug]/opengraph-image` | Dynamic | On demand |
| `/sitemap.xml` | Dynamic | On demand |
| `/robots.txt` | Static | — |

---

## SEO Features

- `generateMetadata` per post (title, description, Open Graph, Twitter Card)
- Dynamic OG images generated with `next/og`
- Auto-generated `sitemap.xml` from Sanity posts
- Structured `robots.txt`
- Semantic HTML with proper heading hierarchy

---

## Production Build

```bash
npm run build
npm start
```

---

## Deployment

This project works on any platform that supports Node.js. For full PPR support, Vercel is recommended. Other options:

- **Netlify** — supports Next.js App Router
- **Railway** — simple Node.js deployment
- **Render** — free tier available
- **Self-hosted** — run `npm run build && npm start` on any VPS
