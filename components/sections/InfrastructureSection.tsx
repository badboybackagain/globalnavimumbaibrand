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

const UPPER_BLOCKS = [
  {
    src: "/assets/images/p3-metro.webp",
    alt: "Operational and upcoming Navi Mumbai Metro corridor",
    box: { x: 88, y: 126, w: 196, h: 178 },
    imgRect: { x: 3.77, y: 161.45, w: 327.69, h: 218.46 },
    textX: 300,
    textW: 368,
    clipFrom: "inset(0 100% 0 0)",
    slideFrom: { xPercent: -102, yPercent: 0 },
    headingLines: [
      "Connecting more neighbourhoods,",
      "business hubs and employment centres.",
    ],
    bullets: [
      "Operational Metro Line 1",
      "Metro Line 12 corridor",
      "Approved Metro Line 12A",
      "Proposed Metro extensions",
    ],
  },
  {
    src: "/assets/images/p3-tunnel.webp",
    alt: "Kharghar-Turbhe Link Road and Airoli-Katai Naka tunnel corridor",
    box: { x: 684, y: 126, w: 196, h: 178 },
    imgRect: { x: 717.37, y: 44.52, w: 509.42, h: 337.27 },
    textX: 896,
    textW: 374,
    clipFrom: "inset(100% 0 0 0)",
    slideFrom: { xPercent: 0, yPercent: 102 },
    headingLines: [
      "Bringing established Navi Mumbai",
      "closer to its emerging growth corridor.",
    ],
    bullets: ["Kharghar–Turbhe Link Road", "Airoli–Katai Naka Corridor"],
  },
  {
    src: "/assets/images/p3-highway.webp",
    alt: "Highway upgrades and multi-level interchanges across Navi Mumbai",
    box: { x: 1288, y: 126, w: 196, h: 178 },
    imgRect: { x: 1264.49, y: 158.09, w: 339.25, h: 221.82 },
    textX: 1500,
    textW: 360,
    clipFrom: "inset(0 0 0 100%)",
    slideFrom: { xPercent: 102, yPercent: 0 },
    headingLines: [
      "Creating better road connectivity",
      "and more travel options across the region.",
    ],
    bullets: [
      "Mumbra –Panvel Highway upgrades",
      "Kalamboli multi - level interchange",
      "Kharghar Hill Road",
      "Kharghar Link Road",
    ],
  },
];

const LOWER_CARDS = [
  {
    src: "/assets/images/p3-bullet-train.webp",
    alt: "India's First Bullet Train Corridor",
    box: { x: 96.15, y: 556.029, w: 327.121, h: 205.316 },
    imgRect: { x: 28.6, y: 496.34, w: 471.13, h: 265.01 },
    clipFrom: "inset(0% 100% 0% 0%)",
    slideFrom: { xPercent: -102, yPercent: 0 },
    captionLines: ["INDIA’S FIRST BULLET TRAIN", "CORRIDOR"],
  },
  {
    src: "/assets/images/p3-airport.webp",
    alt: "Navi Mumbai International Airport",
    box: { x: 565.575, y: 556.029, w: 327.121, h: 205.316 },
    imgRect: { x: 562.18, y: 545.72, w: 333.36, h: 222.24 },
    clipFrom: "inset(100% 0% 0% 0%)",
    slideFrom: { xPercent: 0, yPercent: 102 },
    captionLines: ["NAVI MUMBAI INTERNATIONAL", "AIRPORT"],
  },
  {
    src: "/assets/images/p3-atal-setu.webp",
    alt: "Atal Setu Mumbai Trans Harbour Link",
    box: { x: 1035.001, y: 556.029, w: 327.121, h: 205.316 },
    imgRect: { x: 1024.44, y: 538.58, w: 347.79, h: 231.86 },
    clipFrom: "inset(100% 0% 0% 0%)",
    slideFrom: { xPercent: 0, yPercent: 102 },
    captionLines: ["ATAL SETU"],
  },
  {
    src: "/assets/images/p3-jnpa-port.webp",
    alt: "JNPA Port",
    box: { x: 1504.534, y: 556.029, w: 327.121, h: 205.316 },
    imgRect: { x: 1476.26, y: 554.12, w: 403.53, h: 226.98 },
    clipFrom: "inset(0% 0% 0% 100%)",
    slideFrom: { xPercent: 102, yPercent: 0 },
    captionLines: ["JNPA PORT"],
  },
];

