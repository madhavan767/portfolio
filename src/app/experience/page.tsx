import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  EXPERIENCE_CONTENT,
  LEADERSHIP_CONTENT,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience & Leadership",
  description:
    "Entrepreneurship, leadership, artificial intelligence research, product engineering, and technology community building by Venkat Nalla.",
  alternates: {
    canonical: "/experience",
  },
};

export default function ExperiencePage() {
  return (
    <div className="bg-white pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#777777] uppercase transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mt-10 border-b border-[#E8E8E8] pb-12">
          <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
            Executive Expertise
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-5xl md:text-6xl">
            {EXPERIENCE_CONTENT.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-[1.7] text-[#555555]">
            &ldquo;{EXPERIENCE_CONTENT.subheading}&rdquo;
          </p>
        </header>

        {/* Leadership Summary */}
        <section className="mt-14 border border-[#101010] bg-[#101010] p-8 text-white sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#A3A3A3] uppercase">
                {LEADERSHIP_CONTENT.designation}
              </span>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                {LEADERSHIP_CONTENT.company}
              </h2>
            </div>

            <a
              href={LEADERSHIP_CONTENT.companyWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white px-5 py-2.5 text-xs font-medium tracking-[0.06em] uppercase transition-colors hover:bg-white hover:text-[#101010]"
            >
              <span>wwi.org.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-[1.75] text-[#D4D4D4]">
            {LEADERSHIP_CONTENT.description}
          </p>

          <ul className="mt-8 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-2">
            {LEADERSHIP_CONTENT.responsibilities.map((item, idx) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#E5E5E5]">
                <span className="font-mono text-xs text-[#8A8A8A]">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Four Expertise Categories */}
        <section className="mt-16 grid border-t border-l border-[#E8E8E8] md:grid-cols-2">
          {EXPERIENCE_CONTENT.categories.map((category) => (
            <div
              key={category.index}
              className="border-r border-b border-[#E8E8E8] p-8 sm:p-10"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-[#777777]">
                DOMAIN {category.index}
              </span>
              <h2 className="mt-4 text-xl font-semibold text-[#111111] sm:text-2xl">
                {category.title}
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-[#555555]">
                {category.summary}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-[#E8E8E8] pt-5">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#111111]">
                    <span
                      className="mt-2.5 h-[1px] w-3 shrink-0 bg-[#111111]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
