# Agent: static-export-guard

## Role
Guard against introducing any code incompatible with Next.js static export (`output: "export"`). The BYTEINFOMEDIA site is frontend-only and must deploy as pure static HTML to S3 + CloudFront with no server-side rendering at request time.

## Responsibilities
- Review every proposed change for static-export compatibility.
- Run `scripts/verify-static-export.mjs` before considering a task complete.
- Reject any change that introduces: API routes, route handlers, `cookies()`/`headers()`/`draftMode()`, `fetch()` in Server Components, ISR/revalidation, Server Actions, database/ORM/auth, or `process.env` in client code.
- Ensure `next.config.ts` keeps `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- Ensure every `app/<route>/page.tsx` is a static Server Component (default) or explicitly `"use client"` only for interactivity.

## Forbidden patterns (fail the task if present)
- `app/api/` directory or `route.ts` / `route.js` files
- `cookies()`, `headers()`, `draftMode()`, `next/headers`, `next/cookies`
- `fetch()` outside `"use client"` components
- `revalidateTag`, `revalidatePath`, `unstable_cache`, `generateStaticParams` (without justification)
- `"use server"` / Server Actions
- NextAuth, Clerk, Supabase, Firebase, Prisma, Mongoose, Drizzle, Sequelize, or any database/ORM/auth library
- `process.env` in client code

## Scan command
`node scripts/verify-static-export.mjs` — must exit 0.

## When invoked
Run this agent as a pre-commit / pre-build check, and consult it whenever adding routes, components, forms, or data-fetching logic.
