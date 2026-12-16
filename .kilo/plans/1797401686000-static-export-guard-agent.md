# Plan: Static-Export Guard Agent — Prevent Accidental Server-Side Rendering

## Goal
Ensure the codebase never accidentally introduces server-side rendering, dynamic route handlers, API routes, database/auth, or any feature incompatible with `output: "export"` static hosting. Future changes must keep the site deployable as pure static HTML to S3 + CloudFront.

## Guard rules (enforced by agent + CI scan + AGENTS.md)

### Forbidden patterns (fail build/CI if found)
| Pattern | Why forbidden | Where to scan |
|---------|--------------|---------------|
| `app/api/` directory | API routes require a Node server | `find app/api` |
| `route.ts` / `route.js` files | Route handlers require a Node server | `find app -name "route.*"` |
| `process.env` in source | Env vars are not available at static build time for client code | grep `process\.env` |
| `cookies()` / `headers()` / `draftMode()` | Server-only Next.js APIs, not static | grep in `app/` and `components/` |
| `fetch()` in Server Components | Dynamic data fetching breaks static export | grep `fetch(` in non-`"use client"` files |
| `revalidateTag` / `revalidatePath` / `unstable_cache` | ISR requires a server | grep |
| `generateStaticParams` without static justification | Can force dynamic rendering | grep |
| `useSearchParams` / `useRouter` in page Server Components | Read-only in static export; must be in `"use client"` | grep in `app/*/page.tsx` |
| NextAuth / Clerk / Supabase / Firebase / Prisma / Mongoose / any ORM | Backend/auth/database forbidden | grep package imports + code |
| `"use server"` / Server Actions | Requires a server | grep `"use server"` |
| `next/headers` or `next/cookies` imports | Server-only | grep |

### Required invariants
- `next.config.ts` must keep `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`
- Every `app/<route>/page.tsx` must be a static Server Component (default) or explicitly `"use client"` only for interactivity
- Blog pages: `export const dynamic = "force-static"` already set; keep it
- `dangerouslySetInnerHTML` allowed only for static, server-generated JSON-LD schema (already in `app/layout.tsx` and blog pages)
- `out/` and `.next/` must remain in `.gitignore`; `public/sitemap.xml` generated at build time

## Where the guard lives
1. **`AGENTS.md`** — Add a "Static Export Guard" section listing all forbidden patterns and required invariants (source of truth for agents).
2. **`.kilo/agents/static-export-guard.md`** (new) — Agent configuration file describing the guard persona, rules, and scan commands.
3. **`scripts/verify-static-export.mjs`** (new) — Build-time/CI scan script that greps for forbidden patterns and fails non-zero if any are found. Chain into `npm run build` or a pre-commit hook.
4. **`package.json`** — Add `"verify:static": "node scripts/verify-static-export.mjs"` and optionally chain into `"build"`.

## Validation
- `npm run typecheck` — passes
- `npm run build` — static export succeeds
- `npm run verify:static` — new script exits 0 (no forbidden patterns)
- Grep audit confirms zero matches for forbidden patterns in `app/`, `components/`, `lib/`, `scripts/`

## Affected files (new + edits)
- `AGENTS.md` — add Static Export Guard section
- `.kilo/agents/static-export-guard.md` — new agent config
- `scripts/verify-static-export.mjs` — new scan script
- `package.json` — add verify script

## Open question (recommendation)
- Chain `verify:static` into the `build` script so a forbidden pattern breaks the build? → Recommended: yes, fail fast.
