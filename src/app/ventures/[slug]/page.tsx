import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AssetPlaceholder } from "@/components/AssetPlaceholder";
import { BRAND_IDENTITY, VENTURES } from "@/data/portfolio";

interface VenturePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VENTURES.map((venture) => ({ slug: venture.slug }));
}

export async function generateMetadata({
  params,
}: VenturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const venture = VENTURES.find((v) => v.slug === slug);

  if (!venture) {
    return {
      title: "Venture Not Found",
    };
  }

  return {
    title: venture.title,
    description: venture.shortDescription,
    alternates: {
      canonical: `/ventures/${venture.slug}`,
    },
    openGraph: {
      title: `${venture.title} | ${BRAND_IDENTITY.name}`,
      description: venture.shortDescription,
      images: [
        {
          url: venture.image,
          alt: venture.imageAlt,
        },
      ],
    },
  };
}

export default async function VentureDetailPage({ params }: VenturePageProps) {
  const { slug } = await params;
  const currentIndex = VENTURES.findIndex((v) => v.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const venture = VENTURES[currentIndex];
  const nextVenture = VENTURES[(currentIndex + 1) % VENTURES.length];

  return (
    <article className="bg-white pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/ventures"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#777777] uppercase transition-colors hover:text-[#111111]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Ventures</span>
          </Link>

          <span className="font-mono text-xs tracking-[0.18em] text-[#777777] uppercase">
            Venture {venture.index} / {VENTURES.length.toString().padStart(2, "0")}
          </span>
        </div>

        {/* Title Header */}
        <header className="mt-10 border-b border-[#E8E8E8] pb-12">
          <p className="font-mono text-xs tracking-[0.2em] text-[#777777] uppercase">
            {venture.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-5xl md:text-6xl">
            {venture.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-[1.7] text-[#555555] md:text-xl">
            {venture.shortDescription}
          </p>
        </header>

        {/* Visual + Detailed Overview */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <AssetPlaceholder
              src={venture.image}
              alt={venture.imageAlt}
              label={venture.name}
              aspectClassName="aspect-[4/3]"
            />
            <div className="mt-4 flex items-center justify-between border-t border-[#E8E8E8] pt-4 text-xs text-[#777777]">
              <span>{venture.stageNote}</span>
              <span className="font-mono text-[11px] uppercase">
                {BRAND_IDENTITY.companyShort}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#777777] uppercase">
              Initiative Overview
            </h2>
            <p className="mt-4 text-base leading-[1.8] text-[#262626] md:text-[17px]">
              {venture.overview}
            </p>

            <div className="mt-8 border-t border-[#E8E8E8] pt-6">
              <h3 className="font-mono text-xs tracking-[0.2em] text-[#777777] uppercase">
                Visual &amp; Product Direction
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#555555]">
                {venture.visualDirection}
              </p>
            </div>

            {venture.disclaimer ? (
              <div className="mt-8 border-l-2 border-[#111111] bg-[#F5F5F5] p-5 text-xs leading-[1.7] text-[#444444]">
                {venture.disclaimer}
              </div>
            ) : null}
          </div>
        </div>

        {/* Key Focus Areas */}
        <section className="mt-16 border-t border-[#E8E8E8] pt-12">
          <h2 className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
            Key Focus Areas
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {venture.focusAreas.map((area, idx) => (
              <div
                key={area}
                className="flex items-start gap-4 border border-[#E8E8E8] bg-[#F5F5F5]/60 p-5"
              >
                <span className="font-mono text-xs text-[#777777]">
                  {(idx + 1).toString().padStart(2, "0")}
                </span>
                <p className="text-sm font-medium leading-[1.5] text-[#111111]">
                  {area}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Venture + Collaboration CTA */}
        <div className="mt-16 grid gap-6 border-t border-[#E8E8E8] pt-12 md:grid-cols-2">
          <div className="border border-[#E8E8E8] bg-[#F5F5F5] p-8">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#777777] uppercase">
              Discuss This Initiative
            </p>
            <h3 className="mt-3 text-xl font-medium text-[#111111]">
              Interested in collaborating on {venture.name}?
            </h3>
            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center gap-2 bg-[#111111] px-5 py-3 text-xs font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#262626]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Link
            href={`/ventures/${nextVenture.slug}`}
            className="group flex flex-col justify-between border border-[#E8E8E8] bg-white p-8 transition-colors hover:border-[#111111]"
          >
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#777777] uppercase">
              Next Venture — {nextVenture.index}
            </span>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#111111]">
                  {nextVenture.title}
                </h3>
                <p className="mt-1 text-xs text-[#777777]">
                  {nextVenture.category}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#111111] transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
