import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE_URL = "https://www.byteinfomedia.com";
const LASTMOD = new Date().toISOString();

const routes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about-us/", priority: "0.8", changefreq: "monthly" },
  { path: "/book-consultation/", priority: "0.9", changefreq: "monthly" },
  { path: "/cloud-services/", priority: "0.8", changefreq: "monthly" },
  { path: "/content-writing/", priority: "0.8", changefreq: "monthly" },
  { path: "/cyber-security/", priority: "0.8", changefreq: "monthly" },
  { path: "/digital-marketing/", priority: "0.8", changefreq: "monthly" },
  { path: "/faq/", priority: "0.7", changefreq: "monthly" },
  { path: "/generative-ai/", priority: "0.8", changefreq: "monthly" },
  { path: "/managed-services/", priority: "0.8", changefreq: "monthly" },
  { path: "/performance-marketing/", priority: "0.8", changefreq: "monthly" },
  { path: "/privacy-policy/", priority: "0.5", changefreq: "yearly" },
  { path: "/search-engine-optimization/", priority: "0.8", changefreq: "monthly" },
  { path: "/social-media-marketing/", priority: "0.8", changefreq: "monthly" },
  { path: "/tech-solutions/", priority: "0.8", changefreq: "monthly" },
  { path: "/terms-and-conditions/", priority: "0.5", changefreq: "yearly" },
  { path: "/website-development/", priority: "0.8", changefreq: "monthly" },
];

const blogSlugs = [
  "digital-marketing-key-to-online-business-growth",
  "move-beyond-limits-unlock-the-power-of-cloud-services",
  "aeo-vs-geo-vs-axo-vs-aio-2026",
  "multi-cloud-vs-hybrid-cloud-2026",
];

const blogRoutes = blogSlugs.map((slug) => ({
  path: `/blogs/${slug}.html`,
  priority: "0.6",
  changefreq: "monthly",
}));

const allRoutes = [...routes, ...blogRoutes];

const urlXml = allRoutes
  .map(
    ({ path, priority, changefreq }) =>
      `  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlXml}
</urlset>
`;

mkdirSync("public", { recursive: true });
mkdirSync("out", { recursive: true });
writeFileSync(join("public", "sitemap.xml"), sitemap);
writeFileSync(join("out", "sitemap.xml"), sitemap);

console.log(`Generated sitemap.xml with ${allRoutes.length} URLs (public/ + out/)`);