const DIMENSIONS = [
  {
    icon: "/assets/icons/p3-icon-1.svg",
    x: 312.7,
    y: 865.5,
    w: 27.97,
    h: 40.44,
    label: "ON THE GROUND.",
    labelX: 327,
  },
  {
    icon: "/assets/icons/p3-icon-2.svg",
    x: 730.8,
    y: 872.5,
    w: 37.8,
    h: 33.23,
    label: "ABOVE THE GROUND.",
    labelX: 750,
  },
  {
    icon: "/assets/icons/p3-icon-3.svg",
    x: 1163.9,
    y: 872.5,
    w: 40.5,
    h: 26.46,
    label: "BELOW THE GROUND.",
    labelX: 1184,
  },
  {
    icon: "/assets/icons/p3-icon-4.svg",
    x: 1592.3,
    y: 867.2,
    w: 31.68,
    h: 36.94,
    label: "AND IN THE SKIES.",
    labelX: 1608,
  },
];

const BOTTOM_DIVIDERS_X = [533, 967, 1399];

export function InfrastructureSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP: Triggered Two-Act Choreography + Continuous Scroll Parallax + Resting Ambient Loops & Hover
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const desktopCanvas =
            sectionRef.current?.querySelector<HTMLElement>(".pdf-canvas-section") || null;

          // Resting-state controller (activated after lower act completes, auto-paused offscreen)
          const idleCtrl = createSectionIdleController(sectionRef.current, () => {
            const loops: gsap.core.Animation[] = [];

            // 1. Slow internal Ken Burns movement strictly inside existing image frames
            const ambientLayers = gsap.utils.toArray<HTMLElement>(
              desktopCanvas?.querySelectorAll(".crop-ambient-layer") || []
            );
            ambientLayers.forEach((layer, idx) => {
              loops.push(
                gsap.to(layer, {
                  scale: 1.045,
                  xPercent: idx % 2 === 0 ? 1.4 : -1.4,
                  yPercent: idx < 3 ? -1.0 : 1.0,
                  duration: 11 + (idx % 3) * 1.8,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: idx * 0.45,
                })
              );
            });

            // 2. Gentle sequential resting float across the 4 bottom dimension icons
            loops.push(
              gsap.to(".infra-dim-icon", {
                y: -3.5,
                scale: 1.05,
                duration: 1.1,
                ease: "sine.inOut",
                stagger: {
                  each: 0.65,
                  repeat: -1,
                  yoyo: true,
                },
              })
            );

            // 3. Soft periodic light sheen across the bottom orange statement banner
            loops.push(
              createSheenTween(".infra-banner-sheen", {
                duration: 1.8,
                repeatDelay: 5.5,
                delay: 0.9,
              })
            );

            return loops;
          });

          // Act 1 (Upper Row): Triggered on entry with directional curtains + overlapping zoom-settle
          const upperTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });

          upperTl.fromTo(
            ".infra-heading-1",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9 },
            0
          );

          UPPER_BLOCKS.forEach((blk, idx) => {
            const t = 0.14 + idx * 0.18;
            const entry =
              idx === 0
                ? { xPercent: -75, yPercent: 10, scale: 0.9, opacity: 0 }
                : idx === 2
                  ? { xPercent: 75, yPercent: 10, scale: 0.9, opacity: 0 }
                  : { xPercent: 0, yPercent: 60, scale: 0.88, opacity: 0 };
            upperTl
              .fromTo(
                `.infra-upper-img-${idx}`,
                { ...entry, clipPath: "inset(8% 8% 8% 8%)" },
                {
                  xPercent: 0,
                  yPercent: 0,
                  scale: 1,
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.15,
                  ease: "power3.out",
                },
                t
              )
              .fromTo(
                `.infra-upper-img-${idx} img`,
                { scale: 1.2 },
                { scale: 1, duration: 1.35, ease: "power3.out" },
                t
              )
              .fromTo(
                `.infra-upper-text-${idx}`,
                { y: 26, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                t + 0.24
              );
          });

          upperTl.fromTo(
            ".infra-divider-1",
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.9, ease: "power3.inOut" },
            0.65
          );

          // Act 2 (Lower 4 Mega-Landmarks + Icons + Banner)
          const lowerTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
            onComplete: () => idleCtrl.activate(),
          });

          lowerTl.fromTo(
            ".infra-heading-2",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9 },
            0
          );

          LOWER_CARDS.forEach((_, idx) => {
            const t = 0.14 + idx * 0.14;
            const entry =
              idx === 0
                ? { xPercent: -65, yPercent: 30, scale: 0.9, opacity: 0 }
                : idx === 3
                  ? { xPercent: 65, yPercent: 30, scale: 0.9, opacity: 0 }
                  : { xPercent: 0, yPercent: 68, scale: 0.88, opacity: 0 };
            lowerTl
              .fromTo(
                `.infra-lower-card-${idx}`,
                { ...entry, clipPath: "inset(8% 8% 8% 8%)" },
                {
                  xPercent: 0,
                  yPercent: 0,
                  scale: 1,
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.15,
                  ease: "power3.out",
                },
                t
              )
              .fromTo(
                `.infra-lower-card-${idx} img`,
                { scale: 1.2 },
                { scale: 1, duration: 1.35, ease: "power3.out" },
                t
              )
              .fromTo(
                `.infra-lower-caption-${idx}`,
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.65 },
                t + 0.28
              );
          });

          lowerTl
            .fromTo(
              ".infra-divider-2",
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.85, ease: "power3.inOut" },
              0.72
            )
            .fromTo(
              ".infra-dimension",
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
              0.82
            )
            .fromTo(
              ".infra-banner",
              { clipPath: "inset(0% 50% 0% 50%)", opacity: 0 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.9,
                ease: "power4.inOut",
              },
              0.96
            )
            .fromTo(
              ".infra-banner-text",
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65 },
              1.12
            );

          // Continuous full-viewport parallax depth across all 7 cards
          attachSectionParallax(desktopCanvas, sectionRef.current);

          // Pointer hover coordination between images and sibling captions
          const cleanups: (() => void)[] = [];
          if (window.matchMedia("(hover: hover)").matches && desktopCanvas) {
            UPPER_BLOCKS.forEach((_, idx) => {
              const imgBox = desktopCanvas.querySelector<HTMLElement>(`.infra-upper-img-${idx}`);
              const txtBox = desktopCanvas.querySelector<HTMLElement>(`.infra-upper-text-${idx}`);
              const hoverInner = imgBox?.querySelector<HTMLElement>(".crop-hover-layer");
              const titleEl = txtBox?.querySelector<HTMLElement>("h3");
              const onEnter = () => {
                if (hoverInner) gsap.to(hoverInner, { scale: 1.055, duration: 0.55, ease: "power3.out", overwrite: "auto" });
                if (titleEl) gsap.to(titleEl, { color: "#d43f27", duration: 0.3, ease: "power2.out", overwrite: "auto" });
              };
              const onLeave = () => {
                if (hoverInner) gsap.to(hoverInner, { scale: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" });
                if (titleEl) gsap.to(titleEl, { color: "#f6851f", duration: 0.3, ease: "power2.out", overwrite: "auto" });
              };
              [imgBox, txtBox].forEach((el) => {
                el?.addEventListener("pointerenter", onEnter);
                el?.addEventListener("pointerleave", onLeave);
                cleanups.push(() => {
                  el?.removeEventListener("pointerenter", onEnter);
                  el?.removeEventListener("pointerleave", onLeave);
                });
              });
            });

            LOWER_CARDS.forEach((_, idx) => {
              const imgBox = desktopCanvas.querySelector<HTMLElement>(`.infra-lower-card-${idx}`);
              const capBox = desktopCanvas.querySelector<HTMLElement>(`.infra-lower-caption-${idx}`);
              const hoverInner = imgBox?.querySelector<HTMLElement>(".crop-hover-layer");
              const capBar = capBox?.querySelector<HTMLElement>(`.infra-lower-bar-${idx}`);
              const onEnter = () => {
                if (hoverInner) gsap.to(hoverInner, { scale: 1.055, duration: 0.55, ease: "power3.out", overwrite: "auto" });
                if (capBox) gsap.to(capBox, { y: -2, duration: 0.3, ease: "power2.out", overwrite: "auto" });
                if (capBar) gsap.to(capBar, { scaleX: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
              };
              const onLeave = () => {
                if (hoverInner) gsap.to(hoverInner, { scale: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" });
                if (capBox) gsap.to(capBox, { y: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
                if (capBar) gsap.to(capBar, { scaleX: 0, duration: 0.35, ease: "power3.out", overwrite: "auto" });
              };
              [imgBox, capBox].forEach((el) => {
                el?.addEventListener("pointerenter", onEnter);
                el?.addEventListener("pointerleave", onLeave);
                cleanups.push(() => {
                  el?.removeEventListener("pointerenter", onEnter);
                  el?.removeEventListener("pointerleave", onLeave);
                });
              });
            });
          }

          return () => {
            idleCtrl.destroy();
            cleanups.forEach((fn) => fn());
          };
        }
      );

      // MOBILE & TABLET (< 1280px): Spatial card entrances
      mm.add(
        "(max-width: 1279px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".infra-m-upper", {
            x: (i: number) => (i % 2 === 0 ? -44 : 44),
            y: 28,
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.from(".infra-m-lower", {
            y: 36,
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".infra-m-lower-grid",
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
      id="infrastructure"
      ref={sectionRef}
      aria-label="Infrastructure Revolution"
      className="relative w-full bg-white overflow-hidden scroll-mt-[64px]"
    >
      {/* ================= DESKTOP EXACT 1920x1080 COMPOSITION ================= */}
      <div className="hidden xl:block pdf-canvas-section">
        {/* Heading 1 */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(88.09 * var(--u))",
            top: "calc(52 * var(--u))",
          }}
        >
          <h2
            className="infra-heading-1 font-futura-medium uppercase text-[#414143]"
            style={{
              fontSize: "clamp(23px, calc(28 * var(--u)), 29px)",
              lineHeight: 1.15,
            }}
          >
            NAVI MUMBAI&apos;S NEXT HOTSPOT. POWERED BY A MASSIVE{" "}
            <span className="text-[#f6851f]">INFRASTRUCTURE REVOLUTION.</span>
          </h2>
        </div>

        {/* Upper 3 Infrastructure Blocks */}
        {UPPER_BLOCKS.map((blk, idx) => (
          <React.Fragment key={blk.src}>
            <div
              className={`infra-upper-img-${idx} absolute group`}
              style={{
                left: `calc(${blk.box.x} * var(--u))`,
                top: `calc(${blk.box.y} * var(--u))`,
                width: `calc(${blk.box.w} * var(--u))`,
                height: `calc(${blk.box.h} * var(--u))`,
              }}
            >
              <CropImage
                src={blk.src}
                alt={blk.alt}
                box={blk.box}
                imgRect={blk.imgRect}
                fitCover
                className="w-full h-full cursor-default"
              />
            </div>

            <div
              className={`infra-upper-text-${idx} absolute font-futura-medium`}
              style={{
                left: `calc(${blk.textX} * var(--u))`,
                top: "calc(120 * var(--u))",
                width: `calc(${blk.textW} * var(--u))`,
              }}
            >
              <h3
                className="text-[#f6851f]"
                style={{
                  fontSize: "clamp(15.5px, calc(17.5 * var(--u)), 18.5px)",
                  lineHeight: 1.28,
                }}
              >
                {blk.headingLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h3>
              <ul
                className="text-[#515254] space-y-[3px]"
                style={{
                  marginTop: "calc(8 * var(--u))",
                  fontSize: "clamp(14.5px, calc(15 * var(--u)), 16px)",
                  lineHeight: 1.44,
                }}
              >
                {blk.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-[0.45em]">
                    <span
                      aria-hidden="true"
                      className="inline-block shrink-0 bg-[#f6851f]"
                      style={{
                        width: "6px",
                        height: "6px",
                        marginTop: "0.48em",
                      }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </React.Fragment>
        ))}

        {/* Horizontal Divider 1 */}
        <div
          aria-hidden="true"
          className="infra-divider-1 absolute bg-[#cecfd1]"
          style={{
            left: "calc(90.37 * var(--u))",
            top: "calc(448 * var(--u))",
            width: "calc(1741.28 * var(--u))",
            height: "calc(1.04 * var(--u))",
          }}
        />

        {/* Heading 2 */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(90.37 * var(--u))",
            top: "calc(486 * var(--u))",
          }}
        >
          <h2
            className="infra-heading-2 font-futura-medium uppercase text-[#414143]"
            style={{
              fontSize: "clamp(23px, calc(28 * var(--u)), 29px)",
              lineHeight: 1.15,
            }}
          >
            THIS HOTSPOT IS WHERE REGIONAL CONNECTIVITY MEETS{" "}
            <span className="text-[#f6851f]">GLOBAL ACCESSIBILITY.</span>
          </h2>
        </div>

        {/* Lower 4 Infrastructure Images + Captions */}
        {LOWER_CARDS.map((card, idx) => (
          <React.Fragment key={card.src}>
            <div
              className={`infra-lower-card-${idx} absolute group`}
              style={{
                left: `calc(${card.box.x} * var(--u))`,
                top: `calc(${card.box.y} * var(--u))`,
                width: `calc(${card.box.w} * var(--u))`,
                height: `calc(${card.box.h} * var(--u))`,
              }}
            >
              <CropImage
                src={card.src}
                alt={card.alt}
                box={card.box}
                imgRect={card.imgRect}
                className="w-full h-full cursor-default"
              />
            </div>

            <div
              className={`infra-lower-caption-${idx} absolute font-futura-medium uppercase text-[#f6851f] cursor-default`}
              style={{
                left: `calc(${card.box.x} * var(--u))`,
                top: "calc(770 * var(--u))",
                width: `calc(${card.box.w + 45} * var(--u))`,
                fontSize: "clamp(14px, calc(17.5 * var(--u)), 18.5px)",
                lineHeight: 1.25,
                letterSpacing: "0.1em",
              }}
            >
              {card.captionLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <span
                aria-hidden="true"
                className={`infra-lower-bar-${idx} block bg-[#f6851f] origin-left scale-x-0`}
                style={{
                  width: "calc(56 * var(--u))",
                  height: "calc(2 * var(--u))",
                  marginTop: "calc(5 * var(--u))",
                }}
              />
            </div>
          </React.Fragment>
        ))}

        {/* Horizontal Divider 2 */}
        <div
          aria-hidden="true"
          className="infra-divider-2 absolute bg-[#cecfd1]"
          style={{
            left: "calc(82.86 * var(--u))",
            top: "calc(853.25 * var(--u))",
            width: "calc(1741.28 * var(--u))",
            height: "calc(1.04 * var(--u))",
          }}
        />

        {/* Bottom 4 Connectivity Icons & Labels */}
        {DIMENSIONS.map((dim) => (
          <div key={dim.label} className="infra-dimension hover-group">
            <div
              className="infra-dim-icon hover-lift-icon absolute"
              style={{
                left: `calc(${dim.x} * var(--u))`,
                top: `calc(${dim.y} * var(--u))`,
                width: `calc(${dim.w} * var(--u))`,
                height: `calc(${dim.h} * var(--u))`,
              }}
            >
              <img
                src={dim.icon}
                alt={dim.label}
                className="w-full h-full object-contain"
              />
            </div>
            <p
              className="absolute font-futura-medium uppercase text-[#515254] text-center whitespace-nowrap"
              style={{
                left: `calc(${dim.labelX} * var(--u))`,
                top: "calc(917 * var(--u))",
                transform: "translateX(-50%)",
                fontSize: "clamp(13.5px, calc(15 * var(--u)), 16px)",
                lineHeight: 1.25,
              }}
            >
              {dim.label}
            </p>
          </div>
        ))}

        {/* 3 Vertical Dividers between bottom icons */}
        {BOTTOM_DIVIDERS_X.map((dx) => (
          <div
            key={dx}
            aria-hidden="true"
            className="infra-dimension absolute bg-[#cecfd1]"
            style={{
              left: `calc(${dx} * var(--u))`,
              top: "calc(864 * var(--u))",
              width: "calc(1.1 * var(--u))",
              height: "calc(74 * var(--u))",
            }}
          />
        ))}

        {/* Bottom Orange Statement Banner */}
        <div
          className="infra-banner absolute bg-[#f6851f] flex items-center justify-center overflow-hidden"
          style={{
            left: "calc(90.37 * var(--u))",
            top: "calc(963.35 * var(--u))",
            width: "calc(1741.28 * var(--u))",
            height: "calc(32.04 * var(--u))",
          }}
        >
          <span aria-hidden="true" className="sheen-beam infra-banner-sheen" />
          <p
            className="infra-banner-text font-futura-medium uppercase text-white tracking-[0.02em]"
            style={{ fontSize: "calc(21.19 * var(--u))", lineHeight: 1 }}
          >
            EVERY DIMENSION OF CONNECTIVITY IS BEING REIMAGINED.
          </p>
        </div>
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1280px) ================= */}
      <div className="xl:hidden py-10 px-4 sm:px-8 bg-white">
        <h2 className="font-futura-medium uppercase text-[#414143] text-xl sm:text-2xl leading-snug mb-6">
          NAVI MUMBAI&apos;S NEXT HOTSPOT. POWERED BY A MASSIVE{" "}
          <span className="text-[#f6851f]">INFRASTRUCTURE REVOLUTION.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {UPPER_BLOCKS.map((blk) => (
            <div key={blk.src} className="infra-m-upper flex flex-col gap-3">
              <CropImage
                src={blk.src}
                alt={blk.alt}
                box={blk.box}
                imgRect={blk.imgRect}
                mobileAspect="aspect-[11/10]"
                className="w-full"
              />
              <div className="font-futura-medium">
                <h3 className="text-[#f6851f] text-base sm:text-lg font-medium leading-snug">
                  {blk.headingLines.join(" ")}
                </h3>
                <ul className="mt-2.5 space-y-2 text-[#515254] text-[15px] sm:text-base leading-[1.55]">
                  {blk.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-1.5 bg-[#f6851f] mt-2 shrink-0"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <hr className="border-[#cecfd1] my-8" />

        <h2 className="font-futura-medium uppercase text-[#414143] text-xl sm:text-2xl leading-snug mb-6">
          THIS HOTSPOT IS WHERE REGIONAL CONNECTIVITY MEETS{" "}
          <span className="text-[#f6851f]">GLOBAL ACCESSIBILITY.</span>
        </h2>

        <div className="infra-m-lower-grid grid grid-cols-1 sm:grid-cols-2 gap-6">
          {LOWER_CARDS.map((card) => (
            <div key={card.src} className="infra-m-lower flex flex-col gap-2.5">
              <CropImage
                src={card.src}
                alt={card.alt}
                box={card.box}
                imgRect={card.imgRect}
                mobileAspect="aspect-[16/10]"
                className="w-full"
              />
              <p className="font-futura-medium uppercase text-[#f6851f] text-[15px] tracking-[0.1em]">
                {card.captionLines.join(" ")}
              </p>
            </div>
          ))}
        </div>

        <hr className="border-[#cecfd1] my-8" />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center mb-6">
          {DIMENSIONS.map((dim) => (
            <div
              key={dim.label}
              className="flex flex-col items-center gap-2"
            >
              <img
                src={dim.icon}
                alt={dim.label}
                className="h-9 w-auto object-contain"
              />
              <p className="font-futura-medium uppercase text-[#515254] text-[13px] sm:text-sm">
                {dim.label}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#f6851f] py-2.5 px-4 text-center">
          <p className="font-futura-medium uppercase text-white text-sm sm:text-base tracking-wide">
            EVERY DIMENSION OF CONNECTIVITY IS BEING REIMAGINED.
          </p>
        </div>
      </div>
    </section>
  );
}
