# Ujwal Singh — Portfolio

The source repository for [ujwalsingh.tech](https://ujwalsingh.tech), the personal portfolio of Ujwal Singh: an AI/ML engineering student and developer working across full-stack software, cybersecurity, and digital forensics.

## Highlights

- Responsive, prerendered React Router pages
- Light and dark themes with preference persistence
- Neumorphic interface with Framer Motion transitions
- Featured and complete project views
- Technical skills, education, internship, and credential sections
- Resend-powered contact form with server-side validation
- Per-page titles, descriptions, canonical URLs, Open Graph metadata, and JSON-LD
- Static project blog with category filters, technical case studies, RSS, sitemap, and article structured data
- Vercel Analytics and Speed Insights
- Google Tag Manager integration
- Search-engine sitemap, robots configuration, and llms.txt
- GitHub Actions workflow for IndexNow URL submission

## Technology

| Area | Technology |
|---|---|
| UI | React 18, JSX |
| Routing and build | React Router 7 framework mode, Vite 6 |
| Styling | Tailwind CSS 4, custom CSS tokens, Google Fonts |
| Animation | Framer Motion |
| Icons | Lucide React |
| Contact API | Express locally, Resend, Vercel Functions in production |
| Deployment | Vercel |
| Analytics | Vercel Analytics and Speed Insights, Google Tag Manager |

## Pages

| Route | Purpose |
|---|---|
| `/` | Introduction, primary links, social profiles, and resume access |
| `/about` | Education, working approach, and domain interests |
| `/skills` | Frontend, backend, AI/ML, and security technology stacks |
| `/experience` | Internships, training, professional learning, and credentials |
| `/projects` | Filterable featured-project and complete-project views |
| `/blog` | Project case studies and technology learning notes |
| `/blog/:slug` | Individual blog article |
| `/contact` | Direct profile links and Resend-powered contact form |
| `*` | Accessible not-found page with `noindex` metadata |

Portfolio pages and the published blog routes are prerendered during production builds. Runtime SPA navigation is disabled through `ssr: false`, while static HTML is retained for faster delivery and crawlers.

## Blog

The blog index at `/blog` lists project case studies and technical learning notes, with category filters. Each `/blog/:slug` article includes its own metadata, canonical URL, Open Graph tags, BlogPosting structured data, and visible FAQs where provided. Article pages are prerendered; the blog index and posts are also listed in the sitemap and RSS feed.

Blog content is maintained in `src/data/posts.js`. Each post defines its slug, title, description, dates, category, tags, summary, sections, key takeaways, and FAQ. Posts can also include project links, code examples, and a technology stack. The forensic-image case study includes an interactive React Flow architecture diagram, classification cards, and detailed architecture-layer explanations.

To publish or update an article:

1. Add or edit a post in `src/data/posts.js`, keeping its slug unique and its content technically accurate.
2. Add the post route to `react-router.config.ts` so it receives build-time prerendering.
3. Add or update the article URL in `public/sitemap.xml` and its item in `public/rss.xml`.
4. Run `npm run build` and confirm the generated `build/client/blog/<slug>/index.html` exists.

The post renderer supports optional `classificationSystem`, `architecture` and `architectureEdges`, `architectureLayers`, `codeExamples`, `techStack`, and `projectLinks` fields in addition to the standard article sections. Keep these fields aligned with the article content; architecture node `id`s must be unique and each edge must reference existing node IDs.

## Local development

Requirements:

- Node.js 20 or newer
- npm
- A Resend account and verified sender for contact-form delivery

Install and start the complete local environment:

```bash
npm install
cp /dev/null .env
npm run dev
```

`npm run dev` starts both processes:

- React Router/Vite frontend: `http://localhost:5173`
- Local Express contact API: `http://localhost:3001`

The Vite development server proxies `/api/*` requests to Express. The contact form can be viewed without email credentials, but submissions require the server environment variables described below.

To run only one process:

```bash
npm run dev:web
npm run dev:api
```

## Environment variables

Create `.env` in the repository root. Keep these values server-side and never prefix them with `VITE_`.

| Variable | Required | Description |
|---|---:|---|
| `RESEND_API_KEY` | Yes | API key for sending contact-form email |
| `CONTACT_TO_EMAIL` | Yes | Recipient inbox for portfolio enquiries |
| `RESEND_FROM_EMAIL` | No | Verified sender, for example `Ujwal Singh <portfolio@contact.example.com>` |
| `PORT` | No | Local Express API port; defaults to `3001` |

Example:

```dotenv
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=you@example.com
RESEND_FROM_EMAIL=Ujwal Singh <portfolio@contact.ujwalsingh.tech>
PORT=3001
```

Both `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are required before the API attempts email delivery. `RESEND_FROM_EMAIL` defaults to `Ujwal Singh <portfolio@contact.ujwalsingh.tech>`.

## Contact API

The browser sends `POST /api/contact` with JSON containing `name`, `email`, `subject`, `message`, and a hidden `website` honeypot field.

The server:

- Rejects invalid or oversized payloads
- Trims and validates required fields
- Requires a valid email address
- Requires messages of at least 15 characters
- Removes line breaks from subjects
- Silently accepts honeypot submissions
- Escapes user content in HTML email output
- Returns stable public error codes rather than provider or secret details
- Sets `Cache-Control: no-store`

Implementations:

- `api/contact.js` — Vercel production handler
- `server/dev-server.js` — local Express server
- `server/contact-service.js` — shared validation and Resend delivery
- `src/services/contactService.js` — browser request and user-facing error mapping

Public error codes include `INVALID_PAYLOAD`, `MISSING_FIELDS`, `FIELD_TOO_LONG`, `INVALID_EMAIL`, `MESSAGE_TOO_SHORT`, `EMAIL_NOT_CONFIGURED`, `EMAIL_SEND_FAILED`, and `INTERNAL_ERROR`.

## Build and preview

```bash
npm run build
npm run preview
```

The production build is written to `build/client`. The preview command serves that directory and uses the React Router/Vite build output.

To verify a local production build:

```bash
npx vite preview --outDir build/client --host 0.0.0.0
```

## Deployment

The repository is configured for Vercel:

- `vercel.json` publishes `build/client`
- Vercel serves `api/contact.js` as a serverless function
- Security headers apply to every route
- `X-Frame-Options: DENY` blocks framing
- MIME sniffing is disabled
- A restrictive permissions policy disables camera and microphone access

Configure `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in the Vercel project environment. Configure `RESEND_FROM_EMAIL` only if the domain and sender address are verified with Resend.

## Search and discovery

The repository includes:

- `public/sitemap.xml` — portfolio route URLs
- `public/robots.txt` — crawling rules and sitemap location
- `public/llms.txt` — a concise public description for AI crawlers
- `public/08ce...txt` — the IndexNow key-verification file
- `src/components/SEO.jsx` — client-side title, canonical, and structured-data updates
- `src/root.jsx` — base metadata and Person/WebSite JSON-LD

The `.github/workflows/indexnow.yml` workflow runs on pushes to `main` that affect source, public assets, routing, Vite configuration, or dependencies. It validates the sitemap and IndexNow key file, confirms the key is publicly reachable, and submits the sitemap URLs to IndexNow. It can also be started manually with `workflow_dispatch`.

## Source layout

```text
api/                         Vercel contact function
public/                      Static images, certificates, sitemap, robots, and SEO files
server/
  contact-service.js         Shared contact validation and Resend delivery
  dev-server.js              Local Express API
src/
  components/
    layout/                  Header, footer, and route shell
    sections/               Portfolio content sections
    ui/                      Reusable cards, headings, and carousel
  data/portfolio.js          Project, skill, experience, and credential content
  data/posts.js              Blog posts and article content model
  hooks/useTheme.js          Persistent light/dark theme
  pages/                    Route-level page components
  services/contactService.js Browser contact API client
  certificates/             Source certificate and award assets
  index.css                 Tailwind entry point and font/theme imports
  root.jsx                  Document shell, global metadata, analytics
  routes.js                 React Router route configuration
.github/workflows/           IndexNow automation
react-router.config.ts       Prerender configuration
vite.config.js               React, Tailwind, and React Router plugins
vercel.json                  Vercel output and security headers
```

Portfolio content is centralized in `src/data/portfolio.js`. Route composition and page-level sections are separated in `src/pages/` and `src/components/sections/`.

## Assets and maintenance

- Add or update project, skill, experience, and credential content in `src/data/portfolio.js`.
- Update route metadata in `src/components/SEO.jsx`.
- Update base structured data and global metadata in `src/root.jsx`.
- Update route prerendering in `react-router.config.ts` and the sitemap in `public/sitemap.xml` together.
- Replace certificate source files in `src/certificates/` or public previews in `public/certificate-previews/` when applicable.
- Keep secrets out of `src/`, `public/`, Git history, and committed environment files.

## Repository

- Live site: [ujwalsingh.tech](https://ujwalsingh.tech)
- GitHub: [github.com/coderujwal3](https://github.com/coderujwal3)
- YouTube: [N3 Network Node Neural](https://www.youtube.com/@Nthree3)
