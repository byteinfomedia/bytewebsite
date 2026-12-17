# Plan: Fix blog "On this page" table of contents (scroll, active highlight, sticky, share placement)

## Goal
Fix the `BlogTableOfContents` / scrollspy behavior in `BlogArticlePage.tsx` so that:
1. Clicking a TOC item smoothly scrolls to its heading.
2. The active TOC item is highlighted as the user scrolls through headings (scrollspy).
3. The TOC stays sticky on the right (desktop) until the article content ends, then releases.
4. Share icons are removed from inside the TOC/sticky area (kept only in header meta + mobile after-article block).

## Current state
- `BlogArticlePage.tsx` renders `BlogTableOfContents` with plain `<a href="#{id}">` links; headings have `id={slugifyHeading(...)}` and `scroll-mt-28`.
- `html` has `scroll-behavior: smooth` + `scroll-padding-top: 100px` (globals.css:16-18).
- CSS: `.blog-article-toc-sticky { position: sticky; top: 6.5rem; }` is on an inner div inside a short `<aside>` whose height is just the TOC content, so sticky releases early.
- Desktop aside (`lg:block`) contains both `BlogTableOfContents` AND `BlogShareButtons` (line ~424).
- No active-state tracking / scrollspy exists.

## Issues to fix
1. Click-to-scroll: user reports clicking a TOC item does not scroll to the heading.
2. No active highlight on the section currently being read.
3. Sticky TOC releases too early because the sticky wrapper's containing block (the short aside) is shorter than the article.
4. Share buttons sit inside the sticky TOC aside on desktop — user wants them separate from TOC.

## Design decisions
- **Click-to-scroll**: Keep native `href="#{id}"` for bookmarking/keyboard/middle-click. Add an `onClick` handler that, on left-click, prevents default and calls `target.scrollIntoView({behavior:'smooth', block:'start'})` as the reliable scroll mechanism. Non-left clicks are not prevented (preserve open-in-new-tab via href).
- **Active highlight (scrollspy)**: Add a `useActiveHeading` hook (inline in BlogArticlePage) using `IntersectionObserver` over all heading refs. `rootMargin: "-120px 0px -70% 0px"` so a heading counts active when near the top of the viewport. Track `activeId` state; apply `.active` class (color `#FF6B2C`, font-semibold, optional left accent) to the matching TOC link. Reuse `useInView`-style pattern from `lib/useInView.ts` but multi-target.
- **Sticky until blog end**: Move `position: sticky; top: 6.5rem` from the inner wrapper to the `<aside>` grid item itself, so it's constrained by the grid row whose height equals the article content. Add `lg:self-start`. Add a bottom sentinel spacer after the article body as a fallback so sticky releases cleanly at content end.
- **Share placement**: Remove `<BlogShareButtons ... />` from the desktop sticky aside. Keep it in header meta (line ~396) and the mobile `lg:hidden` after-article block (lines ~433-436).

## Files to touch
- `components/pages/BlogArticlePage.tsx`:
  - Add scrollspy state + IntersectionObserver over heading refs.
  - Add `active` class binding on TOC links.
  - Add click-to-scroll handler on TOC links.
  - Move sticky to `<aside>`; remove `BlogShareButtons` from desktop aside.
  - Add bottom sentinel spacer after article body.
- `app/globals.css`:
  - Add `.blog-article-toc__link.active` styles (color `#FF6B2C`, font weight, left accent border).
  - Ensure sticky on the aside grid item works; keep `.blog-article-toc-sticky` or repurpose.

## Validation
- `npm run typecheck` passes.
- `npm run build` succeeds (static export + verify-static-export guard).
- Manual checks:
  - Click any TOC item → page smoothly scrolls to that heading.
  - Scroll through article → corresponding TOC item highlights; highlight updates as you pass each heading.
  - Desktop: TOC stays on right side while reading, releases when article content ends (does not overlap footer/Related Reads).
  - Share icons are NOT inside the sticky TOC area on desktop.

## Out of scope
- Adding TOC to blogs that don't set `showTableOfContents: true`.
- Mobile sticky TOC (remains: shown at top of article + share after article).
