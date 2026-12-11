"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ConnectivityHighlight {
  id: number;
  title: string;
  description: string;
  badgeSrc: string;
  badgeY: number;
  textX: number;
  titleY: number;
  descY: number;
  pathD: string;
  startDot: { cx: number; cy: number };
  endDot: { cx: number; cy: number };
}

const HIGHLIGHTS: ConnectivityHighlight[] = [
  {
    id: 1,
    title: "METRO LINE 12 A",
    description: "A new connection strengthening multimodal connectivity",
    badgeSrc: "/assets/icons/p2-badge-1.svg",
    badgeY: 188.0,
    textX: 1358.28,
    titleY: 184,
    descY: 219,
    pathD: "M543.46 232.18 L1196.28 232.18",
    startDot: { cx: 543.67, cy: 232.18 },
    endDot: { cx: 1196.07, cy: 232.18 },
  },
  {
    id: 2,
    title: "METRO LINE 12",
    description: "A new connection to Kalyan's emerging growth corridor.",
    badgeSrc: "/assets/icons/p2-badge-2.svg",
    badgeY: 316.1,
    textX: 1358.28,
    titleY: 312,
    descY: 347,
    pathD: "M664.22 317.78 L1113.01 317.78 L1113.01 354.7 L1200.33 354.7",
    startDot: { cx: 664.43, cy: 317.78 },
    endDot: { cx: 1200.13, cy: 354.7 },
  },
  {
    id: 3,
    title: "KHARGHAR LINK ROAD & KHARGHAR HILLS ROAD",
    description:
      "New internal road links envisioned to strengthen movement and accessibility within the evolving Kharghar region.",
    badgeSrc: "/assets/icons/p2-badge-3.svg",
    badgeY: 459.8,
    textX: 1358.28,
    titleY: 454,
    descY: 489,
    pathD: "M592.04 435.51 L1172.11 436.33 L1172.11 499.65 L1196.28 499.7",
    startDot: { cx: 592.24, cy: 435.5 },
    endDot: { cx: 1196.06, cy: 499.71 },
  },
  {
    id: 4,
    title: "AMANDOOT INTERCHANGE",
    description:
      "An interchange between Metro Line 12 A and upcoming Metro Line 12, opening up new regional travel possibilities.",
    badgeSrc: "/assets/icons/p2-badge-4.svg",
    badgeY: 620.2,
    textX: 1358.28,
    titleY: 616,
    descY: 651,
    pathD: "M647.93 500.28 L1132.37 500.28 L1132.37 656.56 L1196.28 656.56",
    startDot: { cx: 648.14, cy: 500.28 },
    endDot: { cx: 1196.07, cy: 656.56 },
  },
  {
    id: 5,
    title: "NH-48 ROAD EXPANSION",
    description:
      "Planned enhancements to strengthen movement across the wider region.",
    badgeSrc: "/assets/icons/p2-badge-5.svg",
    badgeY: 784.6,
    textX: 1358.28,
    titleY: 779,
    descY: 814,
    pathD: "M741.53 651.61 L1097.11 651.61 L1097.22 823.77 L1196.28 823.77",
    startDot: { cx: 741.74, cy: 651.61 },
    endDot: { cx: 1196.07, cy: 823.77 },
  },
  {
    id: 6,
    title: "KHARGHAR-TURBHE LINK ROAD",
    description:
      "A new shortcut to bigger possibilities. Designed to bring Turbhe and Kharghar closer through faster, more direct connectivity.",
    badgeSrc: "/assets/icons/p2-badge-6.svg",
    badgeY: 931.0,
    textX: 1360.15,
    titleY: 925,
    descY: 960,
    pathD:
      "M360.43 591.86 L360.84 753.58 L1031.23 753.58 L1031.33 976.01 L1196.28 976.01",
    startDot: { cx: 360.43, cy: 591.86 },
    endDot: { cx: 1196.07, cy: 976.01 },
  },
];

