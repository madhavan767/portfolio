"use client";

import { useState } from "react";
import Image from "next/image";
import { BRAND_IDENTITY } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PortraitFrameProps {
  src?: string;
  alt?: string;
  aspectClassName?: string;
  className?: string;
  monochrome?: boolean;
  priority?: boolean;
  caption?: string;
}

/**
 * Clearly replaceable executive portrait component.
 * Replace `public/images/venkat-nalla-portrait.jpeg` or pass a custom `src` prop.
 */
export function PortraitFrame({
  src = BRAND_IDENTITY.portrait.src,
  alt = BRAND_IDENTITY.portrait.alt,
  aspectClassName = "aspect-[4/5]",
  className,
  monochrome = true,
  priority = false,
  caption,
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={cn("group relative", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden border border-[#E8E8E8] bg-[#101010]",
          aspectClassName
        )}
      >
        {!hasError ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 520px"
            onError={() => setHasError(true)}
            className={cn(
              "object-cover object-top transition-all duration-700 ease-out",
              monochrome
                ? "grayscale contrast-[1.06] brightness-[0.98] group-hover:grayscale-0 group-hover:contrast-100"
                : ""
            )}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#101010] p-8 text-center text-white">
            <span className="font-mono text-xs tracking-[0.22em] text-[#777777] uppercase">
              Replaceable Portrait Asset
            </span>
            <span className="mt-3 text-4xl font-semibold tracking-tight">
              {BRAND_IDENTITY.monogram}
            </span>
            <span className="mt-2 text-xs text-[#A3A3A3]">
              {BRAND_IDENTITY.portrait.replaceableHint}
            </span>
          </div>
        )}

        {/* Subtle editorial frame vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/25 via-transparent to-transparent opacity-80"
        />

        {/* Minimal corner index tag */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono tracking-[0.16em] text-white/85 uppercase">
          <span>{BRAND_IDENTITY.name}</span>
          <span>{BRAND_IDENTITY.location}</span>
        </div>
      </div>

      {caption ? (
        <figcaption className="mt-3 text-xs text-[#777777]">
          <span>{caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
