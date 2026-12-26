<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/logo-light.svg" />
  <img alt="joniec.dev" src="./docs/assets/logo-light.svg" width="280" />
</picture>

<br />

Source code for my personal website and blog: **[joniec.dev](https://joniec.dev)**.

I wanted a fast, low-maintenance site that I don't have to babysit. Everything compiles down to static HTML and CSS with Astro — no database, no CMS, no tracking scripts, no cookie banners, and no client-side JavaScript framework shipped to the browser. Posts live directly in the repository as Markdown files, and contact is just direct links instead of a form with CAPTCHA.

## Design

The visual style leans into Swiss Design and clean technical documentation rather than gradients or heavy animations:

- A focused single-column layout with thin borders and a monochrome palette built around my "J" monogram — pure white in light mode and neutral charcoal (without a blue tint) in dark mode, with slightly softer contrast on body text so longer articles stay comfortable to read.
- Locally hosted Outfit fonts, preloaded and split by character range so there are no requests to Google Fonts and no layout shift on load.
- Small details that keep the interface steady: a reserved scrollbar gutter so the layout never jumps horizontally between short and long pages, simple inline SVG arrows that distinguish internal navigation from external links without an icon library, and a mobile menu aligned directly to the Contact button in the header.

## PWA & Instant Loading

Even if you never install the site as an app, a lightweight Service Worker runs in the background to make regular browsing feel instant:

- **Background shell caching:** As soon as you open any page, the core shell (~440 KB — main pages, styles, icons, and fonts) is quietly cached in the background. Switching between tabs happens straight from local storage with no network delay.
- **Selective offline storage:** Instead of forcing every future blog post and high-res screenshot into a visitor's device storage, articles and their images stay online-only. The main site works offline, while opening an article without a connection shows a matching offline fallback screen.
- **Installable app experience:** Can be installed as a standalone app on desktop and mobile, with proper iOS notch/safe-area spacing and automatic title-bar color syncing whenever you switch between light and dark mode.
- **Non-disruptive updates:** New deployments download silently in the background, and if you currently have an article open, the page waits instead of reloading mid-read.

## Under the Hood

- **Minimal JavaScript:** Interactive UI — theme switching, the mobile menu, and hiding the header when scrolling on short landscape screens — runs on roughly 200 lines of plain inline JavaScript.
- **Flicker-free dark mode:** Theme preference is resolved before first paint so the page never flashes white at night. System theme detection works automatically on your first visit, with a simple two-state toggle in the header for manual overrides.
- **Reader Mode & full-text RSS:** Markdown posts are validated and optimized at build time (including automatic WebP images) and transformed so tables, task lists, footnotes, and GitHub project cards display cleanly in browser Reader Modes as well as RSS readers. The RSS feed ships full article content rather than short summaries.
- **Search, AI & security:** Includes linked Schema.org structured data, an automatically generated `llms.txt` summary and XML sitemap, plus strict security and cache headers configured for Cloudflare Pages.

## Stack

- **Framework:** [Astro 5](https://astro.build/) (static output)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) + Typography plugin
- **PWA:** [`@vite-pwa/astro`](https://vite-pwa-org.netlify.app/frameworks/astro) (Workbox)
- **Feeds & SEO:** `@astrojs/rss`, `@astrojs/sitemap`, build-time `llms.txt`
- **Tooling & Hosting:** TypeScript, Node.js 22 LTS, Cloudflare Pages

## Project Structure

```text
├── docs/                  # Markdown style guide & reference assets
├── public/                # Local fonts, icons, manifests, robots.txt, Cloudflare headers & redirects
├── src/
│   ├── assets/blog/       # Source images converted to WebP at build time
│   ├── components/        # Header, Footer, Logo, ProjectCard, Arrow
│   ├── content/blog/      # Markdown blog posts
│   ├── layouts/           # BaseLayout (meta tags, structured data, theme & SW setup)
│   ├── pages/             # Routes + build-time rss.xml.ts and llms.txt.ts
│   ├── styles/            # Font rules, theme variables, prose & task-list styles
│   └── content.config.ts  # Content collection loader & schema
└── astro.config.mjs       # Astro, PWA, syntax highlighting, and Markdown pipeline config
```

## Running Locally

Requires **Node.js 22**.

```bash
npm install
npm run dev       # Local dev server at http://localhost:4321
npm run check     # Astro + TypeScript checks
npm run build     # Production build into dist/
npm run preview   # Preview production build locally
```

## License

The source code and layout of this website are licensed under the MIT License, while all written content, personal information, photographs, and branding assets remain © Jakub Joniec — all rights reserved. See [LICENSE](./LICENSE) for full details.
