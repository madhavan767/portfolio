"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { BRAND_IDENTITY } from "@/data/portfolio";
import { HeroEntrance } from "./MotionPrimitives";
import { PortraitFrame } from "./PortraitFrame";

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[#E8E8E8] bg-white pt-28 pb-20 md:pt-36 md:pb-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Top Metadata Bar */}
        <HeroEntrance delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E8E8] pb-5 text-[11px] font-mono tracking-[0.18em] text-[#777777] uppercase">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[#111111]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {BRAND_IDENTITY.location}
              </span>
              <span className="text-[#E8E8E8]" aria-hidden="true">
                /
              </span>
              <span>{BRAND_IDENTITY.company}</span>
            </div>
            <span className="text-[#111111]">
              {BRAND_IDENTITY.heroRolesLine}
            </span>
          </div>
        </HeroEntrance>

        {/* Main Asymmetric Grid */}
        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7">
            <HeroEntrance delay={0.12}>
              <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-[#111111] uppercase sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.95]">
                {BRAND_IDENTITY.name}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <p className="mt-8 max-w-2xl text-2xl font-normal leading-[1.3] tracking-[-0.02em] text-[#111111] sm:text-3xl">
                &ldquo;{BRAND_IDENTITY.primaryStatement}&rdquo;
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.28}>
              <div className="mt-8 max-w-xl space-y-4 text-base leading-[1.7] text-[#555555] md:text-[17px]">
                <p>{BRAND_IDENTITY.supportingStatement}</p>
                <p>{BRAND_IDENTITY.secondaryStatement}</p>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.35}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/#ventures"
                  className="group inline-flex items-center gap-2.5 bg-[#111111] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-white transition-colors duration-200 hover:bg-[#262626]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </Link>

                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2.5 border border-[#111111] bg-white px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-[#F5F5F5]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </HeroEntrance>

            {/* Focus Domains Strip */}
            <HeroEntrance delay={0.42}>
              <div className="mt-14 border-t border-[#E8E8E8] pt-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
                  Primary Focus Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#111111]">
                  {BRAND_IDENTITY.positioningThemes.map((theme) => (
                    <span
                      key={theme}
                      className="inline-flex items-center gap-2 text-[#555555]"
                    >
                      <span
                        className="h-1 w-1 bg-[#111111]"
                        aria-hidden="true"
                      />
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </HeroEntrance>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5">
            <HeroEntrance delay={0.22}>
              <PortraitFrame
                priority
                monochrome
                aspectClassName="aspect-[4/5]"
                caption={BRAND_IDENTITY.company}
              />
              <div className="mt-5 flex items-center justify-between border-t border-[#E8E8E8] pt-4 text-xs text-[#777777]">
                <span>Official Company</span>
                <a
                  href={BRAND_IDENTITY.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#111111] hover:underline"
                >
                  <span>wwi.org.in</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
