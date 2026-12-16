# Plan: Improve Contact/Consultant Form — Consistent Spacing & Layout

## Goal
Fix the AssessmentForm's inconsistent spacing/gapping and overall visual polish so it looks consistent across all placement contexts (ContactSection light/compact, BookConsultationPage, PremiumServicePage dark).

## Current problems (observed in code)
- `<br />` tags used for spacing (lines 188, 253, 277) — bad practice, causes inconsistent gaps.
- Grid column-span inconsistency: some fields span 2 columns on sm+, others don't (`showServiceField`, `showPreferredContact`, message have `sm:col-span-2`; name/email/phone/company don't).
- Compact variant cramps fields (`gap-0.5`, `gap-1.5`, `px-3.5`) while regular variant uses `gap-4`, `px-4 py-3.5` — visually inconsistent across pages.
- Decorative "Reach Trust Us" giant text (lines 282–295) lives inside the `<form>` — doesn't belong there.
- Label + input share the same `<label>` wrapper — unusual pattern, hurts label/input alignment.
- No field grouping or section dividers; long single column of fields.
- Submit button uses custom gradient styles not matching the shared `Button` component.
- No visual required-field indicators; no per-field validation state styling.

## Affected files
- `components/forms/AssessmentForm.tsx` — main refactor target
- `components/sections/ContactSection.tsx` — form consumer (light/compact)
- `components/pages/BookConsultationPage.tsx` — form consumer (compact consultation)
- `components/sections/PremiumServicePage.tsx` — form consumer (dark, non-compact)

## Recommended design decisions

| Decision | Recommendation |
|----------|---------------|
| Remove `<br />` spacing | Replace with consistent `gap` utilities on grid/wrappers; use `space-y-*` or grid `gap`. |
| Grid column strategy | Single column on mobile; 2 columns on `sm:` for name/email/phone/company row; service/contact-method/message span full width. Keep consistent across compact/regular. |
| Input height | Standardize to `h-11` (44px) for all inputs/selects; textarea `min-h-[88px]`. |
| Field wrapper | Split label and input into separate elements: `<label>` for text + separate input container, for cleaner alignment. |
| Field grouping | Group into logical sections: "Contact Details" (name, email, phone, company) and "Project Details" (service, preferred contact, message), separated by subtle headings/dividers. |
| Decorative text | Move "Reach Trust Us" out of the form component into the page/section that hosts it (ContactSection). If kept, style as a background decoration, not inside `<form>`. |
| Submit button | Align with shared `Button` component (primary variant, `rounded-full`, `font-black`, orange gradient) for design-system consistency. Keep `w-full`. |
| Required indicators | Add small `*` or "(required)" text via `aria-required` + visual marker on required labels. |
| Variant support | Keep `light`/`dark` variants; keep `compact`/`consultation` flags but make them only adjust density (padding/gap), not restructure layout. |

## Implementation tasks (ordered)
1. Refactor `AssessmentForm.tsx`: remove `<br />` tags; standardize grid with consistent `gap-4 sm:grid-cols-2` and `sm:col-span-2` for full-width fields.
2. Extract reusable `FormField` sub-component (label + input/select/textarea) for consistent label styling and required indicators.
3. Add field grouping headings ("Contact Details", "Project Details") with top borders/dividers.
4. Standardize input height to `h-11`; textarea `min-h-[88px]`.
5. Replace submit button custom gradient with shared `Button` (primary variant) or align its classes to match `Button`.
6. Remove decorative "Reach Trust Us" block from inside `<form>`; update `ContactSection.tsx` to render it outside/after the form if needed.
7. Ensure compact/consultation flags only adjust density (smaller gap/padding), not layout structure.
8. Add `aria-required="true"` on required inputs and visual `*` marker on required labels.

## What stays the same
- Formspree endpoint and submission logic (`submitLead`).
- Props API (`className`, `idPrefix`, `variant`, `title`, `description`, `submitLabel`, `showPreferredContact`, `showPriorityBadge`, `showServiceField`, `compact`, `consultation`).
- Light/dark variant token colors (`--orange`, `--text`, `--surface` from `globals.css`).

## Validation
- `npm run typecheck` — passes
- `npm run build` — static export succeeds
- Visual: render form in all 3 contexts (ContactSection light/compact, BookConsultationPage compact consultation, PremiumServicePage dark) — confirm consistent field gaps, aligned labels, no `<br />` artifacts.
- Playwright at 320/375/414/430px: confirm form doesn't cause horizontal overflow and fields stack cleanly on mobile.
- Keyboard: tab order follows field sequence; required fields have `aria-required`.

## Open questions (recommendations)
1. Keep the `compact`/`consultation` flags or unify into a single `density` prop? → Recommended: keep both flags for backward compat but make them density-only.
2. Should the "Reach Trust Us" decorative text move to ContactSection entirely? → Recommended: yes, it's a page-level decoration, not form UI.
3. Add honeypot field for spam protection? → Optional; Formspree handles some filtering. Mark as out of scope unless requested.
