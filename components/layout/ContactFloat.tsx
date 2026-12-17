"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { company, contactConfig } from "@/data/site";

const baseBtn =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:-translate-y-0.5 active:translate-y-0";

const whatsappHref = `${company.whatsappHref}?text=${encodeURIComponent(contactConfig.whatsappMessage)}`;

export function ContactFloat() {
  return (
    <div className="fixed z-40 flex flex-col gap-3 right-4 sm:right-6" style={{ bottom: `max(1rem, env(safe-area-inset-bottom))` }}>
      <Link
        href={whatsappHref}
        className={cn(
          baseBtn,
          "bg-[#25D366] text-white shadow-[0_16px_40px_rgba(37,211,102,0.28)] hover:bg-[#128c7e] hover:shadow-[0_12px_36px_rgba(37,211,102,0.42)]",
        )}
        aria-label="Chat with us on WhatsApp"
        rel="noopener noreferrer"
        target="_blank"
      >
        <WhatsAppIcon className="h-6 w-6" color="#ffffff" />
      </Link>

      <Link
        href={company.phoneHref}
        className={cn(
          baseBtn,
          "border border-[#0A0F1C]/12 bg-white text-[#0A0F1C] shadow-[0_8px_24px_rgba(10,15,28,0.10)] hover:bg-[#FFF7F3] hover:border-[#FF6B2C]/40",
        )}
        aria-label="Call us"
      >
        <Phone className="h-6 w-6" aria-hidden />
      </Link>
    </div>
  );
}
