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

## Free voice demo (Sarvam TTS)

The landing page has a **Free demo** section: 5 business scripts
(real estate, doctor appointment, customer support, insurance, hotel booking)
× 8 Indian languages. Customers can play every sample free — no signup.

Audio lives in `public/audio/demo/`:
- `<industry>-<lang>.mp3` — full business script per language
- `greeting-<lang>.mp3` — fallback greeting until scripts exist

Generate real Sarvam samples with your own key (key stays on your machine):

```bash
# 1. put the key in website/.env (gitignored — never commit it)
echo "SARVAM_API_KEY=your-key" > .env

# 2. generate all 40 script clips + 8 greetings
npm run samples:generate

# optional: only some languages
npm run samples:generate -- --only=hi-IN,ta-IN
```

The script reads `SARVAM_API_KEY` from `.env` automatically (or from the
shell if you export it). Commit the generated mp3 files afterwards so the
live site serves them.

Scripts and languages are edited in `content/voice-demo.json` (single source
for the UI, the JSON-LD-free demo player, and the generator).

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
