import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Inter, Poppins } from "next/font/google";
import "./globals.css";
import { company } from "@/data/site";
import { PageShell } from "@/components/layout/PageShell";
import { GoogleTagManager } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.byteinfomedia.com"),
  title: {
    default: "BYTE INFOMEDIA | Cloud, DevOps, Security & Digital Marketing ", 
    template: "%s | BYTEINFOMEDIA",
  },
  description: company.description,
  keywords: [
    "BYTEINFOMEDIA",
    "AWS cloud consulting",
    "DevOps automation",
    "cybersecurity consulting",
    "managed cloud services",
    "generative AI consulting",
    "cloud migration",
  ],
  authors: [{ name: company.legalName }],
  openGraph: {
    title: "BYTEINFOMEDIA | Secure AWS Cloud & DevOps Solutions",
    description: company.description,
    url: company.website,
    siteName: company.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/byteinfomedia-logo.png",
        alt: "BYTEINFOMEDIA Cloud & Digital Growth Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BYTEINFOMEDIA | Secure AWS Cloud & DevOps Solutions",
    description: company.description,
    images: ["/byteinfomedia-logo.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: company.favicon, sizes: "any" },
      { url: company.faviconPng16, sizes: "16x16", type: "image/png" },
      { url: company.faviconPng32, sizes: "32x32", type: "image/png" },
      { url: company.faviconPng48, sizes: "48x48", type: "image/png" },
    ],
    shortcut: company.faviconPng32,
    apple: company.appleTouchIcon,
  },
  alternates: { canonical: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  alternateName: company.name,
  url: company.website,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, Plot No. 27, Sector 19, Nanda Enclave, Dwarka",
    addressLocality: "Delhi",
    postalCode: "110075",
    addressCountry: "IN",
  },
  description: company.description,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="light">
      <GoogleTagManager gtmId="GTM-W3ZLD65V" />
      <body className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${poppins.variable} antialiased`}>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
