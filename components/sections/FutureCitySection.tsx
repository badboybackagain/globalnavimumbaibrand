"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CropImage } from "@/components/ui/CropImage";
import {
  attachSectionParallax,
  createSectionIdleController,
} from "@/components/animations/motionHelpers";

gsap.registerPlugin(ScrollTrigger);

const AMENITIES = [
  {
    src: "/assets/images/p5-clubhouse.webp",
    alt: "Navi Mumbai's Biggest Clubhouse",
    box: { x: 899.167, y: 245.597, w: 251.576, h: 170.578 },
    imgRect: { x: 867.25, y: 239.56, w: 315.4, h: 182.66 },
    label: "NAVI MUMBAI'S BIGGEST CLUBHOUSE",
  },
  {
    src: "/assets/images/p5-sports-arena.webp",
    alt: "State-of-the-Art Sports Arena",
    box: { x: 1170.278, y: 245.597, w: 251.576, h: 170.578 },
    imgRect: { x: 1164.12, y: 242.92, w: 263.89, h: 175.93 },
    label: "STATE - OF- THE-ART SPORTS ARENA",
  },
  {
    src: "/assets/images/p5-hill-views.webp",
    alt: "Magnificent Hill Views",
    box: { x: 1441.383, y: 245.597, w: 251.575, h: 170.578 },
    imgRect: { x: 1435.08, y: 223.6, w: 264.19, h: 214.57 },
    label: "MAGNIFICENT HILL VIEWS",
  },
];

const FEATURES = [
  {
    num: 1,
    src: "/assets/images/p5-smartscape-garden.webp",
    alt: "Smartscape Garden",
    box: { x: 123.95, y: 620.224, w: 302.799, h: 180.033 },
    imgRect: { x: 118.93, y: 606.67, w: 310.56, h: 207.14 },
    circleX: 108.6,
    circleY: 676.7,
    label: "SMARTSCAPE GARDEN",
  },
  {
    num: 2,
    src: "/assets/images/p5-nexgen-cafe.webp",
    alt: "Nexgen Cafe",
    box: { x: 463.513, y: 620.224, w: 302.798, h: 180.033 },
    imgRect: { x: 458.47, y: 593.76, w: 310.62, h: 232.96 },
    circleX: 448.2,
    circleY: 676.7,
    label: "NEXGEN CAFE",
  },
  {
    num: 3,
    src: "/assets/images/p5-digital-fitness.webp",
    alt: "Digital Fitness Hub",
    box: { x: 801.12, y: 620.224, w: 302.798, h: 180.033 },
    imgRect: { x: 788.01, y: 601.33, w: 326.74, h: 217.82 },
    circleX: 785.8,
    circleY: 676.7,
    label: "DIGITAL FITNESS HUB",
  },
  {
    num: 4,
    src: "/assets/images/p5-smart-high-street.webp",
    alt: "Smart High Street",
    box: { x: 1155.164, y: 620.722, w: 302.799, h: 180.032 },
    imgRect: { x: 1131.19, y: 594.58, w: 348.46, h: 232.31 },
    circleX: 1139.8,
    circleY: 677.2,
    label: "SMART HIGH STREET",
  },
  {
    num: 5,
    src: "/assets/images/p5-smart-living.webp",
    alt: "Smart Living",
    box: { x: 1503.925, y: 620.722, w: 302.799, h: 180.032 },
    imgRect: { x: 1481.53, y: 595.64, w: 345.32, h: 230.2 },
    circleX: 1488.6,
    circleY: 677.2,
    label: "SMART LIVING",
  },
];

const GENERATIONS = [
  {
    icon: "/assets/icons/p5-gen-1.svg",
    iconX: 502,
    iconW: 46,
    textX: 562,
    lines: ["A world of", "possibilities for", "children."],
  },
  {
    icon: "/assets/icons/p5-gen-2.svg",
    iconX: 828,
    iconW: 58,
    textX: 900,
    lines: ["A world of", "experiences", "for adults."],
  },
  {
    icon: "/assets/icons/p5-gen-3.svg",
    iconX: 1154,
    iconW: 48,
    textX: 1216,
    lines: ["A world of", "comfort for", "seniors."],
  },
  {
    icon: "/assets/icons/p5-gen-4.svg",
    iconX: 1474,
    iconW: 62,
    textX: 1550,
    lines: ["A world designed", "to be more", "inclusive."],
  },
];

