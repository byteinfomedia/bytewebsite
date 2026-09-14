import type { Metadata } from "next";
import { PerformanceMarketingPage } from "@/components/sections/PerformanceMarketingPage";
import { performanceMarketingPage } from "@/data/performance-marketing";

export const metadata: Metadata = {
  title: "Performance Marketing",
  description: performanceMarketingPage.hero.description,
  alternates: { canonical: "/performance-marketing/" },
};

export default function Page() {
  return <PerformanceMarketingPage />;
}
