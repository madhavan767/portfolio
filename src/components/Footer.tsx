import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOOTER_CONTENT, NAVIGATION_ITEMS } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#E8E8E8] bg-white text-[#111111]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Left Identity */}
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="inline-block text-2xl font-semibold tracking-[-0.04em] text-[#111111]"
            >
              {FOOTER_CONTENT.monogram}
            </Link>
            <div className="mt-5 space-y-1">
              <p className="text-lg font-medium tracking-[-0.01em] text-[#111111]">
                {FOOTER_CONTENT.name}
              </p>
              <p className="text-sm text-[#777777]">{FOOTER_CONTENT.designation}</p>
              <p className="text-sm text-[#111111]">{FOOTER_CONTENT.company}</p>
            </div>
          </div>

          {/* Middle Quick Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#777777] transition-colors hover:text-[#111111]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/ventures"
                  className="text-[#777777] transition-colors hover:text-[#111111]"
                >
                  All Ventures
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="text-[#777777] transition-colors hover:text-[#111111]"
                >
                  Expertise
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Company Website */}
          <div className="md:col-span-3 md:text-right">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
              Company Website
            </p>
            <a
              href={FOOTER_CONTENT.companyWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] underline decoration-[#E8E8E8] underline-offset-4 transition-colors hover:decoration-[#111111]"
            >
              <span>{FOOTER_CONTENT.companyWebsite}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E8E8E8] pt-8 text-xs text-[#777777] sm:flex-row sm:items-center">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
            India — Technology Entrepreneurship &amp; Product Innovation
          </p>
        </div>
      </div>
    </footer>
  );
}
