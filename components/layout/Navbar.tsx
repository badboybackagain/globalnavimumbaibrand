"use client";

import React, { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { useLeadModal } from "@/components/lead/LeadContext";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "connectivity", label: "Connectivity" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "future-city", label: "Future City" },
  { id: "legacy", label: "Legacy" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { scrollToSection } = useSmoothScroll();
  const { openModal } = useLeadModal();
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
      <div className="max-w-[1920px] mx-auto h-[64px] px-3 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-2 sm:gap-4">
        {/* Compact Original Brand Identity */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center shrink-0 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
          aria-label="Global Navi Mumbai — Scroll to top"
        >
          <img
            src="/assets/logos/global-wordmark.webp"
            alt="Global Navi Mumbai"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-6 min-[360px]:h-7 xl:h-8 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation Links Centered + Single CTA on Right (>= 1024px) */}
        <div className="hidden lg:flex flex-1 items-center min-w-0">
          <nav
            aria-label="Primary Navigation"
            className="flex-1 flex items-center justify-center gap-4 xl:gap-7 2xl:gap-9 px-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative min-h-[44px] inline-flex items-center py-1.5 font-futura-medium uppercase whitespace-nowrap text-[11.5px] xl:text-[13px] tracking-[0.08em] xl:tracking-[0.12em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f] ${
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

          {/* Single Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openModal()}
              className="inline-flex items-center px-4 xl:px-5 py-2 bg-[#f6851f] hover:bg-[#d43f27] text-white font-futura-medium uppercase whitespace-nowrap text-[11px] xl:text-[12px] tracking-[0.12em] xl:tracking-[0.14em] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* Mobile Quick Enquire Now + Hamburger Button (< 1024px) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="inline-flex items-center px-3 sm:px-3.5 py-2 bg-[#f6851f] hover:bg-[#d43f27] text-white font-futura-medium uppercase whitespace-nowrap text-[10px] sm:text-[11px] leading-none tracking-[0.09em] sm:tracking-[0.11em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
          >
            Enquire Now
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] text-[#414143] hover:text-[#f6851f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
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
      </div>

      {/* Mobile & Tablet Dropdown Drawer (< 1024px) */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          data-lenis-prevent
          className="lg:hidden bg-white border-t border-[#cecfd1]/70 px-4 py-3 flex flex-col gap-1 max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`min-h-[44px] flex items-center py-2.5 px-2 font-futura-medium uppercase text-sm tracking-[0.14em] border-l-2 transition-colors ${
                  isActive
                    ? "border-[#f6851f] text-[#f6851f] bg-[#fef1ea]/40"
                    : "border-transparent text-[#414143] hover:text-[#f6851f]"
                }`}
                aria-current={isActive ? "true" : undefined}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#cecfd1]/70">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal();
              }}
              className="w-full min-h-[44px] py-3 px-4 bg-[#f6851f] hover:bg-[#d43f27] text-white font-futura-medium uppercase text-xs tracking-[0.14em] cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
