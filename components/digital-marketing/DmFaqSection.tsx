"use client";

import { DmNumberedFaq } from "@/components/digital-marketing/DmNumberedFaq";

export function DmFaqSection({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <section
      id="dm-faq"
      className="dm-faq-section"
      aria-labelledby="dm-faq-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[450px]">
        <div className="relative hidden min-h-[420px] lg:block" aria-hidden>
          <img
            src="/images/faq-background.jpg"
            alt=""
className="absolute inset-0 h-full w-full object-fill"          />  
        </div>

        <div className="flex items-center bg-gradient-to-br from-[#999999] via-[#03045e] to-[#999999] px-4 py-12 sm:px-6 lg:px-14 lg:py-16">
          <div className="faq-content w-full max-w-xl">
            <h2 id="dm-faq-heading" className="dm-heading dm-heading--xl dm-faq-section__heading">
              {title}
            </h2>
            <p className="dm-faq-section__description mt-2 max-w-md text-base leading-7">{description}</p>
            <div className="mt-4">
              <DmNumberedFaq items={items} variant="light" compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
