# AGENTS.md

# BYTEINFOMEDIA — AI Development Instructions

Frontend-only Next.js marketing website for **BYTEINFOMEDIA**. Light theme only. Static export to `out/`.

## Commands

- `npm run dev` — port 3000
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — `next build && node scripts/flatten-blog-export.mjs` (static export to `out/`)
- `npm run start` — `next start` (does NOT serve the static export; use `dev` locally)
- `npm run test` — run the Vitest suite

### Verification

After completing any task, always run both of the following to cross-verify everything is right:

1. `npm run typecheck`
2. `npm run test` (once a test framework is added) and `npm run build` (static export must succeed)

Do not consider a task complete until typecheck, tests (where applicable), and the build all pass.

## UI & Responsive Design

- All UI must be responsive across mobile, tablet, and desktop screens.
- Mobile-first responsive modifiers (`sm:`, `lg:`, `xl:`).
- Floating/global UI elements must account for mobile safe-area insets (`env(safe-area-inset-bottom)`) and use adequately sized touch targets.
- Floating elements must not overlap page content or other floating widgets; maintain appropriate z-index.


## Project Conventions (source of truth)

### Technology Stack

| Layer | Choice | Convention |
|-------|--------|------------|
| Framework | Next.js 16 (App Router) | `output: "export"`, `trailingSlash: true` in `next.config.ts` |
| React | 19 | Server Components by default; `"use client"` only when interactivity/browser APIs require it |
| TypeScript | strict | `tsconfig.json` `strict: true`; never use `any`; `@/*` path alias maps to project root |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) | `globals.css` imports `tailwindcss`; design tokens in `:root` |
| UI primitives | shadcn/ui-style (`components/ui/`) | `Button` (cva), `Card`, `BookConsultationButton`, `FAQAccordion` (`accordion.tsx`) |
| Icons | Lucide React | Named imports: `import { ArrowRight } from "lucide-react"`; type as `LucideIcon` |
| Utility | `cn()` | `clsx` + `tailwind-merge` from `@/lib/utils` |
| Animation | Framer Motion, GSAP, Spline | `components/motion/` for reusable reveal primitives |
| Data layer | `data/` module files | `company`, service navs, per-page content objects exported as const |

### Folder Organization

```
app/               # Route segments (static pages), each exports metadata + default Page
components/
  layout/          # PageShell, SiteHeader, SiteFooter, ScrollManager
  pages/           # Page compositions (HomePage, FAQPage, BlogsPage, ...)
  sections/        # Per-service page sections (CloudServicesPage, TechSolutionsPage, ...)
  ui/              # shadcn/ui primitives (button, card, accordion, BookConsultationButton)
  motion/          # Reveal, RevealItem, RevealStagger
  visuals/         # Spline/3D hero scenes
  icons/           # Custom icon wrappers (Linkedin, Instagram, SocialPlatformIcon)
  blog/, branding/, contact/, digital-marketing/  # Feature-scoped components
data/              # Content: company info, nav links, page data
lib/               # utils (cn), scroll, motion hooks (useInView, useDeferUntilIdle, use-tilt)
public/            # Logo, favicons, SVG illustrations, images
scripts/           # flatten-blog-export.mjs (post-build step)
```

### Next.js Conventions

- **App Router only.** Every route is `app/<segment>/page.tsx` exporting `default function Page()`.
- **Server Components by default.** Pages and data-fetching sections are server components. Add `"use client"` only for interactivity (e.g. `SiteHeader`, `FAQAccordion`, `BookConsultationButton`) and keep client boundaries as small as possible.
- **Metadata.** Every page route exports a `metadata: Metadata` object with `title`, `description`, and `alternates: { canonical }`. Root metadata lives in `app/layout.tsx`.
- **Fonts.** Load via `next/font/google` (Geist, Geist_Mono, Inter, Poppins) and apply CSS variables on `<body>`.
- **Images.** Use `next/image` where possible; static export sets `images.unoptimized: true`.
- **Links.** Use `next/link` for internal navigation; never raw `<a href>` for intra-site links.
- **Loading/error/empty states.** Handle them explicitly; static export has no ISR/revalidation.
- **Theme.** Light theme only (`<html lang="en" className="light">`, `color-scheme: light`). Do not add dark-mode support.
- **Trailing slashes.** Routes use trailing slashes (e.g. `/cloud-services/`); canonical metadata matches.
- **No API routes, no database, no ORM, no i18n.** Frontend-only marketing site.

### TypeScript & Type Safety

