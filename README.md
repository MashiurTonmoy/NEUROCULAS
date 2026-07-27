# Neuroculas — Next.js Website

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## What changed vs. the original HTML

- **Header** — desktop and mobile now share the same three-dot (⋮) menu (MUI `MoreVert` icon)
  that opens all nav links in a dropdown, instead of always-open tab links.
- **Hero** — "Active Users / Uptime" stat cards and the "Systems synced" badge were replaced
  with a classic orbiting-rings animation (pure CSS keyframes + a MUI `Hub` icon core).
- **Products** — added E-commerce Websites, Business Websites, Custom Websites, and Backend
  Services alongside the original four products (8 cards total).
- **Pricing** — main plan is now $45/month. A second "Full System" card was added for
  custom/full-system builds where pricing is discussed directly.
- **Certificates** — your uploaded C#.NET certificate image is shown in
  `/public/assets/certificate-csharp.jpg`, displayed in an organized certificate card.
- **Founder** — photo removed; section is now a single, minimal column.
- **About** — added a classic emblem/crest-style logo mark (gold rings + monogram) next to
  the copy.
- **Contact** — the form was removed; only WhatsApp / Call / Email contact cards remain.
- **Footer** — bottom social row is GitHub, WhatsApp (message), and Call — mail icon swapped
  for a call icon.
- **Icons** — all icons across the site now use `@mui/icons-material` components instead of
  inline SVGs.
- The `<Head>` block in `pages/index.js` is kept exactly as provided. Font `<link>` tags
  needed for styling were moved to `pages/_document.js` so the page's own `<Head>` stays
  untouched.

## Structure

```
components/   Header, Hero, Products, Features, Pricing, Certificates,
              Founder, About, Contact, Footer, WhatsAppFloat
pages/        _app.js, _document.js, index.js
public/assets/certificate-csharp.jpg
styles/globals.css
```
