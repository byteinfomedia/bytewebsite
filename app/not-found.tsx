import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookConsultationButton } from "@/components/ui/BookConsultationButton";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { company } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you're looking for doesn't exist. Return home or book a free consultation with BYTEINFOMEDIA.",
  alternates: { canonical: "/" },
};

export default function NotFoundPage() {
  return (
      <div className="bg-gradient-to-b from-[#FFF9F6] via-white to-white min-h-screen">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 text-center">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#FF6B2C]">
            404
          </p>
          <h1
            className={cn(
              "mt-3 font-[family-name:var(--font-inter)] text-5xl font-extrabold tracking-tight text-[#0A0F1C] sm:text-6xl lg:text-7xl",
            )}
          >
            Page not found
          </h1>
          <p className="mt-5 text-base leading-8 text-[#0A0F1C]/80 sm:text-lg">
            The page you&rsquo;re looking for doesn&rsquo;t exist. Explore our services or start a
            conversation with our team.
          </p>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/" className="flex items-center justify-center gap-2">
              <Button size="lg">Back to Home</Button>
            </Link>
            <BookConsultationButton size="md" />
          </div>

          <Card className={cn("mt-16 sm:mt-20 max-w-md mx-auto")}>
            <div className="p-8">
              <p className="text-sm font-semibold text-[#0A0F1C] mb-4">Need help? Get in touch</p>
              <div className="space-y-3">
                <a
                  href={company.phoneHref}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-2.5 text-left text-[#0A0F1C] transition-colors hover:bg-[#FFF7F3]",
                  )}
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#FF6B2C]" aria-hidden />
                  <span>{company.phone}</span>
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-2.5 text-left text-[#0A0F1C] transition-colors hover:bg-[#FFF7F3]",
                  )}
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#FF6B2C]" aria-hidden />
                  <span className="break-all">{company.email}</span>
                </a>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
  );
}