export function FutureCitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP: Immersive Two-Act Curtain + Zoom-Settle + Continuous Parallax + Resting Motion
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const desktopCanvas =
            sectionRef.current?.querySelector<HTMLElement>(".pdf-canvas-section") || null;

          // Resting-state ambient controller (starts after lower act settles, auto-paused offscreen)
          const idleCtrl = createSectionIdleController(sectionRef.current, () => {
            const loops: gsap.core.Animation[] = [];

            // 1. Cinematic panoramic drift inside the 30-Acres township hero frame
            const heroAmbient = desktopCanvas?.querySelector<HTMLElement>(
              ".fc-hero-mask .crop-ambient-layer"
            );
            if (heroAmbient) {
              loops.push(
                gsap.to(heroAmbient, {
                  scale: 1.048,
                  xPercent: 1.6,
                  duration: 14,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                })
              );
            }

            // 2. Gentle slow drift inside the 3 amenity photos
            AMENITIES.forEach((_, idx) => {
              const amLayer = desktopCanvas?.querySelector<HTMLElement>(
                `.fc-amenity-img-${idx} .crop-ambient-layer`
              );
              if (amLayer) {
                loops.push(
                  gsap.to(amLayer, {
                    scale: 1.038,
                    xPercent: idx % 2 === 0 ? -1.1 : 1.1,
                    duration: 12 + idx * 1.4,
                    ease: "sine.inOut",
                    repeat: -1,
                    yoyo: true,
                    delay: idx * 0.5,
                  })
                );
              }
            });

            // 3. Calm sequential wave across the 5 numbered orange badges (1..5)
            loops.push(
              gsap.to(".fc-feature-badge-item", {
                scale: 1.08,
                y: -2,
                duration: 0.9,
                ease: "sine.inOut",
                stagger: {
                  each: 0.65,
                  repeat: -1,
                  yoyo: true,
                },
              })
            );

            // 4. Sequential generational icon highlights ("children / adults / seniors / inclusive")
            loops.push(
              gsap.to(".fc-gen-icon", {
                scale: 1.08,
                y: -2.5,
                duration: 1.0,
                ease: "sine.inOut",
                stagger: {
                  each: 0.72,
                  repeat: -1,
                  yoyo: true,
                },
              })
            );

            return loops;
          });

          // Upper Act: 30 Acres Township Curtain + Zoom-Settle + 3 Sequential Amenities
          const upperTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });

          upperTl
            .fromTo(
              ".fc-heading-1",
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.9 },
              0
            )
            .fromTo(
              ".fc-hero-mask",
              { xPercent: -38, yPercent: 10, scale: 0.92, opacity: 0, clipPath: "inset(6% 6% 6% 6%)" },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.2,
                ease: "power3.out",
              },
              0.12
            )
            .fromTo(
              ".fc-hero-mask img",
              { scale: 1.2 },
              { scale: 1, duration: 1.4, ease: "power3.out" },
              0.12
            )
            .fromTo(
              ".fc-acres-num",
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.85 },
              0.38
            )
            .fromTo(
              ".fc-acres-sub",
              { x: 24, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.75 },
              0.46
            );

          AMENITIES.forEach((_, idx) => {
            const t = 0.26 + idx * 0.16;
            const entry =
              idx === 1
                ? { xPercent: 48, yPercent: 25, scale: 0.9, opacity: 0 }
                : { xPercent: 28, yPercent: 52, scale: 0.9, opacity: 0 };
            upperTl
              .fromTo(
                `.fc-amenity-img-${idx}`,
                { ...entry, clipPath: "inset(6% 6% 6% 6%)" },
                {
                  xPercent: 0,
                  yPercent: 0,
                  scale: 1,
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.05,
                  ease: "power3.out",
                },
                t
              )
              .fromTo(
                `.fc-amenity-img-${idx} img`,
                { scale: 1.18 },
                { scale: 1, duration: 1.28, ease: "power3.out" },
                t
              )
              .fromTo(
                `.fc-amenity-bar-${idx}`,
                { scaleX: 0, transformOrigin: "left center" },
                { scaleX: 1, duration: 0.6 },
                t + 0.26
              )
              .fromTo(
                `.fc-amenity-label-${idx}`,
                { y: 14, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 },
                t + 0.32
              );
          });

          upperTl.fromTo(
            ".fc-divider-1",
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.9, ease: "power3.inOut" },
            0.78
          );

          // Lower Act: 5 Modern Living Features Wave + Generational Living Band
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
            ".fc-heading-2",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9 },
            0
          );

          FEATURES.forEach((_, idx) => {
            const t = 0.16 + idx * 0.12;
            const entry =
              idx === 0
                ? { xPercent: -55, yPercent: 28, scale: 0.9, opacity: 0 }
                : idx === 4
                  ? { xPercent: 55, yPercent: 28, scale: 0.9, opacity: 0 }
                  : { xPercent: 0, yPercent: 62, scale: 0.88, opacity: 0 };
            lowerTl
              .fromTo(
                `.fc-feature-img-${idx}`,
                { ...entry, clipPath: "inset(6% 6% 6% 6%)" },
                {
                  xPercent: 0,
                  yPercent: 0,
                  scale: 1,
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.05,
                  ease: "power3.out",
                },
                t
              )
              .fromTo(
                `.fc-feature-img-${idx} img`,
                { scale: 1.2 },
                { scale: 1, duration: 1.28, ease: "power3.out" },
                t
              )
              .fromTo(
                `.fc-feature-badge-${idx}`,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" },
                t + 0.26
              )
              .fromTo(
                `.fc-feature-bar-${idx}`,
                { scaleX: 0, transformOrigin: "left center" },
                { scaleX: 1, duration: 0.5 },
                t + 0.3
              )
              .fromTo(
                `.fc-feature-label-${idx}`,
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55 },
                t + 0.34
              );
          });

          lowerTl
            .fromTo(
              ".fc-divider-2",
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.85, ease: "power3.inOut" },
              0.78
            )
            .fromTo(
              ".fc-gen-box",
              { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.2 },
              { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.95, ease: "power4.inOut" },
              0.88
            )
            .fromTo(
              ".fc-gen-heading",
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7 },
              1.0
            )
            .fromTo(
              ".fc-gen-item",
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
              1.08
            );

          // Continuous full-viewport parallax depth across all 9 township & feature photos
          attachSectionParallax(desktopCanvas, sectionRef.current);

          // Interactive pointer hover coordination across the 5 Modern Living cards & 3 Amenities
          const cleanups: (() => void)[] = [];
          if (window.matchMedia("(hover: hover)").matches && desktopCanvas) {
            FEATURES.forEach((_, idx) => {
              const cardImg = desktopCanvas.querySelector<HTMLElement>(`.fc-feature-img-${idx}`);
              const badge = desktopCanvas.querySelector<HTMLElement>(`.fc-feature-badge-${idx}`);
              const bar = desktopCanvas.querySelector<HTMLElement>(`.fc-feature-bar-${idx}`);
              const label = desktopCanvas.querySelector<HTMLElement>(`.fc-feature-label-${idx}`);
              const hoverInner = cardImg?.querySelector<HTMLElement>(".crop-hover-layer");

              const onEnter = () => {
                if (hoverInner) gsap.to(hoverInner, { scale: 1.06, duration: 0.55, ease: "power3.out", overwrite: "auto" });
                if (badge) gsap.to(badge, { scale: 1.14, duration: 0.32, ease: "back.out(2)", overwrite: "auto" });
                if (bar) gsap.to(bar, { scaleX: 1.45, transformOrigin: "left center", duration: 0.38, ease: "power3.out", overwrite: "auto" });
                if (label) gsap.to(label, { color: "#f6851f", duration: 0.3, ease: "power2.out", overwrite: "auto" });
              };
              const onLeave = () => {
                if (hoverInner) gsap.to(hoverInner, { scale: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" });
                if (badge) gsap.to(badge, { scale: 1, duration: 0.32, ease: "power2.out", overwrite: "auto" });
                if (bar) gsap.to(bar, { scaleX: 1, duration: 0.38, ease: "power3.out", overwrite: "auto" });
                if (label) gsap.to(label, { color: "#414143", duration: 0.3, ease: "power2.out", overwrite: "auto" });
              };

              [cardImg, badge, label].forEach((el) => {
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

      // MOBILE & TABLET (< 1280px)
      mm.add(
        "(max-width: 1279px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".fc-m-hero", {
            x: -44,
            scale: 0.94,
            opacity: 0,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".fc-m-amenity", {
            y: 34,
            scale: 0.94,
            opacity: 0,
            duration: 0.78,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".fc-m-amenities",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".fc-m-feature", {
            x: (i: number) => (i % 2 === 0 ? -36 : 36),
            y: 26,
            scale: 0.94,
            opacity: 0,
            duration: 0.78,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".fc-m-features",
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
      id="future-city"
      ref={sectionRef}
      aria-label="Future City and Modern Living"
      className="relative w-full bg-white overflow-hidden scroll-mt-[64px]"
    >
      {/* ================= DESKTOP EXACT 1920x1080 COMPOSITION ================= */}
      <div
        className="hidden xl:block pdf-canvas-section"
        style={{ height: "calc(1100 * var(--u))" }}
      >
        {/* Heading 1 & Subheading */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(126.38 * var(--u))",
            top: "calc(72 * var(--u))",
          }}
        >
          <h2
            className="fc-heading-1 font-futura-medium uppercase text-[#414143]"
            style={{
              fontSize: "clamp(23px, calc(28 * var(--u)), 29px)",
              lineHeight: 1.15,
            }}
          >
            A GLOBAL DESTINATION DESERVES AN EQUALLY{" "}
            <span className="text-[#f6851f]">
              FORWARD LOOKING WAY OF LIVING.
            </span>
          </h2>
        </div>
        <p
          className="fc-heading-1 absolute font-futura-medium text-[#515254]"
          style={{
            left: "calc(126.38 * var(--u))",
            top: "calc(112 * var(--u))",
            fontSize: "clamp(15px, calc(16 * var(--u)), 17px)",
            lineHeight: 1.35,
          }}
        >
          Introducing a magnificent vision of tomorrow in Global Navi Mumbai.
        </p>

        {/* Main 30 Acres Township Image */}
        <div
          className="fc-hero-mask hover-card absolute group cursor-default"
          style={{
            left: "calc(124.351 * var(--u))",
            top: "calc(159.08 * var(--u))",
            width: "calc(718.193 * var(--u))",
            height: "calc(283.324 * var(--u))",
          }}
        >
          <CropImage
            src="/assets/images/p5-township-hero.webp"
            alt="30-acre township vision in Global Navi Mumbai"
            box={{ x: 124.351, y: 159.08, w: 718.193, h: 283.324 }}
            imgRect={{ x: 67.22, y: 27.62, w: 792.12, h: 565.73 }}
            cornerClass="corner-tr-hero"
            className="w-full h-full"
          />
        </div>

        {/* 30 ACRES Typography */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(124.35 * var(--u))",
            top: "calc(453 * var(--u))",
          }}
        >
          <div
            className="fc-acres-num font-futura-medium text-[#f6851f] uppercase"
            style={{
              fontSize: "calc(43.41 * var(--u))",
              lineHeight: 1.05,
            }}
          >
            30 ACRES
          </div>
        </div>
        <div
          className="fc-acres-sub absolute font-futura-medium text-[#414143] uppercase"
          style={{
            left: "calc(340 * var(--u))",
            top: "calc(461 * var(--u))",
            fontSize: "clamp(14px, calc(15 * var(--u)), 16.5px)",
            lineHeight: 1.45,
          }}
        >
          <div>A CITY - SCALE VISION. A WORLD OF</div>
          <div>EXTRAORDINARY POSSIBILITIES.</div>
        </div>

        {/* 3 Amenity Images */}
        {AMENITIES.map((am, idx) => (
          <div key={am.label}>
            <div
              className={`fc-amenity-img-${idx} hover-card absolute group cursor-default`}
              style={{
                left: `calc(${am.box.x} * var(--u))`,
                top: `calc(${am.box.y} * var(--u))`,
                width: `calc(${am.box.w} * var(--u))`,
                height: `calc(${am.box.h} * var(--u))`,
              }}
            >
              <CropImage
                src={am.src}
                alt={am.alt}
                box={am.box}
                imgRect={am.imgRect}
                cornerClass="corner-tr-amenity"
                className="w-full h-full"
              />
            </div>
            {/* Orange Accent Bar */}
            <div
              aria-hidden="true"
              className={`fc-amenity-bar-${idx} absolute bg-[#f6851f]`}
              style={{
                left: `calc(${am.box.x} * var(--u))`,
                top: "calc(416.16 * var(--u))",
                width: "calc(45.69 * var(--u))",
                height: "calc(4.57 * var(--u))",
              }}
            />
            <p
              className={`fc-amenity-label-${idx} absolute font-futura-medium uppercase text-[#414143]`}
              style={{
                left: `calc(${am.box.x} * var(--u))`,
                top: "calc(429 * var(--u))",
                width: `calc(${am.box.w + 18} * var(--u))`,
                fontSize: "clamp(13px, calc(14.5 * var(--u)), 15.5px)",
                lineHeight: 1.25,
              }}
            >
              {am.label}
            </p>
          </div>
        ))}

        {/* Horizontal Divider 1 */}
        <div
          aria-hidden="true"
          className="fc-divider-1 absolute bg-[#cecfd1]"
          style={{
            left: "calc(121.5 * var(--u))",
            top: "calc(535.2 * var(--u))",
            width: "calc(1689.8 * var(--u))",
            height: "calc(1.04 * var(--u))",
          }}
        />

        {/* Heading 2 */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(126.49 * var(--u))",
            top: "calc(561 * var(--u))",
          }}
        >
          <h2
            className="fc-heading-2 font-futura-medium uppercase text-[#414143]"
            style={{
              fontSize: "calc(28 * var(--u))",
              lineHeight: 1.15,
            }}
          >
            MODERN LIVING,{" "}
            <span className="text-[#f6851f]">
              REIMAGINED FOR A GLOBAL GENERATION.
            </span>
          </h2>
        </div>

        {/* 5 Modern Living Features */}
        {FEATURES.map((feat, idx) => (
          <React.Fragment key={feat.num}>
            <div
              className={`fc-feature-img-${idx} absolute group cursor-default`}
              style={{
                left: `calc(${feat.box.x} * var(--u))`,
                top: `calc(${feat.box.y} * var(--u))`,
                width: `calc(${feat.box.w} * var(--u))`,
                height: `calc(${feat.box.h} * var(--u))`,
              }}
            >
              <CropImage
                src={feat.src}
                alt={feat.alt}
                box={feat.box}
                imgRect={feat.imgRect}
                cornerClass="corner-tr-feature"
                className="w-full h-full"
              />
            </div>

            {/* Orange Numbered Circle Badge overlapping left edge */}
            <div
              className={`fc-feature-badge-${idx} fc-feature-badge-item absolute z-20 rounded-full bg-[#f6851f] border-white flex items-center justify-center font-futura-bold text-white cursor-default`}
              style={{
                left: `calc(${feat.circleX} * var(--u))`,
                top: `calc(${feat.circleY} * var(--u))`,
                width: "calc(30.8 * var(--u))",
                height: "calc(30.8 * var(--u))",
                borderWidth: "calc(1.5 * var(--u))",
                fontSize: "calc(15.39 * var(--u))",
                lineHeight: 1,
              }}
            >
              {feat.num}
            </div>

            {/* Orange Accent Bar */}
            <div
              aria-hidden="true"
              className={`fc-feature-bar-${idx} absolute bg-[#f6851f]`}
              style={{
                left: `calc(${feat.box.x} * var(--u))`,
                top: `calc(${feat.box.y + feat.box.h} * var(--u))`,
                width: "calc(38.48 * var(--u))",
                height: "calc(3.85 * var(--u))",
              }}
            />

            {/* Label */}
            <p
              className={`fc-feature-label-${idx} absolute font-futura-medium uppercase text-[#414143]`}
              style={{
                left: `calc(${feat.box.x} * var(--u))`,
                top: `calc(${feat.box.y + feat.box.h + 12.5} * var(--u))`,
                width: `calc(${feat.box.w} * var(--u))`,
                fontSize: "clamp(13.5px, calc(14.5 * var(--u)), 15.5px)",
                lineHeight: 1.25,
              }}
            >
              {feat.label}
            </p>
          </React.Fragment>
        ))}

        {/* Horizontal Divider 2 */}
        <div
          aria-hidden="true"
          className="fc-divider-2 absolute bg-[#cecfd1]"
          style={{
            left: "calc(121.5 * var(--u))",
            top: "calc(857.8 * var(--u))",
            width: "calc(1689.8 * var(--u))",
            height: "calc(1.04 * var(--u))",
          }}
        />

        {/* Bottom Orange Box: A FUTURE CITY. FOR EVERY GENERATION. */}
        <div
          className="fc-gen-box absolute bg-[#f6851f] flex flex-col justify-center font-futura-medium uppercase text-white"
          style={{
            left: "calc(124.62 * var(--u))",
            top: "calc(903.94 * var(--u))",
            width: "calc(329.57 * var(--u))",
            height: "calc(92.69 * var(--u))",
            paddingLeft: "calc(28 * var(--u))",
            fontSize: "calc(24.85 * var(--u))",
            lineHeight: 1.2,
          }}
        >
          <div>A FUTURE CITY.</div>
          <div>FOR EVERY GENERATION.</div>
        </div>

        {/* Generational Heading */}
        <h3
          className="fc-gen-heading absolute font-futura-medium uppercase text-[#414143]"
          style={{
            left: "calc(502 * var(--u))",
            top: "calc(899 * var(--u))",
            fontSize: "calc(22.3 * var(--u))",
            lineHeight: 1.15,
          }}
        >
          FOR THE YOUNG. THE YOUNG AT HEART. AND EVERY GENERATION IN BETWEEN.
        </h3>

        {/* 4 Generational Icons & Descriptions */}
        {GENERATIONS.map((gen) => (
          <div key={gen.icon} className="fc-gen-item hover-group">
            <div
              className="fc-gen-icon hover-lift-icon absolute"
              style={{
                left: `calc(${gen.iconX} * var(--u))`,
                top: "calc(941.2 * var(--u))",
                width: `calc(${gen.iconW} * var(--u))`,
                height: "calc(56.03 * var(--u))",
              }}
            >
              <img
                src={gen.icon}
                alt={gen.lines.join(" ")}
                className="w-full h-full object-contain"
              />
            </div>
            <p
              className="absolute font-futura-medium text-[#515254]"
              style={{
                left: `calc(${gen.textX} * var(--u))`,
                top: "calc(941 * var(--u))",
                width: "calc(250 * var(--u))",
                fontSize: "clamp(14.5px, calc(15.5 * var(--u)), 16.5px)",
                lineHeight: 1.28,
              }}
            >
              {gen.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1280px) ================= */}
      <div className="xl:hidden py-10 px-4 sm:px-8 bg-white">
        <h2 className="font-futura-medium uppercase text-[#414143] text-xl sm:text-2xl leading-snug">
          A GLOBAL DESTINATION DESERVES AN EQUALLY{" "}
          <span className="text-[#f6851f]">
            FORWARD LOOKING WAY OF LIVING.
          </span>
        </h2>
        <p className="font-futura-medium text-[#515254] text-[15px] sm:text-base mt-1.5 mb-5 leading-relaxed">
          Introducing a magnificent vision of tomorrow in Global Navi Mumbai.
        </p>

        {/* Township Hero + 30 Acres */}
        <div className="fc-m-hero mb-4">
          <CropImage
            src="/assets/images/p5-township-hero.webp"
            alt="30-acre township vision in Global Navi Mumbai"
            box={{ x: 124.351, y: 159.08, w: 718.193, h: 283.324 }}
            imgRect={{ x: 67.22, y: 27.62, w: 792.12, h: 565.73 }}
            mobileAspect="aspect-[16/7]"
            mobileCornerClass="corner-tr-hero-mobile"
          />
        </div>
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <span className="font-futura-medium text-[#f6851f] text-3xl sm:text-4xl uppercase">
            30 ACRES
          </span>
          <p className="font-futura-medium text-[#414143] text-sm sm:text-[15px] uppercase leading-snug">
            A CITY - SCALE VISION. A WORLD OF EXTRAORDINARY POSSIBILITIES.
          </p>
        </div>

        {/* 3 Amenities */}
        <div className="fc-m-amenities grid grid-cols-1 sm:grid-cols-3 gap-5">
          {AMENITIES.map((am) => (
            <div key={am.label} className="fc-m-amenity">
              <CropImage
                src={am.src}
                alt={am.alt}
                box={am.box}
                imgRect={am.imgRect}
                mobileAspect="aspect-[3/2]"
                mobileCornerClass="corner-tr-amenity-mobile"
              />
              <div className="w-10 h-1 bg-[#f6851f]" />
              <p className="font-futura-medium uppercase text-[#414143] text-sm sm:text-[15px] mt-2">
                {am.label}
              </p>
            </div>
          ))}
        </div>

        <hr className="border-[#cecfd1] my-8" />

        <h2 className="font-futura-medium uppercase text-[#414143] text-xl sm:text-2xl leading-snug mb-6">
          MODERN LIVING,{" "}
          <span className="text-[#f6851f]">
            REIMAGINED FOR A GLOBAL GENERATION.
          </span>
        </h2>

        {/* 5 Features */}
        <div className="fc-m-features grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {FEATURES.map((feat) => (
            <div key={feat.num} className="fc-m-feature relative pl-3">
              <div className="relative">
                <CropImage
                  src={feat.src}
                  alt={feat.alt}
                  box={feat.box}
                  imgRect={feat.imgRect}
                  mobileAspect="aspect-[16/10]"
                  mobileCornerClass="corner-tr-feature-mobile"
                />
                <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#f6851f] border border-white text-white font-futura-bold text-sm flex items-center justify-center">
                  {feat.num}
                </span>
                <div className="w-9 h-1 bg-[#f6851f]" />
              </div>
              <p className="font-futura-medium uppercase text-[#414143] text-sm sm:text-[15px] mt-2">
                {feat.label}
              </p>
            </div>
          ))}
        </div>

        <hr className="border-[#cecfd1] my-8" />

        {/* Bottom Generational Living */}
        <div className="space-y-6">
          <div className="bg-[#f6851f] px-5 py-4 font-futura-medium uppercase text-white text-lg sm:text-xl leading-snug inline-block">
            <div>A FUTURE CITY.</div>
            <div>FOR EVERY GENERATION.</div>
          </div>

          <div>
            <h3 className="font-futura-medium uppercase text-[#414143] text-base sm:text-lg mb-4">
              FOR THE YOUNG. THE YOUNG AT HEART. AND EVERY GENERATION IN
              BETWEEN.
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {GENERATIONS.map((gen) => (
                <div
                  key={gen.icon}
                  className="flex items-center gap-3"
                >
                  <img
                    src={gen.icon}
                    alt={gen.lines.join(" ")}
                    className="h-11 w-auto shrink-0 object-contain"
                  />
                  <p className="font-futura-medium text-[#515254] text-[15px] leading-snug">
                    {gen.lines.join(" ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