- `strict: true`; `noEmit`; `isolatedModules`.
- Never use `any`. Prefer explicit types, `as const` for nav/data arrays, and inferred types.
- Type Lucide icons as `LucideIcon[]` when stored in arrays.
- Component props: define explicit interfaces; extend HTML attributes where appropriate (`React.ButtonHTMLAttributes`, `React.HTMLAttributes`).
- Use `Readonly<{ children: ReactNode }>` for shell/layout component props.
- Path alias `@/*` → project root; import as `@/components/...`, `@/lib/utils`, `@/data/...`.

### Styling Conventions (Tailwind v4)

- Design tokens live in `app/globals.css` `:root` (`--white`, `--surface`, `--text`, `--muted`, `--orange`). Prefer these over arbitrary hex values.
- Use `cn(...)` from `@/lib/utils` for conditional class merging.
- Component variants use `class-variance-authority` (cva) — see `components/ui/button.tsx`.
- Mobile-first responsive modifiers (`sm:`, `lg:`, `xl:`).
- Avoid arbitrary values (`[#123456]`, `h-[123px]`) unless no token exists; document why.
- `prefers-reduced-motion: reduce` must disable animations (see marquee in `globals.css`).
- Section padding follows page-specific conventions (`.section-enterprise`, `.section-tech`, `.dm-section`, `.bs-section`); do not invent new page-wide padding scales.

### shadcn/ui Primitives

- Prefer existing primitives in `components/ui/` over building new UI from scratch.
- `Button`: cva-based, supports `asChild`, variants `primary/secondary/outline/ghost/dark`, sizes `default/sm/lg/icon`.
- `Card`: `Card`, `CardHeader`, `CardContent` forwarded refs.
- `FAQAccordion` (`accordion.tsx`): client component, single-open accordion, `dark`/`variant` props.
- `BookConsultationButton`: client component `next/link` CTA with consultation scroll behavior.

### Lucide React Icons

- Import named icons from `lucide-react` (e.g. `import { ChevronDown, Menu, X } from "lucide-react"`).
- Add `aria-hidden` on decorative icons; do not add `aria-label` to purely presentational icons.
- Type icon arrays as `LucideIcon[]`.
- Custom wrappers live in `components/icons/` only when a Lucide icon needs site-specific behavior.

### Component Architecture

- Server Components by default; mark `"use client"` at the top of the file when needed.
- Keep components single-purpose and focused.
- Extract reusable components when it improves maintainability; avoid duplication.
- Separate business logic from presentation; keep data in `data/`, logic in `lib/`, UI in `components/`.
- Strongly typed props; avoid prop drilling and excessively large components.
- Avoid deeply nested conditional rendering; prefer early returns / guard clauses.
- `use client` components must not import server-only modules.

### State Management & Forms

- Prefer native React (`useState`, `useReducer`) and Next.js capabilities (`usePathname`, `useSearchParams`).
- No global state library; avoid unnecessary global state.
- Assessment/lead forms: submissions stored in `localStorage` when no CRM env vars are configured; extend `AssessmentForm` to connect HubSpot, Zoho, or Salesforce as needed.
- Handle loading, success, and error states in forms.

### Accessibility

- Semantic HTML (`<main>`, `<header>`, `<footer>`, `<nav>`, `<section>`, `<button>`, `<Link>`).
- Keyboard navigation on all interactive elements.
- ARIA attributes: `aria-label`, `aria-expanded`, `aria-haspopup`, `role="menu"`, `role="menuitem"` as seen in `SiteHeader`.
- `aria-hidden` on decorative images/icons/backgrounds.
- `suppressHydrationWarning` on server-rendered JSON-LD schema blocks.
- Focus-visible ring styles on buttons (`focus-visible:outline-none focus-visible:ring-2 ...`).
- `lang="en"` and `locale: "en_IN"` in metadata.

### Performance

- Static export (`output: "export"`) to `out/`; deploy to S3 + CloudFront.
- `images.unoptimized: true` for static export.
- Font optimization via `next/font/google` with `display: "swap"` and CSS variables.
- `content-visibility: auto` used on long enterprise sections (see `globals.css`).
- Avoid unnecessary client-side JavaScript; keep `"use client"` boundaries minimal.
- Cache headers in `vercel.json` for images, fonts, and static assets (1 year immutable).

### Code Quality

