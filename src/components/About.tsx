"use client";

import { ABOUT_CONTENT, BRAND_IDENTITY } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[#E8E8E8] bg-[#F5F5F5] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
            01 — {ABOUT_CONTENT.heading}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={0.08}>
                <h2 className="text-3xl font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-4xl">
                  &ldquo;{ABOUT_CONTENT.subheading}&rdquo;
                </h2>
              </Reveal>

              {/* Minimal Brand Visual / Executive Index Block */}
              <Reveal delay={0.16}>
                <div className="mt-10 border border-[#E8E8E8] bg-white p-8">
                  <div className="flex items-center justify-between border-b border-[#E8E8E8] pb-5">
                    <span className="text-2xl font-semibold tracking-[-0.04em] text-[#111111]">
                      {BRAND_IDENTITY.monogram}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#777777] uppercase">
                      Founder Thesis
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-[1.7] text-[#555555]">
                    {ABOUT_CONTENT.personalStatement}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E8E8E8] pt-5 text-xs">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                        Role
                      </span>
                      <span className="mt-1 block font-medium text-[#111111]">
                        Founder &amp; CEO
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                        Venture Studio
                      </span>
                      <span className="mt-1 block font-medium text-[#111111]">
                        WWI Pvt. Ltd.
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7">
            <div className="space-y-7 text-lg leading-[1.75] text-[#262626] md:text-[19px]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.08 + index * 0.05}>
                  <p className={index === 0 ? "text-xl font-medium text-[#111111] md:text-2xl md:leading-[1.5]" : ""}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
