"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CropImage } from "@/components/ui/CropImage";
import {
  attachSectionParallax,
  createSectionIdleController,
  createSheenTween,
} from "@/components/animations/motionHelpers";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  id: string;
  target: number;
  useComma?: boolean;
  suffix: string;
  label: string;
  orangeBg: boolean;
  fontSize: number;
  x: number;
  y: number;
  icon: string;
  iconRect: { x: number; y: number; w: number; h: number };
}

const STATS: StatItem[] = [
  {
    id: "exp",
    target: 20,
    suffix: "+",
    label: "YEARS OF EXPERIENCE",
    orangeBg: true,
    fontSize: 43.6,
    x: 1109.03,
    y: 168.47,
    icon: "/assets/icons/p6-stat-1.svg",
    iconRect: { x: 1263.1, y: 184.8, w: 44.99, h: 58.54 },
  },
  {
    id: "landmarks",
    target: 30,
    suffix: "+",
    label: "LANDMARKS",
    orangeBg: false,
    fontSize: 43.6,
    x: 1332.24,
    y: 168.47,
    icon: "/assets/icons/p6-stat-2.svg",
    iconRect: { x: 1486.5, y: 185.6, w: 44.1, h: 43.96 },
  },
  {
    id: "delivered",
    target: 15,
    suffix: " LAKH",
    label: "SQ. FT. DELIVERED",
    orangeBg: true,
    fontSize: 34.67,
    x: 1555.45,
    y: 168.47,
    icon: "/assets/icons/p6-stat-3.svg",
    iconRect: { x: 1711.3, y: 157.5, w: 34.11, h: 30.07 },
  },
  {
    id: "families",
    target: 2500,
    useComma: true,
    suffix: "+",
    label: "HAPPY FAMILIES",
    orangeBg: false,
    fontSize: 43.6,
    x: 1109.03,
    y: 332.68,
    icon: "/assets/icons/p6-stat-4.svg",
    iconRect: { x: 1269.6, y: 349.5, w: 38.16, h: 43.01 },
  },
  {
    id: "homes",
    target: 5000,
    useComma: true,
    suffix: "+",
    label: "HOMES TO BE DELIVERED",
    orangeBg: true,
    fontSize: 43.6,
    x: 1332.24,
    y: 332.68,
    icon: "/assets/icons/p6-stat-5.svg",
    iconRect: { x: 1486.8, y: 349.9, w: 44.11, h: 45.65 },
  },
  {
    id: "construction",
    target: 20,
    suffix: " LAKH+",
    label: "SQ. FT. UNDER CONSTRUCTION",
    orangeBg: false,
    fontSize: 34.67,
    x: 1555.45,
    y: 332.68,
    icon: "/assets/icons/p6-stat-6.svg",
    iconRect: { x: 1710.0, y: 307.9, w: 43.78, h: 43.79 },
  },
];

const BUILDINGS = [
  {
    src: "/assets/images/p6-building-1.webp",
    alt: "Today Group landmark residential project",
    box: { x: 1109.151, y: 508.51, w: 215.446, h: 218.151 },
    imgRect: { x: 1103.45, y: 440.17, w: 223.28, h: 315.84 },
  },
  {
    src: "/assets/images/p6-building-2.webp",
    alt: "Today Group iconic high-rise development",
    box: { x: 1330.561, y: 508.51, w: 215.446, h: 218.151 },
    imgRect: { x: 1321.16, y: 500.3, w: 230.68, h: 230.8 },
  },
  {
    src: "/assets/images/p6-building-3.webp",
    alt: "Today Group modern commercial and residential landmark",
    box: { x: 1554.979, y: 508.51, w: 215.447, h: 218.151 },
    imgRect: { x: 1537.34, y: 452.04, w: 250.72, h: 277.31 },
  },
];

function formatStat(val: number, stat: StatItem) {
  const rounded = Math.round(val);
  const formatted = stat.useComma ? rounded.toLocaleString("en-US") : String(rounded);
  return `${formatted}${stat.suffix}`;
}

