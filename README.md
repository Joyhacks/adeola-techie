# adeola-techie

My portfolio site, with its own small CMS so I can update projects and pages without touching code.

The public side is a single-page portfolio (services, process, work, tech stack, FAQ, contact) with Framer Motion transitions and a Three.js scene on the About page. Behind `/admin` there's an editor for everything on it.

## Admin

- Projects: create and edit case studies, set their display order, with image uploads to Supabase Storage.
- Page builder: drag-and-drop blocks (hero, text, gallery, pricing table, stats, testimonials, video embed, contact form and more) built on dnd-kit, with a property editor per block.
- Portfolios: more than one portfolio can be published, each at `/p/<slug>`, so I can send a client a version that only shows relevant work.
- Content and profile: section copy and social links are stored in the database instead of hardcoded.
- Analytics: project views and clicks are written to a `project_analytics` table and summarised in the dashboard.

Admin access is role-based. Roles live in a separate `user_roles` table and are checked by a `has_role()` function in the row-level security policies, so the browser can't grant itself admin.

## Stack

React 18, TypeScript, Vite, Tailwind and shadcn/ui on the front end. Supabase for Postgres, auth and storage.

## Running it

```bash
npm install
npm run dev        # http://localhost:8080
```

The app needs `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` and `VITE_SUPABASE_PROJECT_ID`. These are public, browser-safe values. Schema changes are in `supabase/migrations/`.

## Tests

```bash
npm test             # Vitest: theme provider, persistence and system-theme detection
npx playwright install
npm run test:e2e     # Playwright: navigation, project gallery, analytics tracking
```

Playwright starts the dev server itself.
