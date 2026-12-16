#!/usr/bin/env node
/**
 * verify-static-export.mjs
 *
 * Build-time / CI scan that ensures nothing incompatible with
 * `output: "export"` static hosting has been introduced.
 *
 * Exits non-zero if any forbidden pattern is found.
 */

import { readFileSync } from "node:fs";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const FORBIDDEN = [
  // Directory / file patterns
  { type: "dir", pattern: "app/api", message: "API routes (app/api/) require a Node server — forbidden in static export" },
  { type: "file", pattern: "route.ts", message: "Route handlers require a Node server — forbidden in static export" },
  { type: "file", pattern: "route.js", message: "Route handlers require a Node server — forbidden in static export" },
];

// Source patterns (grep) — checked inside .ts / .tsx files under app/, components/, lib/, scripts/
const SOURCE_PATTERNS = [
  { pattern: 'process.env', message: "process.env is not available at static build time" },
  { pattern: "cookies()", message: "cookies() is a server-only API — forbidden in static export" },
  { pattern: "headers()", message: "headers() is a server-only API — forbidden in static export" },
  { pattern: "draftMode()", message: "draftMode() is a server-only API — forbidden in static export" },
  { pattern: "useSearchParams", message: "useSearchParams must be in a 'use client' component in static export" },
  { pattern: "useRouter", message: "useRouter must be in a 'use client' component in static export" },
  { pattern: '"use server"', message: 'Server Actions ("use server") require a Node server — forbidden' },
  { pattern: "revalidateTag", message: "revalidateTag requires a server — forbidden in static export" },
  { pattern: "revalidatePath", message: "revalidatePath requires a server — forbidden in static export" },
  { pattern: "unstable_cache", message: "unstable_cache requires a server — forbidden in static export" },
  { pattern: "generateStaticParams", message: "generateStaticParams can force dynamic rendering — review before use" },
  { pattern: "next-auth", message: "NextAuth requires a backend — forbidden (frontend-only)" },
  { pattern: "clerk", message: "Clerk requires a backend — forbidden (frontend-only)" },
  { pattern: "supabase", message: "Supabase requires a backend — forbidden (frontend-only)" },
  { pattern: "firebase", message: "Firebase requires a backend — forbidden (frontend-only)" },
  { pattern: "prisma", message: "Prisma ORM requires a backend — forbidden (frontend-only)" },
  { pattern: "mongoose", message: "Mongoose ORM requires a backend — forbidden (frontend-only)" },
  { pattern: "drizzle", message: "Drizzle ORM requires a backend — forbidden (frontend-only)" },
  { pattern: "sequelize", message: "Sequelize ORM requires a backend — forbidden (frontend-only)" },
  { pattern: "kysnex", message: "Kysnex ORM requires a backend — forbidden (frontend-only)" },
];

const errors = [];
let checkedFiles = 0;
let scannedDirs = 0;

// 1. Directory / file pattern scan (app/ only)
function scanAppDir(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  scannedDirs++;
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      // Prune .next and node_modules if they ever appear under app/
      if (entry.name === ".next" || entry.name === "node_modules") continue;
      scanAppDir(full);
    } else {
      for (const fp of FORBIDDEN) {
        if (fp.type === "file" && entry.name === fp.pattern) {
          errors.push(`${full}: ${fp.message}`);
        }
      }
    }
  }
}

scanAppDir(join(ROOT, "app"));

// 2. Source pattern scan (grep-like) over .ts/.tsx under app/, components/, lib/, scripts/
const SOURCE_DIRS = ["app", "components", "lib", "scripts"];

function walk(dir, callback) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.name === ".next" || entry.name === "node_modules" || entry.name === "out") continue;
    if (entry.isDirectory()) {
      walk(full, callback);
    } else if (entry.isFile() && (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx") || entry.name.endsWith(".mjs"))) {
      callback(full);
    }
  }
}

for (const srcDir of SOURCE_DIRS) {
  walk(join(ROOT, srcDir), (filePath) => {
    // Skip this guard script itself (it contains forbidden patterns as string literals)
    if (filePath.endsWith("scripts/verify-static-export.mjs")) return;
    checkedFiles++;
    let content;
    try {
      content = readFileSync(filePath, "utf8");
    } catch {
      return;
    }
    for (const sp of SOURCE_PATTERNS) {
      // Use a simple regex match (case-sensitive for exact patterns)
      const re = new RegExp(sp.pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&"), "g");
      if (re.test(content)) {
        errors.push(`${filePath}: ${sp.message} (matched: "${sp.pattern}")`);
      }
    }
  });
}

// Report
console.log(`Static-export guard: scanned ${scannedDirs} dirs, ${checkedFiles} source files`);
if (errors.length > 0) {
  console.error("\nFORBIDDEN PATTERNS FOUND (static export incompatible):");
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  console.error("\nFix the above before building. See AGENTS.md 'Static Export Guard' section.");
  process.exit(1);
}

console.log("OK — no static-export-incompatible patterns found.");