export function LegacySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP: Triggered Legacy Choreography + Stat Slide-In + Directional Triad + Resting Ambient & Hover
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const desktopCanvas =
            sectionRef.current?.querySelector<HTMLElement>(".pdf-canvas-section") || null;

          // Resting-state controller (activated after entrance settles, auto-paused offscreen)
          const idleCtrl = createSectionIdleController(sectionRef.current, () => {
            const loops: gsap.core.Animation[] = [];

            // 1. Subtle coordinated light sweeps across the 3 orange stat tiles
            loops.push(
              createSheenTween(".legacy-orange-sheen", {
                duration: 1.5,
                stagger: 0.45,
                repeatDelay: 5.5,
                delay: 0.7,
              })
            );

            // 2. Slow architectural twilight movements strictly inside the 3 building frames
            BUILDINGS.forEach((_, idx) => {
              const bldLayer = desktopCanvas?.querySelector<HTMLElement>(
                `.legacy-building-${idx} .crop-ambient-layer`
              );
              if (bldLayer) {
                loops.push(
                  gsap.to(bldLayer, {
                    scale: 1.045,
                    yPercent: idx === 1 ? -1.4 : 1.2,
                    duration: 12 + idx * 1.3,
                    ease: "sine.inOut",
                    repeat: -1,
                    yoyo: true,
                    delay: idx * 0.55,
                  })
                );
              }
            });

            return loops;
          });

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
            onComplete: () => idleCtrl.activate(),
          });

          // Line-by-line masked reveal on left heading
          tl.fromTo(
            ".legacy-head-line",
            { yPercent: 115, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.14 },
            0
          )
            .fromTo(
              ".legacy-today-logo",
              { clipPath: "inset(100% 0% 0% 0%)", y: 24, opacity: 0.2 },
              { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: 1.0, ease: "power4.inOut" },
              0.38
            )
            // Coordinated 6 statistics tile slide-ins
            .fromTo(
              ".legacy-stat-tile",
              { x: 40, y: 18, opacity: 0 },
              { x: 0, y: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
              0.16
            );

          // 3 Landmark Buildings: Spatial Triad Flight (left, center rise, right) + Zoom Settle
          BUILDINGS.forEach((_, idx) => {
            const t = 0.42 + idx * 0.15;
            const entry =
              idx === 0
                ? { xPercent: -55, yPercent: 26, scale: 0.88, opacity: 0 }
                : idx === 2
                  ? { xPercent: 55, yPercent: 26, scale: 0.88, opacity: 0 }
                  : { xPercent: 0, yPercent: 62, scale: 0.88, opacity: 0 };
            tl.fromTo(
              `.legacy-building-${idx}`,
              { ...entry, clipPath: "inset(6% 6% 6% 6%)" },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.12,
                ease: "power3.out",
              },
              t
            ).fromTo(
              `.legacy-building-${idx} img`,
              { scale: 1.2 },
              { scale: 1, duration: 1.35, ease: "power3.out" },
              t
            );
          });

          // Closing bar draw + line-by-line statement reveal
          tl.fromTo(
            ".legacy-closing-bar",
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.75, ease: "power3.inOut" },
            0.85
          ).fromTo(
            ".legacy-closing-line",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
            0.92
          );

          // Continuous full-viewport parallax depth across the 3 buildings
          attachSectionParallax(desktopCanvas, sectionRef.current);

          return () => idleCtrl.destroy();
        }
      );

      // Noticeable count-up animations on both desktop and mobile
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counters =
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-stat-id]");
        counters?.forEach((el) => {
          const id = el.dataset.statId;
          const stat = STATS.find((s) => s.id === id);
          if (!stat) return;
          const proxy = { val: 0 };
          gsap.to(proxy, {
            val: stat.target,
            duration: 1.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              toggleActions: "play none none reset",
            },
            onUpdate: () => {
              el.textContent = formatStat(proxy.val, stat);
            },
            onComplete: () => {
              el.textContent = formatStat(stat.target, stat);
            },
          });
        });
      });

      // MOBILE & TABLET (< 1280px)
      mm.add(
        "(max-width: 1279px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".legacy-m-head", {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.from(".legacy-m-tile", {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".legacy-m-grid",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.from(".legacy-m-building", {
            y: 36,
            scale: 0.92,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".legacy-m-buildings",
              start: "top 88%",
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
      id="legacy"
      ref={sectionRef}
      aria-label="Developer Legacy and Achievements"
      className="relative w-full bg-white overflow-hidden scroll-mt-[64px]"
    >
      {/* ================= DESKTOP EXACT 1920x1080 COMPOSITION ================= */}
      <div className="hidden xl:block pdf-canvas-section">
        {/* Left-side Main Typography with Line-by-Line Masked Overflow */}
        <h2
          className="absolute font-futura-medium uppercase"
          style={{
            left: "calc(168.25 * var(--u))",
            top: "calc(299 * var(--u))",
            fontSize: "calc(52.74 * var(--u))",
            lineHeight: 1.14,
          }}
        >
          <span className="block overflow-hidden">
            <span className="legacy-head-line block text-[#414143]">
              TWO DECADES OF TRUST.
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="legacy-head-line block text-[#414143]">
              A LEGACY OF LANDMARKS.
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="legacy-head-line block text-[#f6851f]">
              A VISION FOR THE FUTURE.
            </span>
          </span>
        </h2>

        {/* Left-side Today Logo */}
        <div
          className="legacy-today-logo absolute"
          style={{
            left: "calc(168.77 * var(--u))",
            top: "calc(588 * var(--u))",
            width: "calc(439.7 * var(--u))",
            height: "calc(186.5 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/logo-today.svg"
            alt="Today — Bhadresh & Bhavesh Group"
            className="w-full h-full object-contain object-left"
          />
        </div>

        {/* Right-side 6 Statistics Grid */}
        {STATS.map((stat) => (
          <div
            key={stat.id}
            className={`legacy-stat-tile hover-group absolute overflow-hidden cursor-default ${
              stat.orangeBg ? "bg-[#f6851f]" : "bg-[#f4f5f5]"
            }`}
            style={{
              left: `calc(${stat.x} * var(--u))`,
              top: `calc(${stat.y} * var(--u))`,
              width: "calc(215.51 * var(--u))",
              height: "calc(153.94 * var(--u))",
            }}
          >
            {stat.orangeBg && (
              <span aria-hidden="true" className="sheen-beam legacy-orange-sheen" />
            )}

            {/* Stat Icon positioned at exact PDF offset inside tile */}
            <img
              src={stat.icon}
              alt=""
              aria-hidden="true"
              className="hover-lift-icon absolute pointer-events-none select-none"
              style={{
                left: `calc(${stat.iconRect.x - stat.x} * var(--u))`,
                top: `calc(${stat.iconRect.y - stat.y} * var(--u))`,
                width: `calc(${stat.iconRect.w} * var(--u))`,
                height: `calc(${stat.iconRect.h} * var(--u))`,
              }}
            />

            {/* Stat Value */}
            <div
              data-stat-id={stat.id}
              className={`absolute font-futura-medium uppercase whitespace-nowrap ${
                stat.orangeBg ? "text-white" : "text-[#f6851f]"
              }`}
              style={{
                left: "calc(18.04 * var(--u))",
                top: `calc(${stat.fontSize < 40 ? 73 : 65} * var(--u))`,
                fontSize: `calc(${stat.fontSize} * var(--u))`,
                lineHeight: 1.05,
              }}
            >
              {formatStat(stat.target, stat)}
            </div>

            {/* Stat Label */}
            <div
              className={`absolute font-futura-medium uppercase ${
                stat.orangeBg ? "text-white" : "text-[#414143]"
              }`}
              style={{
                left: "calc(18.04 * var(--u))",
                top: "calc(114 * var(--u))",
                width: "calc(184 * var(--u))",
                fontSize: "clamp(11px, calc(12.2 * var(--u)), 13px)",
                letterSpacing: "0.08em",
                lineHeight: 1.2,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}

        {/* 3 Landmark Building Images */}
        {BUILDINGS.map((bld, idx) => (
          <div
            key={bld.src}
            className={`legacy-building-${idx} hover-card absolute group cursor-default`}
            style={{
              left: `calc(${bld.box.x} * var(--u))`,
              top: `calc(${bld.box.y} * var(--u))`,
              width: `calc(${bld.box.w} * var(--u))`,
              height: `calc(${bld.box.h} * var(--u))`,
            }}
          >
            <CropImage
              src={bld.src}
              alt={bld.alt}
              box={bld.box}
              imgRect={bld.imgRect}
              cornerClass="corner-tr-feature"
              className="w-full h-full"
            />
          </div>
        ))}

        {/* Orange Accent Bar */}
        <div
          aria-hidden="true"
          className="legacy-closing-bar absolute bg-[#f6851f]"
          style={{
            left: "calc(1109.03 * var(--u))",
            top: "calc(754.73 * var(--u))",
            width: "calc(50.54 * var(--u))",
            height: "calc(3.85 * var(--u))",
          }}
        />

        {/* Closing Statement */}
        <div
          className="absolute font-futura-medium uppercase"
          style={{
            left: "calc(1109.1 * var(--u))",
            top: "calc(787 * var(--u))",
            fontSize: "calc(51.17 * var(--u))",
            lineHeight: 1.2,
          }}
        >
          <div className="overflow-hidden">
            <div className="legacy-closing-line text-[#414143]">
              A LEGACY BUILT FOR TODAY.
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="legacy-closing-line text-[#f6851f]">
              A VISION SHAPING TOMORROW.
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1280px) ================= */}
      <div className="xl:hidden py-10 px-4 sm:px-8 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Typography + Today Logo */}
          <div className="md:col-span-5 space-y-6">
            <h2 className="font-futura-medium uppercase text-2xl sm:text-3xl leading-tight">
              <span className="legacy-m-head block text-[#414143]">
                TWO DECADES OF TRUST.
              </span>
              <span className="legacy-m-head block text-[#414143]">
                A LEGACY OF LANDMARKS.
              </span>
              <span className="legacy-m-head block text-[#f6851f]">
                A VISION FOR THE FUTURE.
              </span>
            </h2>
            <img
              src="/assets/logos/logo-today.svg"
              alt="Today — Bhadresh & Bhavesh Group"
              className="legacy-m-head w-52 sm:w-64 h-auto"
            />
          </div>

          {/* Right Stats + Buildings + Closing */}
          <div className="md:col-span-7 space-y-5">
            <div className="legacy-m-grid grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {STATS.map((stat) => (
                <div
                  key={stat.id}
                  className={`legacy-m-tile relative overflow-hidden p-4 pt-10 min-h-[126px] flex flex-col justify-end ${
                    stat.orangeBg ? "bg-[#f6851f]" : "bg-[#f4f5f5]"
                  }`}
                >
                  <img
                    src={stat.icon}
                    alt=""
                    aria-hidden="true"
                    className="absolute right-3 top-3 w-8 h-8 object-contain"
                  />
                  <div
                    data-stat-id={stat.id}
                    className={`font-futura-medium uppercase whitespace-nowrap ${
                      stat.fontSize < 40 ? "text-lg sm:text-[18px] md:text-[19px] lg:text-2xl" : "text-2xl sm:text-3xl"
                    } ${stat.orangeBg ? "text-white" : "text-[#f6851f]"}`}
                  >
                    {formatStat(stat.target, stat)}
                  </div>
                  <div
                    className={`font-futura-medium uppercase text-[11.5px] sm:text-xs tracking-[0.09em] leading-snug mt-1 ${
                      stat.orangeBg ? "text-white" : "text-[#414143]"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="legacy-m-buildings grid grid-cols-3 gap-2.5">
              {BUILDINGS.map((bld) => (
                <div key={bld.src} className="legacy-m-building">
                  <CropImage
                    src={bld.src}
                    alt={bld.alt}
                    box={bld.box}
                    imgRect={bld.imgRect}
                    mobileAspect="aspect-square"
                    mobileCornerClass="corner-tr-feature-mobile"
                  />
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="w-12 h-1 bg-[#f6851f] mb-3" />
              <div className="font-futura-medium uppercase text-xl sm:text-2xl leading-snug">
                <div className="text-[#414143]">
                  A LEGACY BUILT FOR TODAY.
                </div>
                <div className="text-[#f6851f]">
                  A VISION SHAPING TOMORROW.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