export function ConnectivitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP: Unified Smooth Cascading Map Exploration + Subtle Map Scroll Depth (No Pinned Stall)
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const mapWrap = sectionRef.current?.querySelector<HTMLElement>(".conn-map-wrap");

          // Subtle continuous scroll-linked map depth across viewport transit (keeps map edges crisp)
          if (mapWrap) {
            const mapParallax = gsap.timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
            mapParallax
              .fromTo(
                mapWrap,
                { yPercent: -1.2 },
                { yPercent: 0, duration: 0.43, ease: "none" },
                0
              )
              .to(mapWrap, { yPercent: 0, duration: 0.14, ease: "none" }, 0.43)
              .to(mapWrap, { yPercent: 1.2, duration: 0.43, ease: "none" }, 0.57);
          }

          // Smooth coordinated entrance & cascading 6-route line drawing wave (no dead wait / pop-in)
          const cascadeTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 74%",
              toggleActions: "play none none reverse",
            },
          });

          cascadeTl
            .fromTo(
              ".conn-map-wrap",
              { opacity: 0.15, x: -32 },
              { opacity: 1, x: 0, duration: 0.85, ease: "power3.out" },
              0
            )
            .fromTo(
              ".conn-heading-line",
              { yPercent: 108, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.78, stagger: 0.12 },
              0.08
            );

          HIGHLIGHTS.forEach((h, idx) => {
            const pathEl = sectionRef.current?.querySelector<SVGPathElement>(
              `#conn-line-${h.id}`
            );
            const groupSelector = `#conn-group-${h.id}`;
            const startDotSelector = `.conn-start-dot-${h.id}`;
            const endDotSelector = `.conn-end-dot-${h.id}`;
            const badgeSelector = `.conn-badge-${h.id}`;
            const textSelector = `.conn-text-${h.id}`;
            const pulseSelector = `.conn-pulse-${h.id}`;

            const t = 0.22 + idx * 0.23;

            if (pathEl) {
              const len = pathEl.getTotalLength();
              const drawDur = Math.max(0.46, Math.min(0.68, len / 1850));

              gsap.set(pathEl, {
                strokeDasharray: len,
                strokeDashoffset: len,
              });

              cascadeTl
                .fromTo(
                  groupSelector,
                  { opacity: 0 },
                  { opacity: 1, duration: 0.18, ease: "power1.out" },
                  t
                )
                .fromTo(
                  startDotSelector,
                  { scale: 0, opacity: 0, transformOrigin: "center center" },
                  { scale: 1, opacity: 1, duration: 0.24, ease: "back.out(2)" },
                  t
                )
                .fromTo(
                  pulseSelector,
                  { scale: 0.6, opacity: 0.75, transformOrigin: "center center" },
                  { scale: 2.3, opacity: 0, duration: 0.55, ease: "power2.out" },
                  t + 0.02
                )
                .fromTo(
                  pathEl,
                  { strokeDashoffset: len },
                  { strokeDashoffset: 0, duration: drawDur, ease: "power2.inOut" },
                  t + 0.06
                )
                .fromTo(
                  endDotSelector,
                  { scale: 0, opacity: 0, transformOrigin: "center center" },
                  { scale: 1, opacity: 1, duration: 0.22, ease: "back.out(2)" },
                  t + 0.06 + drawDur * 0.86
                )
                .fromTo(
                  badgeSelector,
                  { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.2 },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    opacity: 1,
                    duration: 0.42,
                    ease: "power3.out",
                  },
                  t + 0.06 + drawDur * 0.82
                )
                .fromTo(
                  textSelector,
                  { x: 20, opacity: 0 },
                  { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
                  t + 0.06 + drawDur * 0.88
                );
            }
          });
        }
      );

      // MOBILE & TABLET (< 1280px): Unpinned progressive reveals
      mm.add(
        "(max-width: 1279px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".conn-mobile-heading", {
            y: 22,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".conn-mobile-map", {
            clipPath: "inset(8% 0 8% 0)",
            opacity: 0,
            duration: 1.0,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: ".conn-mobile-map",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".conn-mobile-item", {
            x: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".conn-mobile-list",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="connectivity"
      ref={sectionRef}
      aria-label="Infrastructure and Regional Connectivity Map"
      className="relative w-full bg-white overflow-hidden scroll-mt-[64px]"
    >
      {/* ================= DESKTOP EXACT 1920x1080 COMPOSITION ================= */}
      <div className="hidden xl:block pdf-canvas-section">
        {/* Left-side Vector-rendered Map */}
        <div
          className="conn-map-wrap absolute left-0 top-0 overflow-hidden"
          style={{
            width: "calc(945.6 * var(--u))",
            height: "calc(1080 * var(--u))",
          }}
        >
          <img
            src="/assets/maps/navi-mumbai-map.webp"
            alt="Regional connectivity map of Navi Mumbai highlighting Global Navi Mumbai, Metro Line 12, Metro Line 12A, Kharghar Link Road, Amandoot Interchange, NH-48, Kharghar-Turbhe Link Road, and Navi Mumbai International Airport. Map Not to Scale."
            loading="eager"
            decoding="async"
            fetchPriority="low"
            className="w-full h-full object-contain object-left-top select-none"
          />
        </div>

        {/* Interactive Overlay SVG for all 6 Orange Connector Lines & Pin Dots */}
        <svg
          viewBox="0 0 1920 1080"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          aria-hidden="true"
        >
          {HIGHLIGHTS.map((h) => {
            const isDimmed = activeId !== null && activeId !== h.id;
            const isActive = activeId === h.id;
            return (
              <g
                key={h.id}
                id={`conn-group-${h.id}`}
                style={{
                  opacity: isDimmed ? 0.28 : undefined,
                  transition: "opacity 220ms ease",
                }}
              >
                <circle
                  className={`conn-pulse-${h.id}`}
                  cx={h.startDot.cx}
                  cy={h.startDot.cy}
                  r={7}
                  fill="none"
                  stroke="#f6851f"
                  strokeWidth={1.6}
                  opacity={0}
                />
                <path
                  id={`conn-line-${h.id}`}
                  d={h.pathD}
                  fill="none"
                  stroke="#f6851f"
                  strokeWidth={isActive ? 2.5 : 1.58}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  className={`conn-start-dot-${h.id}`}
                  cx={h.startDot.cx}
                  cy={h.startDot.cy}
                  r={isActive ? 5.2 : 4.15}
                  fill="#f6851f"
                />
                <circle
                  className={`conn-end-dot-${h.id}`}
                  cx={h.endDot.cx}
                  cy={h.endDot.cy}
                  r={isActive ? 5.2 : 4.15}
                  fill="#f6851f"
                />
              </g>
            );
          })}
        </svg>

        {/* Right-side Main Heading */}
        <h2
          className="absolute z-20 font-futura-medium uppercase text-[#414143]"
          style={{
            left: "calc(996.84 * var(--u))",
            top: "calc(44 * var(--u))",
            width: "calc(890 * var(--u))",
            fontSize: "clamp(24px, calc(36 * var(--u)), 38.58px)",
            lineHeight: 1.15,
          }}
        >
          <span className="conn-heading-line block">
            THE NEXT WAVE OF MODERNIZATION IS
          </span>
          <span className="conn-heading-line block">
            OPENING UP{" "}
            <span className="text-[#f6851f]">AN ENTIRELY NEW GEOGRAPHY.</span>
          </span>
        </h2>

        {/* 6 Orange Icon Badges + Information Blocks */}
        {HIGHLIGHTS.map((h) => (
          <div
            key={h.id}
            onMouseEnter={() => setActiveId(h.id)}
            onMouseLeave={() => setActiveId(null)}
            className="cursor-default"
          >
            {/* Orange Badge Box */}
            <div
              className={`conn-badge-${h.id} absolute z-20 transition-transform duration-300`}
              style={{
                left: "calc(1223.9 * var(--u))",
                top: `calc(${h.badgeY} * var(--u))`,
                width: "calc(120.46 * var(--u))",
                height: "calc(74.62 * var(--u))",
                transform: activeId === h.id ? "scale(1.03)" : "scale(1)",
              }}
            >
              <img
                src={h.badgeSrc}
                alt={h.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Title & Description */}
            <div
              className={`conn-text-${h.id} absolute z-20 font-futura-medium`}
              style={{
                left: `calc(${h.textX - 4} * var(--u))`,
                top: `calc(${Math.max(176, h.titleY - 8)} * var(--u))`,
                width: "calc(545 * var(--u))",
              }}
            >
              <h3
                className="text-[#f6851f] uppercase"
                style={{
                  fontSize: "clamp(16px, calc(18.5 * var(--u)), 19.5px)",
                  lineHeight: 1.2,
                  letterSpacing: "0.01em",
                }}
              >
                {h.title}
              </h3>
              <p
                className="text-[#515254]"
                style={{
                  fontSize: "clamp(15px, calc(16.2 * var(--u)), 17px)",
                  lineHeight: 1.44,
                  marginTop: "calc(5 * var(--u))",
                }}
              >
                {h.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1280px) ================= */}
      <div className="xl:hidden py-10 px-4 sm:px-8 bg-white">
        <h2 className="conn-mobile-heading font-futura-medium uppercase text-[#414143] text-2xl sm:text-3xl leading-tight mb-6">
          THE NEXT WAVE OF MODERNIZATION IS OPENING UP{" "}
          <span className="text-[#f6851f]">AN ENTIRELY NEW GEOGRAPHY.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <div className="conn-mobile-map relative w-full overflow-hidden border border-[#cecfd1]/60">
            <img
              src="/assets/maps/navi-mumbai-map.webp"
              alt="Regional connectivity map of Navi Mumbai. Map Not to Scale."
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>

          {/* 6 Highlights */}
          <div className="conn-mobile-list space-y-5">
            {HIGHLIGHTS.map((h) => (
              <div
                key={h.id}
                className="conn-mobile-item flex items-start gap-4"
              >
                <div className="w-24 sm:w-28 shrink-0">
                  <img
                    src={h.badgeSrc}
                    alt={h.title}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="font-futura-medium">
                  <h3 className="text-[#f6851f] uppercase text-base sm:text-lg leading-snug">
                    {h.title}
                  </h3>
                  <p className="text-[#515254] text-[15px] sm:text-base leading-[1.55] mt-1">
                    {h.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
