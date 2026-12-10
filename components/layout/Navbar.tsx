"use client";

import React, { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "connectivity", label: "Connectivity" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "future-city", label: "Future City" },
  { id: "legacy", label: "Legacy" },
];

export function Navbar() {
  const { scrollToSection } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        // Account for GSAP .pin-spacer wrapper if a section is pinned
        const anchor = (el.closest(".pin-spacer") as HTMLElement | null) || el;
        const docTop = anchor.getBoundingClientRect().top + window.scrollY;
        if (docTop <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-[#cecfd1]/70">
      <div className="max-w-[1920px] mx-auto h-[52px] px-4 sm:px-8 lg:px-14 flex items-center justify-between">
        {/* Compact Original Brand Identity */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
          aria-label="Global Navi Mumbai — Scroll to top"
        >
          <img
            src="/assets/logos/global-wordmark.webp"
            alt="Global Navi Mumbai"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-7 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1 font-futura-medium uppercase whitespace-nowrap text-[11px] lg:text-[13px] tracking-[0.1em] lg:tracking-[0.14em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f] ${
                  isActive
                    ? "text-[#f6851f]"
                    : "text-[#414143] hover:text-[#f6851f]"
                }`}
                aria-current={isActive ? "true" : undefined}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#f6851f] transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#414143] hover:text-[#f6851f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
        >
          <svg
            width="22"
            height="16"
            viewBox="0 0 22 16"
            fill="none"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path
                d="M3 1L19 15M19 1L3 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <>
                <line
                  x1="1"
                  y1="2"
                  x2="21"
                  y2="2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="1"
                  y1="8"
                  x2="21"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="1"
                  y1="14"
                  x2="21"
                  y2="14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-t border-[#cecfd1]/70 px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`py-2.5 px-2 font-futura-medium uppercase text-sm tracking-[0.14em] border-l-2 transition-colors ${
                  isActive
                    ? "text-[#f6851f] border-[#f6851f] bg-[#f4f5f5]/60"
                    : "text-[#414143] border-transparent hover:text-[#f6851f]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
