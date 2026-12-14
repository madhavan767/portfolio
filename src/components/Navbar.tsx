"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND_IDENTITY, NAVIGATION_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const mobileOpen = openedOnPath === pathname;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAVIGATION_ITEMS.map((item) => item.sectionId);
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0.05,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [isHome]);

  const isNavItemActive = (sectionId: string, routeHref?: string) => {
    if (!isHome) {
      if (routeHref && pathname.startsWith(routeHref)) return true;
      return false;
    }
    return activeSection === sectionId;
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-[#E8E8E8] bg-white/95 backdrop-blur-sm"
          : "border-b border-transparent bg-white/90 backdrop-blur-xs"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 md:px-10">
        {/* Left: Minimal Monogram */}
        <Link
          href="/#home"
          className="group inline-flex items-baseline gap-2.5 text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          aria-label="Venkat Nalla Home"
        >
          <span className="text-xl font-semibold tracking-[-0.04em]">
            {BRAND_IDENTITY.monogram}
          </span>
          <span className="hidden text-xs font-mono tracking-[0.14em] text-[#777777] uppercase sm:inline-block transition-colors group-hover:text-[#111111]">
            {BRAND_IDENTITY.name}
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          <ul className="flex items-center gap-7">
            {NAVIGATION_ITEMS.map((item) => {
              const active = isNavItemActive(item.sectionId, item.routeHref);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative py-1 text-[13px] tracking-[0.02em] transition-colors duration-200",
                      active
                        ? "font-medium text-[#111111]"
                        : "text-[#777777] hover:text-[#111111]"
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "nav-underline"}
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/#contact"
            className="group inline-flex items-center gap-1.5 border border-[#111111] bg-[#111111] px-4 py-2 text-xs font-medium tracking-[0.04em] text-white transition-colors duration-200 hover:bg-white hover:text-[#111111]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() =>
            setOpenedOnPath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E8E8] text-[#111111] transition-colors hover:border-[#111111] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#E8E8E8] bg-white px-6 py-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAVIGATION_ITEMS.map((item) => {
                const active = isNavItemActive(item.sectionId, item.routeHref);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenedOnPath(null)}
                    className={cn(
                      "flex items-center justify-between border-b border-[#F5F5F5] py-3.5 text-base transition-colors",
                      active
                        ? "font-medium text-[#111111]"
                        : "text-[#777777] hover:text-[#111111]"
                    )}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#111111]">
                        Active
                      </span>
                    ) : null}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Link
                  href="/#contact"
                  onClick={() => setOpenedOnPath(null)}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#111111] px-5 py-3 text-sm font-medium text-white"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