- Write clean, readable, maintainable, reusable code.
- Follow SOLID where applicable; avoid unnecessary abstractions and premature optimization.
- Prefer composition over prop complexity.
- Avoid duplicated logic/components.
- Meaningful names for variables, functions, components, files.
- Avoid `any`; use proper TypeScript types.
- Avoid comments that repeat the code; document complex algorithms, non-obvious decisions, and workarounds.
- Remove unused imports, dead code, and unnecessary dependencies.
- No ESLint config — correctness is enforced by `npm run typecheck`.

### Constraints (do not change unless requested)

- Do not add Industries, FAQ (as a new top-level page section beyond existing), Case Studies, Blog, or Careers pages unless requested. (Existing FAQ page and blog routes remain.)
- Light theme only.
- Frontend-only; no backend, database, or auth.

## Testing Strategy

- No test framework is currently installed. Before introducing tests, add a lightweight solution (Vitest + React Testing Library recommended for this stack) and document the command here.
- Follow TDD: Red (failing test) → Green (minimum implementation) → Refactor.
- Write unit tests for utilities (`lib/`), hooks (`lib/*.ts`), and isolated business logic.
- Write component tests for important UI behavior (e.g. `Button`, `FAQAccordion`, `BookConsultationButton`).
- Write integration tests for module interactions; E2E for critical journeys only when tooling exists.
- Test edge cases, error states, and boundary conditions.
- Test bug fixes to prevent regressions.
- Focus on observable behavior, not implementation details; never weaken tests to make an implementation pass.
- Run `npm run typecheck` before considering a task complete.

## Skills

No AI agent skills are currently installed for this project. Relevant skills to consider adding when available:

- **Next.js development & architecture** — App Router, static export, metadata, font/image optimization.
- **React & TypeScript best practices** — component patterns, strict typing, hooks.
- **shadcn/ui & Tailwind CSS** — cva variants, `cn()` utility, design tokens.
- **UI/UX & accessibility** — semantic HTML, ARIA, keyboard navigation, reduced motion.
- **Test-driven development** — Vitest + React Testing Library setup and TDD cycle.
- **Code review & refactoring** — maintaining the conventions above across changes.
- **Web performance & optimization** — static export, image/font optimization, caching.

Add only skills that match installation requirements; avoid duplicates. Document each skill's purpose when added.

## Git & Change Management

- Focused, logically grouped commits; avoid modifying unrelated files.
- Follow existing naming conventions; never overwrite user changes.
- No breaking changes without a clear reason.
- Minimal, intentional configuration changes.
- Never commit secrets, generated artifacts (`.next/`, `out/`), or local env files (`.env.local`).

## Security

- Frontend-only; no secrets or credentials in code.
- Never log or commit environment variables/secrets.
- Validate/sanitize any untrusted input (form submissions).
- `dangerouslySetInnerHTML` is used only for the static organization JSON-LD schema in `app/layout.tsx` (trusted, server-generated).

## Verification

Before completing any task:
1. `npm run typecheck` must pass (`tsc --noEmit`).
2. `npm run build` must succeed for static export.
3. `npm run verify:static` must pass (no static-export-incompatible patterns).
4. New functionality must have tests (per TDD) once a test framework is added.
5. Verify accessibility (keyboard, ARIA, semantic HTML) and light-theme consistency.

Do not consider a task complete until typecheck, tests (where applicable), the build, and the static-export guard all pass.

## Static Export Guard (do not change unless requested)

The site is frontend-only and statically exported (`output: "export"`) to `out/` for deployment to S3 + CloudFront.
Nothing may render on the server at request time. The following are **forbidden**:

- **API routes / route handlers**: no `app/api/`, no `route.ts` / `route.js`
- **Server-only Next.js APIs**: no `cookies()`, `headers()`, `draftMode()`, `next/headers`, `next/cookies`
- **Dynamic fetching in Server Components**: no `fetch()` outside `"use client"` components
- **ISR / revalidation**: no `revalidateTag`, `revalidatePath`, `unstable_cache`, `generateStaticParams` (without justification)
- **Server Actions**: no `"use server"`
- **Backend / auth / database / ORM**: no NextAuth, Clerk, Supabase, Firebase, Prisma, Mongoose, Drizzle, Sequelize, or any database/ORM/auth library
- **`process.env`**: not available at static build time in client code

The scan script `scripts/verify-static-export.mjs` enforces these rules and runs as part of `npm run build`.

Every `app/<route>/page.tsx` must be a static Server Component (default) or explicitly `"use client"` only for interactivity. Blog pages set `export const dynamic = "force-static"`; keep it. `out/` and `.next/` remain in `.gitignore`; `public/sitemap.xml` is generated at build time.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
