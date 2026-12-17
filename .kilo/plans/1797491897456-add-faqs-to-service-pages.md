# Plan: Add FAQs to all service pages

## Goal
Add an FAQ section to every service page (11 total) to improve AEO/AIO. 6 pages already have FAQs; 5 need them added.

## Current state

**Already have FAQs** (no work needed):
- `website-development` — `BrandingFaqHeading` + `FAQAccordion` variant="premium" dark=false
- `content-writing` — same pattern
- `social-media-marketing` — same pattern
- `performance-marketing` — same pattern
- `search-engine-optimization` — same pattern
- `digital-marketing` — `DmFaqSection` + `DmNumberedFaq`

**Need FAQs added** (5 pages):
| Page | Section component | Data file | `faqs` in data? |
|---|---|---|---|
| `app/cloud-services/` | `components/sections/CloudServicesPage.tsx` | `data/cloud-services.ts` | No |
| `app/cyber-security/` | `components/sections/CyberSecurityPage.tsx` | `data/cyber-security-page.ts` | No (note: `data/cyber-security.ts` has faqs but is NOT imported by the page) |
| `app/generative-ai/` | `components/sections/GenerativeAIPage.tsx` | `data/generative-ai-page.ts` | No (note: `data/generative-ai.ts` has faqs but is NOT imported by the page) |
| `app/tech-solutions/` | `components/sections/TechSolutionsPage.tsx` | `data/tech-solutions.ts` | No |
| `app/managed-services/` | `components/sections/ManagedServicesPage.tsx` | `data/managed-services.ts` | No |

## Decisions (resolved)

- **Visual pattern**: `BrandingFaqHeading` + `FAQAccordion` with `dark={false} variant="premium"`, wrapped in `<Reveal delay={0.06}>`, inside a `<section className="section-enterprise branding-surface-white">` with `max-w-3xl` container. Matches the 5 pages that already have FAQs (confirmed by user).
- **Data shape**: `{ title: string; items: FaqItem[] }` added to each data file, matching `content-writing.ts` shape. `FaqItem` imported from `@/data/service-page-types`.
- **Placement**: FAQ section rendered as the second-to-last section, immediately before the final CTA section (matching `WebsiteDevelopmentPage` order).
- **Heading text**: `"Frequently Asked Questions"` for all pages.
- **No schema.org FAQ JSON-LD in this plan** (noted as optional AEO enhancement for a follow-up).

## Tasks

### 1. Add `faqs` data to `data/cloud-services.ts`
Add a `faqs: { title; items: FaqItem[] }` field to `cloudServicesPage`. Import `FaqItem` type. Draft 3-4 service-specific FAQs (cloud migration, multi-cloud/hybrid, security, FinOps/cost optimization).

### 2. Add `faqs` data to `data/cyber-security-page.ts`
Add a `faqs` field to `cyberSecurityPageData`. Draft 3-4 FAQs (penetration testing, VAPT/compliance, SOC 24×7 monitoring, frameworks supported).

### 3. Add `faqs` data to `data/generative-ai-page.ts`
Add a `faqs` field to `generativeAiPageData`. Draft 3-4 FAQs (data privacy with LLMs, supported platforms, custom chatbots, RAG).

### 4. Add `faqs` data to `data/tech-solutions.ts`
Add a `faqs` field to `techSolutionsPage`. Draft 3-4 FAQs (services offered, AWS support, legacy modernization, 24×7 managed support).

### 5. Add `faqs` data to `data/managed-services.ts`
Add a `faqs` field to `managedServicesPage`. Draft 3-4 FAQs (what's included, 24×7 support, platforms managed, incident response SLA).

### 6. Render FAQ section in `components/sections/CloudServicesPage.tsx`
- Import `BrandingFaqHeading` from `@/components/sections/BrandingSectionHeading`, `FAQAccordion` from `@/components/ui/accordion`, `Reveal` from `@/components/motion/Reveal`.
- Destructure `faqs` from `cloudServicesPage`.
- Add FAQ section (white, `branding-surface-white`, `max-w-3xl`) before the final `mesh-hero` CTA section.

### 7. Render FAQ section in `components/sections/CyberSecurityPage.tsx`
Same imports as #6. Destructure `faqs` from `cyberSecurityPageData`. Add FAQ section before the final `mesh-hero` CTA.

### 8. Render FAQ section in `components/sections/GenerativeAIPage.tsx`
Same imports as #6. Destructure `faqs` from `generativeAiPageData`. Add FAQ section before the final `mesh-hero` CTA.

### 9. Render FAQ section in `components/sections/TechSolutionsPage.tsx`
Same imports as #6. Destructure `faqs` from `techSolutionsPage`. Add FAQ section (white, `branding-surface-white`) before the final `mesh-hero` CTA. TechSolutionsPage already uses `BrandingSectionHeading` and `branding-surface-white`, so this fits naturally.

### 10. Render FAQ section in `components/sections/ManagedServicesPage.tsx`
Same imports as #6. Destructure `faqs` from `managedServicesPage`. Add FAQ section before the final `mesh-hero` CTA.

## Validation
After implementation, run:
1. `npm run typecheck` — `tsc --noEmit` must pass (strict mode, no `any`).
2. `npm run build` — static export to `out/` must succeed (includes `scripts/verify-static-export.mjs` guard).
3. `npm run test` — once a test framework is added.
4. Manually verify each of the 5 pages renders the FAQ section with expandable accordion items.

## Notes
- `data/cyber-security.ts` and `data/generative-ai.ts` already contain `faqs` arrays but are not imported by their respective page sections (the pages import `cyber-security-page` / `generative-ai-page`). Do not modify those unused files unless the user wants to consolidate them — out of scope for this plan.
- All data files use custom shapes (not `ServicePageData`), so adding `faqs` as a plain field is the minimal change; no refactor to `ServicePageData` is needed.
- Light theme only; no dark-mode variants.
