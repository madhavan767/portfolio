"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Venture } from "@/data/portfolio";
import { AssetPlaceholder } from "./AssetPlaceholder";

interface VentureModalProps {
  venture: Venture | null;
  onClose: () => void;
}

export function VentureModal({ venture, onClose }: VentureModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!venture) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [venture, onClose]);

  return (
    <AnimatePresence>
      {venture ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="venture-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101010]/70 backdrop-blur-[2px]"
          />

          {/* Modal Panel */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#E8E8E8] bg-white"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8E8E8] bg-white/95 px-6 py-4 backdrop-blur-xs md:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.18em] text-[#777777]">
                  VENTURE {venture.index}
                </span>
                <span className="text-[#E8E8E8]" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-xs tracking-[0.14em] text-[#111111] uppercase">
                  {venture.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close venture details"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#E8E8E8] text-[#111111] transition-colors hover:border-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              <div className="grid gap-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <AssetPlaceholder
                    src={venture.image}
                    alt={venture.imageAlt}
                    label={venture.name}
                    aspectClassName="aspect-[4/3]"
                  />
                  <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-[#777777]">
                    {venture.stageNote}
                  </p>
                </div>

                <div className="md:col-span-6">
                  <h3
                    id="venture-modal-title"
                    className="text-2xl font-semibold tracking-[-0.02em] text-[#111111] sm:text-3xl"
                  >
                    {venture.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.75] text-[#444444] md:text-base">
                    {venture.overview}
                  </p>

                  {venture.disclaimer ? (
                    <div className="mt-5 border-l-2 border-[#111111] bg-[#F5F5F5] px-4 py-3 text-xs leading-[1.6] text-[#555555]">
                      {venture.disclaimer}
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Focus Areas */}
              <div className="mt-8 border-t border-[#E8E8E8] pt-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#777777] uppercase">
                  Key Focus Areas
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {venture.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 border border-[#E8E8E8] bg-[#F5F5F5]/60 px-4 py-3 text-sm text-[#111111]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#111111]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E8E8] pt-6">
                <Link
                  href={`/ventures/${venture.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#262626]"
                >
                  <span>Open Full Venture Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-[#E8E8E8] px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:border-[#111111]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
