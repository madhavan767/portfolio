"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_CONTENT } from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-[#E8E8E8] bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
                04 — {EXPERIENCE_CONTENT.heading}
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-4xl md:text-[2.6rem]">
                &ldquo;{EXPERIENCE_CONTENT.subheading}&rdquo;
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 border border-[#111111] bg-white px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-white"
            >
              <span>Detailed Experience Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* 2x2 Architectural Grid */}
        <StaggerGroup className="mt-14 grid border-t border-l border-[#E8E8E8] md:grid-cols-2">
          {EXPERIENCE_CONTENT.categories.map((category) => (
            <StaggerItem
              key={category.index}
              className="flex flex-col justify-between border-r border-b border-[#E8E8E8] bg-white p-8 transition-colors duration-300 hover:bg-[#F5F5F5]/60 sm:p-11"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#777777]">
                    DOMAIN {category.index}
                  </span>
                  <span
                    className="h-2 w-2 border border-[#111111]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[#111111] sm:text-2xl">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-[#555555]">
                  {category.summary}
                </p>
              </div>

              <ul className="mt-8 space-y-3 border-t border-[#E8E8E8] pt-6">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-[1.6] text-[#111111] md:text-[15px]"
                  >
                    <span
                      className="mt-2.5 h-[1px] w-3 shrink-0 bg-[#111111]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
