import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AssetPlaceholder } from "@/components/AssetPlaceholder";
import { VENTURES, VENTURES_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Ventures & Innovations",
  description:
    "Explore venture initiatives led by Venkat Nalla across EdTech, AI, DeepTech, AI Security, Supply Chain Intelligence, IoT, and Esports.",
  alternates: {
    canonical: "/ventures",
  },
};

export default function VenturesIndexPage() {
  return (
    <div className="bg-white pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Link
          href="/#ventures"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#777777] uppercase transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mt-10 border-b border-[#E8E8E8] pb-12">
          <p className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
            Venture Dossiers
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-5xl md:text-6xl">
            {VENTURES_CONTENT.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-[1.7] text-[#555555]">
            &ldquo;{VENTURES_CONTENT.subheading}&rdquo;
          </p>
        </header>

        <div className="divide-y divide-[#E8E8E8]">
          {VENTURES.map((venture) => (
            <article
              key={venture.slug}
              className="group grid gap-10 py-14 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <AssetPlaceholder
                  src={venture.image}
                  alt={venture.imageAlt}
                  label={venture.name}
                  aspectClassName="aspect-[4/3]"
                />
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#777777]">
                    VENTURE {venture.index}
                  </span>
                  <span className="font-mono text-xs tracking-[0.14em] text-[#111111] uppercase">
                    {venture.category}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#111111] sm:text-3xl">
                  {venture.title}
                </h2>

                <p className="mt-4 text-base leading-[1.75] text-[#555555]">
                  {venture.overview}
                </p>

                {venture.disclaimer ? (
                  <p className="mt-4 border-l-2 border-[#E8E8E8] pl-3 text-xs leading-[1.6] text-[#777777]">
                    {venture.disclaimer}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap gap-2">
                  {venture.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="border border-[#E8E8E8] bg-[#F5F5F5] px-3 py-1 text-xs text-[#262626]"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href={`/ventures/${venture.slug}`}
                    className="inline-flex items-center gap-2 border border-[#111111] bg-[#111111] px-6 py-3 text-xs font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-white hover:text-[#111111]"
                  >
                    <span>Explore {venture.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 border-t border-[#E8E8E8] pt-8 font-mono text-[11px] tracking-[0.12em] text-[#777777]">
          {VENTURES_CONTENT.stageDisclosure}
        </p>
      </div>
    </div>
  );
}
