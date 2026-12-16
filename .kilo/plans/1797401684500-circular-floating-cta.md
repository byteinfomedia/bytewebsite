# Plan: Circular floating WhatsApp + Call CTA buttons

## Goal
Make the two bottom-right floating CTA buttons (WhatsApp + Call) circular (icon-only) and slightly larger, matching the floating-action-button pattern.

## Affected file
- `components/layout/ContactFloat.tsx` — the only file needing changes

## Current state
- Two pill-shaped text buttons (WhatsApp green + Call outline/secondary), stacked vertically
- `baseBtn`: `inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm ...` with visible text labels
- Icons: `h-5 w-5 shrink-0`
- Container: `fixed z-40 flex flex-col gap-2 right-4 sm:right-6`, bottom via `env(safe-area-inset-bottom)`

## Recommended design decisions

| Decision | Recommendation | Rationale |
|----------|---------------|-----------|
| Shape | Circular icon-only buttons | User requested "circular"; removes text labels, keeps icons + `aria-label` |
| Container size | `h-12 w-12` (48px) | Touch-target friendly (≥44px), slightly larger than current visual height |
| Icon size | `h-6 w-6` (24px) | Scales with larger button; matches `h-5 w-5` → bump up one step |
| Layout | Stacked vertically (`flex-col`), `gap-3` | Keeps two FABs separate and tappable; slight gap increase for larger buttons |
| Positioning | Bottom-right, `right-4 sm:right-6`, bottom via safe-area | Unchanged; larger buttons still fit within viewport |
| Z-index | `z-40` | Unchanged; below header/dropdowns (z-50) |
| Interaction | Hover lift `-translate-y-0.5`, shadow increase, focus-visible ring | Unchanged conventions from `button.tsx` / `BookConsultationButton` |
| Accessibility | Keep `aria-label` on each Link (WhatsApp / Call) | Icon-only buttons need accessible names |

## Implementation notes
- Remove text label `<span>` from both `<Link>` elements (keep only the icon)
- Change `rounded-full px-4 py-2.5 text-sm` → `h-12 w-12 items-center justify-center` (no `px`/`py` needed for circular)
- Change icons from `h-5 w-5` → `h-6 w-6`, keep `shrink-0`
- Increase container gap from `gap-2` → `gap-3`
- Keep `aria-label`, `rel`, `href` attributes unchanged

## Validation
- `npm run typecheck` — passes
- `npm run build` — static export succeeds
- Playwright at 320/375/414/430px: confirm FAB `right + width <= innerWidth` (0px overflow), buttons render as circles, no overlap with header/footer
- Keyboard tab reaches each button; `aria-label` announced

## Open question (recommendation)
- Button size `h-12 w-12` vs `h-14 w-14`? → Recommended: `h-12 w-12` ("a little bit larger" without dominating the corner).
