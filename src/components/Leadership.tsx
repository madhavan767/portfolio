"use client";

import { ArrowUpRight } from "lucide-react";
import { LEADERSHIP_CONTENT } from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

export function Leadership() {
  return (
    <section
      id="leadership"
      className="border-b border-[#E8E8E8] bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
            02 — {LEADERSHIP_CONTENT.heading}
          </p>
        </Reveal>

        {/* Distinctive Company Identity Monolith */}
        <Reveal delay={0.08}>
          <div className="mt-10 grid overflow-hidden border border-[#101010] bg-[#101010] text-white lg:grid-cols-12">
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7 lg:border-r lg:border-white/15">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center border border-white/25 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase">
                    WWI. — Company Identity
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#A3A3A3] uppercase">
                    {LEADERSHIP_CONTENT.designation}
                  </span>
                </div>

                <h2 className="mt-8 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
                  {LEADERSHIP_CONTENT.company}
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[#D4D4D4] md:text-[17px]">
                  {LEADERSHIP_CONTENT.description}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-7">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
                    Company Philosophy
                  </span>
                  <p className="mt-1.5 text-lg font-medium tracking-[-0.01em] text-white">
                    &ldquo;{LEADERSHIP_CONTENT.philosophy}&rdquo;
                  </p>
                </div>

                <a
                  href={LEADERSHIP_CONTENT.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#101010] uppercase transition-colors duration-200 hover:bg-transparent hover:text-white"
                >
                  <span>Visit Official Website</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right Architectural Emblem & Mandate Summary */}
            <div className="flex flex-col justify-between bg-[#161616] p-8 sm:p-12 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#8A8A8A] uppercase">
                    Executive Mandate
                  </span>
                  <span className="font-mono text-[11px] text-[#8A8A8A]">
                    https://wwi.org.in
                  </span>
                </div>

                {/* Minimal geometric WWI monogram */}
                <div
                  className="my-10 flex h-28 items-center justify-between border border-white/10 bg-[#101010] px-7"
                  aria-label="Work Wizards Innovations company mark placeholder"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-semibold tracking-[-0.05em] text-white">
                      WWI.
                    </span>
                    <span className="text-xs font-mono tracking-[0.14em] text-[#8A8A8A] uppercase">
                      Pvt. Ltd.
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 bg-white" />
                    <span className="h-2.5 w-2.5 bg-white/40" />
                    <span className="h-2.5 w-2.5 border border-white/40" />
                    <span className="h-2.5 w-2.5 border border-white/40" />
                    <span className="h-2.5 w-2.5 bg-white" />
                    <span className="h-2.5 w-2.5 bg-white/40" />
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/15 pt-6 text-xs leading-[1.6] text-[#A3A3A3]">
                <p>
                  Leading strategy, product development, applied research, and
                  ecosystem collaborations across AI, EdTech, and DeepTech.
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#777777] uppercase">
                  {LEADERSHIP_CONTENT.logoPlaceholderNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Strategic Responsibilities Ledger */}
        <div className="mt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#E8E8E8] pb-5 sm:flex-row sm:items-end">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#111111]">
                Core Leadership Responsibilities
              </h3>
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#777777] uppercase">
                07 Strategic Pillars
              </span>
            </div>
          </Reveal>

          <StaggerGroup className="grid divide-y divide-[#E8E8E8] border-b border-[#E8E8E8] md:grid-cols-2 md:divide-y-0">
            {LEADERSHIP_CONTENT.responsibilities.map((item, idx) => (
              <StaggerItem
                key={item}
                className="flex items-start gap-5 border-b border-[#E8E8E8] py-6 md:odd:pr-10 md:even:border-l md:even:pl-10"
              >
                <span className="font-mono text-xs tracking-[0.15em] text-[#777777]">
                  0{idx + 1}
                </span>
                <p className="text-base leading-[1.6] text-[#111111]">{item}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
