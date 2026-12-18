# Blog Improvements Implementation Plan

## Goals
1. Display blog metadata (Published Date, Last Updated, Read Time) in a responsive 3-column layout (stacked on mobile, side-by-side on desktop)
2. Add missing improvements to all blog articles (lastUpdated, sources, faqs, relatedLinks, quickAnswer, showTableOfContents)
3. Convert source references from bracket strings to proper link objects with clickable URLs

## Files to Modify

### 1. Blog Article Page Component (`components/pages/BlogArticlePage.tsx`)
- Update header meta section (lines 569-587) to use responsive grid: `flex-col sm:grid sm:grid-cols-3`
- Update Sources rendering (lines 527-540) to render structured source objects as `<a>` tags
- Add TypeScript type for structured sources

### 2. Blog Data Files - Add Missing Fields
Update each blog data file to include:
- `lastUpdated` (string)
- `sources` array of `{ label: string; url: string; date: string }`
- `faqs` array (where missing)
- `relatedLinks` array (where missing)
- `quickAnswer` string (where missing)
- `showTableOfContents: true` (where missing)
- `subtitle` string (where missing - only for featuredBlog)

**Files to update:**
- `data/cloud-services-blog.ts`
- `data/website-audits-blog.ts`
- `data/multi-cloud-hybrid-cloud-blog.ts`
- `data/managed-services-blog.ts`
- `data/blog.ts` (featuredBlog + featuredBlogArticle)

### 3. Blog Page Components - Update Schema Dates
Update individual blog page files to use `lastUpdated` for `dateModified` in BlogPosting schema:
- `app/blogs/aeo-vs-geo-vs-axo-vs-aio-2026/page.tsx` (already has it)
- `app/blogs/move-beyond-limits-unlock-the-power-of-cloud-services/page.tsx`
- `app/blogs/five-15-minute-audits-website-losing-customers/page.tsx`
- `app/blogs/multi-cloud-vs-hybrid-cloud-2026/page.tsx`
- `app/blogs/managed-cloud-services-vs-diy/page.tsx`
- `app/blogs/digital-marketing-key-to-online-business-growth/page.tsx`

## Implementation Steps

1. **Update `BlogArticlePage.tsx`**
   - Change meta flex container to responsive grid
   - Update sources rendering to use structured data

2. **Update each blog data file** with missing fields and structured sources

3. **Update blog page components** to use `lastUpdated` in schema

4. **Run verification**: `npm run typecheck && npm run build`