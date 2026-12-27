# Colozent

**AI voice agents for every business call.**
Multilingual AI calling platform for inbound support, outbound campaigns, and everyday business conversations. This repository holds the Colozent marketing website.

## Quick start

```bash
# 1. Clone the repository
git clone https://github.com/colozent/colozent.git
cd colozent

# 2. Install dependencies
cd website
npm install          # or: bun install

# 3. Run the development server
npm run dev
```

Then open **http://localhost:3000**

## All commands

Run these inside the `website/` folder:

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm install`       | Install dependencies                  |
| `npm run dev`       | Start dev server on localhost:3000    |
| `npm run build`     | Create a production build             |
| `npm run start`     | Serve the production build            |
| `npm run typecheck` | Check TypeScript for errors           |

Git commands (run from the repo root):

```bash
git pull origin <your-branch>            # get the latest changes
git add -A                               # stage your changes
git commit -m "your message"             # save a snapshot
git push origin <your-branch>            # publish to GitHub
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

## Brand

- Red `#D7141A` · Gold `#FFB800` · Ink `#141011`
- Logo, wordmark, favicon and social image live in `website/public/`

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
