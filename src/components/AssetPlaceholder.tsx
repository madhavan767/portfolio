"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AssetPlaceholderProps {
  src: string;
  alt: string;
  label?: string;
  aspectClassName?: string;
  className?: string;
  sizes?: string;
}

/**
 * Reusable editorial asset frame with clean fallback state if an image asset
 * is swapped out or missing during customization.
 */
export function AssetPlaceholder({
  src,
  alt,
  label,
  aspectClassName = "aspect-[4/3]",
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
}: AssetPlaceholderProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-[#E8E8E8] bg-[#F5F5F5]",
        aspectClassName,
        className
      )}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => setHasError(true)}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F5F5F5] p-6 text-center">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
            Replaceable Visual Asset
          </span>
          <span className="mt-2 text-sm font-medium text-[#111111]">
            {label ?? alt}
          </span>
          <span className="mt-1 font-mono text-[11px] text-[#777777]">{src}</span>
        </div>
      )}
    </div>
  );
}
