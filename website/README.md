# Colozent Website

**AI voice agents for every business call.**
The Colozent marketing site — landing, about, pricing, contact, privacy and terms pages.

## Quick start

```bash
# 1. Clone the repository (from the repo root)
git clone https://github.com/colozent/colozent.git
cd colozent/website

# 2. Install dependencies
npm install          # or: bun install

# 3. Run the development server
npm run dev
```

Then open **http://localhost:3000**

## All commands

| Command             | What it does                       |
| ------------------- | ---------------------------------- |
| `npm install`       | Install dependencies               |
| `npm run dev`       | Start dev server on localhost:3000 |
| `npm run build`     | Create a production build          |
| `npm run start`     | Serve the production build         |
| `npm run typecheck` | Check TypeScript for errors        |

Git commands (run from the repo root):

```bash
git pull origin <your-branch>        # get the latest changes
git add -A                           # stage your changes
git commit -m "your message"         # save a snapshot
git push origin <your-branch>        # publish to GitHub
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

## Folder structure

```
website/
├── app/            # pages: home, about, pricing, contact, legal + layout, SEO files
│   └── fonts/      # self-hosted variable font (OFL-1.1)
├── components/
│   ├── landing/    # header, hero, sections, footer
│   ├── seo/        # JSON-LD structured data
│   └── ui/         # shader background primitive
├── content/        # single-source content (FAQs used by UI + schema)
└── public/         # logo, wordmark, favicon, OG image, voice photos
```

## Brand

- Red `#D7141A` · Gold `#FFB800` · Ink `#141011`
- Logo, wordmark, favicon and share image live in `public/`

## SEO — built in

- Keyword-rich titles + descriptions and canonical URL on every page
- `robots.txt` and `sitemap.xml` generated automatically
- Open Graph + Twitter cards with branded share image
- JSON-LD structured data: Organization, WebSite, SoftwareApplication, FAQPage
- Self-hosted font and fully static pages (fast Core Web Vitals)

## SEO — launch checklist (do once the site is live)

1. **Verify the domain in Google Search Console**
   https://search.google.com/search-console — add `colozent.com`, verify ownership,
   then submit the sitemap: `https://www.colozent.com/sitemap.xml`
2. **Target long-tail keywords first**
   e.g. “AI voice agent for small business India”, “multilingual AI calling agent”.
   The FAQ section and its schema already answer these phrases.
3. **Build authority**
   Publish 1–2 blog posts per month and get listed on AI-agent directories
   to earn backlinks.
