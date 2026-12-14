"use client";

import { VISION_CONTENT } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Vision() {
  return (
    <section
      id="vision"
      className="bg-[#101010] py-28 text-white md:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-[#8A8A8A] uppercase">
            06 — {VISION_CONTENT.heading}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-8 max-w-5xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            &ldquo;{VISION_CONTENT.statement}&rdquo;
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 border-t border-white/15 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="font-mono text-[11px] leading-[1.8] tracking-[0.18em] text-[#8A8A8A] uppercase">
                Curiosity.
                <br />
                Execution.
                <br />
                Courage to Build.
              </p>
            </Reveal>
          </div>

          <div className="space-y-6 text-lg leading-[1.75] text-[#D4D4D4] lg:col-span-8 md:text-xl">
            {VISION_CONTENT.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.12 + index * 0.06}>
                <p className={index === 0 ? "text-white font-medium" : ""}>
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
