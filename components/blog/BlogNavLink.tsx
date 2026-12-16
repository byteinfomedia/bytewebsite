import type { AnchorHTMLAttributes, ReactNode } from "react";

type BlogNavLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function resolveBlogHref(href: string): string {
  if (!href || href === "/") {
    return href;
  }

  if (href === "/blogs/") {
    return href.endsWith("/") ? href : `${href}/`;
  }

  if (href.startsWith("/blogs/") && href.length > "/blogs/".length) {
    const normalized = href.replace(/\/$/, "").replace(/\/index\.html$/, "").replace(/\.html$/, "");
    return `${normalized}/`;
  }

  return href.endsWith("/") ? href : `${href}/`;
}

/** Full-page anchor links for reliable static export navigation on S3/CloudFront. */
export function BlogNavLink({ href, children, ...props }: BlogNavLinkProps) {
  const resolvedHref = resolveBlogHref(href);

  return (
    <a href={resolvedHref} {...props}>
      {children}
    </a>
  );
}


