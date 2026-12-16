# Plan: Bottom-right floating WhatsApp + Contact CTA

## Goal
Add a fixed bottom-right floating contact CTA (WhatsApp + Call) on every page, without introducing horizontal overflow or overlapping existing floating widgets (header z-50, dropdowns z-50). Light theme only; mobile-first; safe-area-aware.

## Recommended decisions (mark as such; adjust if user disagrees)

1. **Component**: new client component `components/layout/ContactFloat.tsx` (`"use client"`), rendered once in `PageShell.tsx` so it appears on all routes.
2. **Composition**: two stacked buttons with `gap-2`:
   - Primary: WhatsApp — green (`#25D366`), white icon + "WhatsApp" label.
   - Secondary: Call — outline/dark variant (per `button.tsx`), phone icon + "Call" label.
   Stack vertically so the primary is nearest the thumb zone on mobile.
3. **Hrefs / data**: WhatsApp uses `company.whatsappHref` + prefilled `?text=` from `contactConfig.whatsappMessage` (`data/site.ts:20,92`); Call uses `company.phoneHref` (`tel:+917042727803`, `data/site.ts:19`).
4. **WhatsApp icon**: new `components/icons/WhatsApp.tsx` (brand green path, consistent with `Instagram.tsx`/`Linkedin.tsx` wrappers). Call uses lucide `Phone`.
5. **Positioning**: `fixed bottom-4 right-4 sm:bottom-6 sm:right-6`, mobile bottom accounts for safe area via inline style `bottom: max(1rem, env(safe-area-inset-bottom))` (Tailwind arbitrary value). `z-40` — above page content, below header/dropdowns (z-50) so no overlap.
6. **Interaction**: hover lift (`-translate-y-1`) + shadow increase matching `button.tsx` focus-visible ring conventions; single attention-pulse on mount optional (respect `prefers-reduced-motion`). Keyboard-navigable, `aria-label` on each.
7. **Theme**: light only; WhatsApp green is fine on light background. No dark-mode work.

## Affected files (new + edits)
- `components/icons/WhatsApp.tsx` — new icon wrapper
- `components/layout/ContactFloat.tsx` — new client component
- `components/layout/PageShell.tsx` — render `<ContactFloat />`
- `app/globals.css` — optional safe-area utility / keyframe if not inline

## Validation
- `npm run typecheck` — passes
- `npm run build` — static export succeeds
- Playwright viewport check at 320/375/414/430px: FAB `right + width <= innerWidth` (no new horizontal overflow); confirm no overlap with header/footer
- Keyboard tab reaches FAB; `aria-label` present on both buttons

## Open questions (recommendations above)
- Single combined button vs two stacked? → stacked recommended.
- Contact = tel: call or mailto email? → tel: recommended.
- Prefill WhatsApp message? → yes, via `contactConfig.whatsappMessage`.
