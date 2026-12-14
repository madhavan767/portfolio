"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import {
  VENTURES,
  VENTURES_CONTENT,
  VENTURE_FILTERS,
  type Venture,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { Reveal } from "./MotionPrimitives";
import { VentureModal } from "./VentureModal";

export function Ventures() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof VENTURE_FILTERS)[number]>("All");
  const [selectedVenture, setSelectedVenture] = useState<Venture | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredVentures =
    activeFilter === "All"
      ? VENTURES
      : VENTURES.filter((v) => v.filterGroup === activeFilter);

  return (
    <section
      id="ventures"
      className="border-b border-[#E8E8E8] bg-[#F5F5F5] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
                03 — {VENTURES_CONTENT.heading}
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-4xl md:text-[2.6rem]">
                &ldquo;{VENTURES_CONTENT.subheading}&rdquo;
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Link
              href="/ventures"
              className="group inline-flex items-center gap-2 border border-[#111111] bg-white px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-white"
            >
              <span>All Venture Dossiers</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Filter Bar */}
        <Reveal delay={0.12}>
          <div
            role="tablist"
            aria-label="Filter ventures by domain"
            className="mt-10 flex flex-wrap items-center gap-2 border-y border-[#E8E8E8] py-4"
          >
            {VENTURE_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "relative px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors",
                    active
                      ? "text-white"
                      : "text-[#777777] hover:bg-white hover:text-[#111111]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={
                        prefersReducedMotion ? undefined : "venture-filter-pill"
                      }
                      className="absolute inset-0 bg-[#111111]"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : null}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Venture Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredVentures.map((venture, idx) => {
            const isFeaturedLead = activeFilter === "All" && idx === 0;

            return (
              <Reveal
                key={venture.slug}
                delay={0.05 * idx}
                className={cn(isFeaturedLead ? "md:col-span-2" : "")}
              >
                <article
                  className={cn(
                    "group flex h-full flex-col justify-between border border-[#E8E8E8] bg-white transition-colors duration-300 hover:border-[#111111]",
                    isFeaturedLead ? "lg:grid lg:grid-cols-12" : ""
                  )}
                >
                  {/* Visual Column */}
                  <div
                    className={cn(
                      "overflow-hidden",
                      isFeaturedLead
                        ? "lg:col-span-6 lg:border-r lg:border-[#E8E8E8]"
                        : "border-b border-[#E8E8E8]"
                    )}
                  >
                    <AssetPlaceholder
                      src={venture.image}
                      alt={venture.imageAlt}
                      label={venture.name}
                      aspectClassName={
                        isFeaturedLead
                          ? "aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[380px]"
                          : "aspect-[4/3]"
                      }
                      className="border-0"
                    />
                  </div>

                  {/* Content Column */}
                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between p-7 sm:p-9",
                      isFeaturedLead ? "lg:col-span-6" : ""
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs tracking-[0.18em] text-[#777777]">
                          VENTURE {venture.index}
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.12em] text-[#111111] uppercase">
                          {venture.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-[#111111] sm:text-3xl">
                        {venture.title}
                      </h3>

                      <p className="mt-4 text-sm leading-[1.75] text-[#555555] md:text-base">
                        {venture.shortDescription}
                      </p>

                      {venture.disclaimer ? (
                        <p className="mt-4 border-l-2 border-[#E8E8E8] pl-3 text-xs leading-[1.6] text-[#777777]">
                          {venture.disclaimer}
                        </p>
                      ) : null}

                      {/* Focus Areas Tags */}
                      <div className="mt-6">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                          Key Focus Areas
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {venture.focusAreas.slice(0, 4).map((area) => (
                            <span
                              key={area}
                              className="border border-[#E8E8E8] bg-[#F5F5F5] px-2.5 py-1 text-xs text-[#262626]"
                            >
                              {area}
                            </span>
                          ))}
                          {venture.focusAreas.length > 4 ? (
                            <span className="border border-[#E8E8E8] bg-white px-2.5 py-1 font-mono text-xs text-[#777777]">
                              +{venture.focusAreas.length - 4} more
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E8] pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedVenture(venture)}
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#111111] uppercase transition-opacity hover:opacity-70"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Quick Overview</span>
                      </button>

                      <Link
                        href={`/ventures/${venture.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-[#111111] uppercase underline decoration-[#E8E8E8] underline-offset-4 transition-colors hover:decoration-[#111111]"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Stage Transparency Note */}
        <Reveal delay={0.1}>
          <p className="mt-10 font-mono text-[11px] tracking-[0.12em] text-[#777777]">
            {VENTURES_CONTENT.stageDisclosure}
          </p>
        </Reveal>
      </div>

      <VentureModal
        venture={selectedVenture}
        onClose={() => setSelectedVenture(null)}
      />
    </section>
  );
}
