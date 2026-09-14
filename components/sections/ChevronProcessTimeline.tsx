"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

export type ChevronProcessStep = {
  title: string;
  description?: string;
};

/* =========================================================
   CHEVRON CONTENT
========================================================= */

function ChevronStepContent({
  title,
  description,
}: ChevronProcessStep) {
  return (
    <div className="px-1">
      <h3 className="text-sm font-extrabold leading-tight text-[#0A0F1C] sm:text-base lg:text-[0.95rem] xl:text-base">
        {title}
      </h3>

      {description ? (
        <p className="mt-0.5 text-[0.6875rem] leading-4 text-[#334155] sm:text-xs lg:leading-5">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* =========================================================
   DESKTOP STEP CARD
========================================================= */

function DesktopStepCard({
  step,
  position,
  index,
  progress,
  total,
}: {
  step: ChevronProcessStep;
  position: "first" | "middle" | "last";
  index: number;
  progress: MotionValue<number>;
  total: number;
}) {
  const denominator = Math.max(total - 1, 1);
  const isFirst = index === 0;

  /*
   * 6 cards:
   *
   * Card 1 = always visible
   * Card 2 = 0%  → 20%
   * Card 3 = 20% → 40%
   * Card 4 = 40% → 60%
   * Card 5 = 60% → 80%
   * Card 6 = 80% → 100%
   */

  const start = isFirst ? 0 : (index - 1) / denominator;
  const end = isFirst ? 0 : index / denominator;

  const opacity = useTransform(
    progress,
    isFirst ? [0, 1] : [start, end],
    isFirst ? [1, 1] : [0, 1]
  );

  const x = useTransform(
    progress,
    isFirst ? [0, 1] : [start, end],
    isFirst ? [0, 0] : [60, 0]
  );

  return (
    <motion.div
      style={{
        opacity,
        x,
        zIndex: total - index,
      }}
      className={`process-chevron-item process-chevron-item--${position}`}
    >
      <div
        className={`process-chevron-shell process-chevron-shell--${position}`}
      >
        <div
          className={`process-chevron-step process-chevron-step--${position}`}
        >
          <ChevronStepContent
            title={step.title}
            description={step.description}
          />
        </div>
      </div>
    </motion.div>
  );
}

/* =========================================================
   MAIN TIMELINE
========================================================= */

export function ChevronProcessTimeline({
  steps,
  heading,
}: {
  steps: ChevronProcessStep[];
  heading: string;
}) {
  const lastIndex = steps.length - 1;

  /* =======================================================
     STICKY BANNER SETTINGS
  ======================================================= */

const STICKY_TOP = 120; 
  /*
   * Complete visible banner height.
   *
   * The heading and cards are both inside this
   * sticky container.
   */
  const BANNER_HEIGHT = 300;

  /*
   * Scroll distance for each card transition.
   *
   * Lower number = faster card animation.
   */
  const SCROLL_PER_CARD = 25;

  const pinRef = useRef<HTMLDivElement>(null);

  const totalTransitions = Math.max(steps.length - 1, 1);

  /*
   * The outer section provides the scroll distance.
   * The actual banner remains sticky.
   */
  const sectionHeight = `calc(${BANNER_HEIGHT}px + ${
    totalTransitions * SCROLL_PER_CARD
  }vh)`;

  /* =======================================================
     SCROLL PROGRESS
  ======================================================= */

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: [
      `start ${STICKY_TOP}px`,
      `end ${STICKY_TOP + BANNER_HEIGHT}px`,
    ],
  });

  /*
   * Smooth card movement.
   */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 45,
    mass: 0.25,
  });

  return (
    <>
      {/* ===================================================
          DESKTOP
      =================================================== */}

      <section
        ref={pinRef}
        className="relative hidden lg:block"
        style={{
          height: sectionHeight,
        }}
      >
        {/* =================================================
            COMPLETE STICKY BANNER

            Heading + cards are BOTH inside this element.
            Therefore the heading stays fixed while the
            cards animate.
        ================================================= */}

        <div 
  className="
    sticky 
    top-24
    z-10
    h-[300px]
    w-full
    overflow-hidden
    bg-white
  "
> 
          {/* =================================================
              FIXED HEADING
          ================================================= */}

          <div
            className="
              absolute
              inset-x-0
              top-7
              z-20
              flex
              justify-center
              px-4
              text-center
            "
          >
            <h2
              className="
                font-[family-name:var(--font-inter)]
                text-3xl
                font-extrabold
                tracking-tight
                text-[#0A0F1C]
                sm:text-4xl
              "
            >
              {heading}
            </h2>
          </div>

          {/* =================================================
              ANIMATING CHEVRON CARDS
          ================================================= */}

          <div
            className="
              absolute
              inset-x-0
              bottom-8
              w-full
              overflow-hidden
            "
          >
            <div className="process-chevron-track flex w-full items-center">
              {steps.map((step, index) => {
                const position =
                  index === 0
                    ? "first"
                    : index === lastIndex
                    ? "last"
                    : "middle";

                return (
                  <DesktopStepCard
                    key={step.title}
                    step={step}
                    position={position}
                    index={index}
                    progress={smoothProgress}
                    total={steps.length}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          MOBILE
      =================================================== */}

      <div className="process-chevron-track-mobile flex flex-col gap-2 lg:hidden">
        {steps.map((step, index) => {
          const position =
            index === lastIndex ? "last" : "arrow";

          return (
            <Reveal
              key={step.title}
              className="process-chevron-item-mobile"
            >
              <div
                className={`process-chevron-shell-mobile process-chevron-shell-mobile--${position}`}
              >
                <div
                  className={`process-chevron-step-mobile process-chevron-step-mobile--${position}`}
                >
                  <ChevronStepContent
                    title={step.title}
                    description={step.description}
                  />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
