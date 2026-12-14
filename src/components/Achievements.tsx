"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ACHIEVEMENTS_CONTENT } from "@/data/portfolio";
import { Collaborations } from "./Collaborations";
import { Reveal } from "./MotionPrimitives";

export function Achievements() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const engagementItem = ACHIEVEMENTS_CONTENT.items.find(
    (item) => item.index === "03"
  );

  const scrollTimeline = (direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const step = Math.min(420, container.clientWidth * 0.8);
    container.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="achievements"
      className="border-b border-[#E8E8E8] bg-[#F5F5F5] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
                05 — {ACHIEVEMENTS_CONTENT.heading}
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-4xl md:text-[2.6rem]">
                &ldquo;{ACHIEVEMENTS_CONTENT.subheading}&rdquo;
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTimeline("prev")}
                aria-label="Scroll timeline left"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E8E8] bg-white text-[#111111] transition-colors hover:border-[#111111]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTimeline("next")}
                aria-label="Scroll timeline right"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E8E8] bg-white text-[#111111] transition-colors hover:border-[#111111]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Horizontal Editorial Timeline Track */}
        <Reveal delay={0.1}>
          <div
            ref={scrollContainerRef}
            className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
            aria-label="Achievements and collaborations editorial timeline"
          >
            {ACHIEVEMENTS_CONTENT.items.map((item) => {
              const isPromptWars = item.index === "02";

              return (
                <article
                  key={item.index}
                  className={`flex min-w-[85vw] snap-start flex-col justify-between border p-7 sm:min-w-[380px] sm:p-9 lg:min-w-[420px] ${
                    isPromptWars
                      ? "border-[#101010] bg-[#101010] text-white"
                      : "border-[#E8E8E8] bg-white text-[#111111]"
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between border-b pb-4 ${
                        isPromptWars ? "border-white/15" : "border-[#E8E8E8]"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tracking-[0.2em] ${
                          isPromptWars ? "text-white" : "text-[#111111]"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
                          isPromptWars ? "text-[#A3A3A3]" : "text-[#777777]"
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {item.title}
                    </h3>

                    <p
                      className={`mt-4 text-sm leading-[1.7] ${
                        isPromptWars ? "text-[#D4D4D4]" : "text-[#555555]"
                      }`}
                    >
                      {item.description}
                    </p>

                    {item.highlights?.length ? (
                      <ul
                        className={`mt-6 space-y-2 border-t pt-5 text-xs leading-[1.6] ${
                          isPromptWars
                            ? "border-white/15 text-[#E5E5E5]"
                            : "border-[#E8E8E8] text-[#262626]"
                        }`}
                      >
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                                isPromptWars ? "bg-white" : "bg-[#111111]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.partners?.length ? (
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E8E8E8] pt-5">
                        {item.partners.map((partner) => (
                          <span
                            key={partner.name}
                            className="border border-[#E8E8E8] bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111]"
                          >
                            {partner.name}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* Replaceable Event / Visual Note */}
                  <div
                    className={`mt-8 border border-dashed px-4 py-3 font-mono text-[10px] tracking-[0.14em] uppercase ${
                      isPromptWars
                        ? "border-white/25 text-[#A3A3A3]"
                        : "border-[#E8E8E8] text-[#777777]"
                    }`}
                  >
                    {item.imagePlaceholderNote}
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        {/* Dedicated Industry & Technology Engagement Matrix */}
        {engagementItem ? (
          <Collaborations engagementItem={engagementItem} />
        ) : null}
      </div>
    </section>
  );
}
