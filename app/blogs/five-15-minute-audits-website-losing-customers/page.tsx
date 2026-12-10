import type { Metadata } from "next";
import { BlogArticlePage } from "@/components/pages/BlogArticlePage";
import { blogArticles } from "@/data/blog";
import { websiteAuditsBlog } from "@/data/website-audits-blog";
import { company } from "@/data/site";

export const dynamic = "force-static";

const siteUrl = "https://www.byteinfomedia.com";
const canonicalUrl = `${siteUrl}${websiteAuditsBlog.href}`;
const imageUrl = `${siteUrl}${websiteAuditsBlog.image}`;

export const metadata: Metadata = {
  title: websiteAuditsBlog.title,
  description: websiteAuditsBlog.excerpt,
  alternates: { canonical: websiteAuditsBlog.href },
  openGraph: {
    title: websiteAuditsBlog.title,
    description: websiteAuditsBlog.excerpt,
    url: canonicalUrl,
    type: "article",
    publishedTime: "2026-12-08",
    siteName: company.name,
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: websiteAuditsBlog.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: websiteAuditsBlog.title,
    description: websiteAuditsBlog.excerpt,
    images: [imageUrl],
  },
};

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: websiteAuditsBlog.title,
  description: websiteAuditsBlog.excerpt,
  image: imageUrl,
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  author: {
    "@type": "Organization",
    name: company.legalName,
    url: company.website,
  },
  publisher: {
    "@type": "Organization",
    name: company.legalName,
    url: company.website,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}${company.logo}`,
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": canonicalUrl,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blogs",
      item: `${siteUrl}/blogs/`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: websiteAuditsBlog.title,
      item: canonicalUrl,
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogArticlePage article={blogArticles[websiteAuditsBlog.slug]} />
    </>
  );
}

