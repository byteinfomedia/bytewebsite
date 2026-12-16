"use client";

import Image from "next/image";
import { AssessmentForm } from "@/components/forms/AssessmentForm";
import { ContactMap } from "@/components/contact/ContactMap";
import { Reveal } from "@/components/motion/Reveal";

export function BookConsultationPage() {
  return (
    <div className="bg-gradient-to-b from-[#FFF9F6] via-white to-white">
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#FF6B2C]">
              Consultation
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-inter)] text-3xl font-extrabold tracking-tight text-[#0A0F1C] sm:text-4xl lg:text-5xl">
              Book a Consultation
            </h1>
            <p className="mt-4 text-base leading-8 text-[#0A0F1C] sm:text-lg">
              Schedule a discussion with our cloud, DevOps, cybersecurity and AI
              consultants.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-24 py-12 sm:py-15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-10">
            <Reveal className="h-full">
              <div className="h-full rounded-[1.75rem] border border-[#0A0F1C]/8 bg-white px-3 py-2.5 shadow-[0_32px_80px_rgba(10,15,28,0.1)] sm:px-4 sm:py-1">
                <AssessmentForm
                  idPrefix="consultation"
                  variant="light"
                  compact
                  consultation
                  className="border-0 bg-transparent p-0 shadow-none"
                  title="Consultation Request"
                  description="Share your goals and our team will arrange a consultation with the right specialists."
                  submitLabel="BOOK CONSULTATION"
                  showPriorityBadge
                  showServiceField={false}
                  showPreferredContact={false}
                />
              </div>
            </Reveal>
            <Reveal delay={0.08} className="h-full w-full">
              <div className="flex h-full w-full flex-col items-center gap-5">
                {/* <div className="relative -mt-6 h-[200px] w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-[#0A0F1C]/8 bg-white shadow-[0_32px_80px_rgba(10,15,28,0.1)] sm:-mt-0 sm:h-[450px]">
                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background: `
                        radial-gradient(
                          ellipse 55% 45% at 0% 45%,
                          rgba(255, 107, 44, 0.16) 0%,
                          rgba(255, 180, 150, 0.11) 35%,
                          rgba(255, 220, 205, 0.05) 55%,
                          transparent 75%
                        )
                      `,
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background: `
                      radial-gradient(
                        ellipse 60% 40% at 15% 6%,
                        rgba(255, 107, 44, 0.12) 11%,
                        rgba(255, 190, 165, 0.07) 55%,
                        transparent 75% 
                      )
                    `,
                    }}
                  />

                  <Image
                    src="/images/contact-doodle.gif"
                    alt=""
                    fill
                    unoptimized
                    className="relative z-20 object-contain mix-blend-multiply"
                  />
                </div> */}

                <ContactMap className="min-h-[220px] w-full flex-1" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
