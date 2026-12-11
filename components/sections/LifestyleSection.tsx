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

const COLLAGE_STACK = [
  {
    src: "/assets/images/p4-iskcon-temple.webp",
    alt: "ISKCON Temple Kharghar",
    box: { x: 367, y: 612, w: 202, h: 137 },
    imgRect: { x: 388.55, y: 562.05, w: 327.26, h: 218.17 },
    pill: "ISKCON TEMPLE",
    pillBox: { x: 379, y: 714, w: 142, h: 27 },
  },
  {
    src: "/assets/images/p4-central-park.webp",
    alt: "Central Park Kharghar",
    box: { x: 367, y: 761, w: 202, h: 137 },
    imgRect: { x: 386.56, y: 633.33, w: 331.23, h: 221.08 },
    pill: "CENTRAL PARK",
    pillBox: { x: 379, y: 862, w: 142, h: 27 },
  },
  {
    src: "/assets/images/p4-little-world-mall.webp",
    alt: "Little World Mall Kharghar",
    box: { x: 367, y: 910, w: 202, h: 137 },
    imgRect: { x: 386.11, y: 765.68, w: 332.14, h: 214.71 },
    pill: "LITTLE WORLD MALL",
    pillBox: { x: 379, y: 1010, w: 168, h: 27 },
  },
];

export function LifestyleSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP: Triggered khargharhills-Style Curtain & Zoom-Settle + Continuous Parallax + Ambient/Hover
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const desktopCanvas =
            sectionRef.current?.querySelector<HTMLElement>(".pdf-canvas-section") || null;

          // Resting-state controller (activated after lower act completes, auto-paused offscreen)
          const idleCtrl = createSectionIdleController(sectionRef.current, () => {
            const loops: gsap.core.Animation[] = [];

            // 1. Atmospheric movements inside Earth (01) and Green Hills (04)
            const earthLayer = desktopCanvas?.querySelector<HTMLElement>(
              ".life-card-01 .crop-ambient-layer"
            );
            const hillsLayer = desktopCanvas?.querySelector<HTMLElement>(
              ".life-card-04 .crop-ambient-layer"
            );
            if (earthLayer) {
              loops.push(
                gsap.to(earthLayer, {
                  scale: 1.05,
                  xPercent: 1.4,
                  yPercent: -1.1,
                  duration: 13.5,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                })
              );
            }
            if (hillsLayer) {
              loops.push(
                gsap.to(hillsLayer, {
                  scale: 1.05,
                  xPercent: -1.4,
                  yPercent: 1.2,
                  duration: 14.5,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 0.8,
                })
              );
            }

            // 2. Subtle sequential transform pulse across 01..04 orange numbered badges
            loops.push(
              gsap.to(".life-badge-item", {
                scale: 1.06,
                duration: 1.15,
                ease: "sine.inOut",
                stagger: {
                  each: 0.85,
                  repeat: -1,
                  yoyo: true,
                },
              })
            );

            return loops;
          });

          // Upper Row (01 & 02)
          const upperTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 76%",
              toggleActions: "play none none reverse",
            },
          });

          upperTl
            .fromTo(
              ".life-heading-1",
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.9 },
              0
            )
            .fromTo(
              ".life-card-01",
              { xPercent: -42, yPercent: 12, scale: 0.91, opacity: 0, clipPath: "inset(6% 6% 6% 6%)" },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.15,
                ease: "power3.out",
              },
              0.15
            )
            .fromTo(
              ".life-card-01 img",
              { scale: 1.2 },
              { scale: 1, duration: 1.38, ease: "power3.out" },
              0.15
            )
            .fromTo(
              ".life-badge-01",
              { scale: 0.55, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.8)" },
              0.42
            )
            .fromTo(
              ".life-copy-01",
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75 },
              0.45
            )
            .fromTo(
              ".life-card-02",
              { xPercent: 42, yPercent: 12, scale: 0.91, opacity: 0, clipPath: "inset(6% 6% 6% 6%)" },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.15,
                ease: "power3.out",
              },
              0.3
            )
            .fromTo(
              ".life-card-02 img",
              { scale: 1.2 },
              { scale: 1, duration: 1.38, ease: "power3.out" },
              0.3
            )
            .fromTo(
              ".life-badge-02",
              { scale: 0.55, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.8)" },
              0.58
            )
            .fromTo(
              ".life-copy-02",
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75 },
              0.62
            )
            .fromTo(
              ".life-divider",
              { scaleX: 0, transformOrigin: "center center" },
              { scaleX: 1, duration: 0.9, ease: "power3.inOut" },
              0.72
            );

          // Lower Row (03 Collage & 04 Green Living)
          const lowerTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
            onComplete: () => idleCtrl.activate(),
          });

          lowerTl
            .fromTo(
              ".life-heading-2",
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.9 },
              0
            )
            .fromTo(
              ".life-card-03-main",
              { xPercent: -28, yPercent: 45, scale: 0.9, opacity: 0, clipPath: "inset(6% 6% 6% 6%)" },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.15,
                ease: "power3.out",
              },
              0.12
            )
            .fromTo(
              ".life-card-03-main img",
              { scale: 1.2 },
              { scale: 1, duration: 1.38, ease: "power3.out" },
              0.12
            )
            .fromTo(
              ".life-badge-03",
              { scale: 0.55, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.8)" },
              0.38
            )
            .fromTo(
              ".life-pill-golf",
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6 },
              0.62
            );

          COLLAGE_STACK.forEach((_, idx) => {
            const t = 0.22 + idx * 0.15;
            lowerTl
              .fromTo(
                `.life-stack-${idx}`,
                { xPercent: 52, yPercent: 16, scale: 0.9, opacity: 0 },
                { xPercent: 0, yPercent: 0, scale: 1, opacity: 1, duration: 1.0, ease: "power3.out" },
                t
              )
              .fromTo(
                `.life-stack-${idx} img`,
                { scale: 1.18 },
                { scale: 1, duration: 1.22, ease: "power3.out" },
                t
              )
              .fromTo(
                `.life-stack-pill-${idx}`,
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5 },
                t + 0.36
              );
          });

          lowerTl
            .fromTo(
              ".life-copy-03",
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75 },
              0.55
            )
            .fromTo(
              ".life-card-04",
              { xPercent: 42, yPercent: 18, scale: 0.91, opacity: 0, clipPath: "inset(6% 6% 6% 6%)" },
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.15,
                ease: "power3.out",
              },
              0.42
            )
            .fromTo(
              ".life-card-04 img",
              { scale: 1.2 },
              { scale: 1, duration: 1.38, ease: "power3.out" },
              0.42
            )
            .fromTo(
              ".life-badge-04",
              { scale: 0.55, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.8)" },
              0.72
            )
            .fromTo(
              ".life-copy-04",
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75 },
              0.76
            );

          // Continuous full-viewport parallax depth across all 7 editorial photos
          attachSectionParallax(desktopCanvas, sectionRef.current);

          return () => idleCtrl.destroy();
        }
      );

      // MOBILE & TABLET (< 1280px): Editorial spatial directional entrances
      mm.add(
        "(max-width: 1279px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".life-m-card", {
            x: (i: number) => (i % 2 === 0 ? -44 : 44),
            y: 28,
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            stagger: 0.16,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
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
      id="lifestyle"
      ref={sectionRef}
      aria-label="Global Lifestyle and Opportunities"
      className="relative w-full bg-white overflow-hidden scroll-mt-[64px]"
    >
      {/* ================= DESKTOP EXACT EDITORIAL COMPOSITION ================= */}
      <div
        className="hidden xl:block pdf-canvas-section"
        style={{ height: "calc(1140 * var(--u))" }}
      >
        {/* Top Heading */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(89.29 * var(--u))",
            top: "calc(56 * var(--u))",
          }}
        >
          <h2
            className="life-heading-1 font-futura-medium uppercase text-[#414143]"
            style={{
              fontSize: "clamp(23px, calc(28 * var(--u)), 29px)",
              lineHeight: 1.15,
            }}
          >
            A GLOBAL ADDRESS.{" "}
            <span className="text-[#f6851f]">A WHOLE NEW WORLD OF LIVING.</span>
          </h2>
        </div>

        {/* 01 / GLOBAL CONNECTIVITY */}
        <div
          className="life-card-01 hover-card absolute group cursor-default"
          style={{
            left: "calc(89.285 * var(--u))",
            top: "calc(128 * var(--u))",
            width: "calc(480 * var(--u))",
            height: "calc(256 * var(--u))",
          }}
        >
          <CropImage
            src="/assets/images/p4-connectivity.webp"
            alt="Global connectivity from Navi Mumbai across Mumbai and the world"
            box={{ x: 89.285, y: 128, w: 480, h: 256 }}
            imgRect={{ x: 76.55, y: 125.33, w: 693.82, h: 348.18 }}
            fitCover
            className="w-full h-full"
          />
          <div
            className="life-badge-01 life-badge-item hover-badge-pop absolute left-0 top-0 bg-[#f6851f] flex items-center justify-center font-futura-medium text-white z-10"
            style={{
              width: "calc(59.01 * var(--u))",
              height: "calc(59.01 * var(--u))",
              fontSize: "calc(23.09 * var(--u))",
            }}
          >
            01
          </div>
        </div>

        <div
          className="life-copy-01 absolute font-futura-medium"
          style={{
            left: "calc(590 * var(--u))",
            top: "calc(126 * var(--u))",
            width: "calc(325 * var(--u))",
          }}
        >
          <h3
            className="text-[#f6851f] uppercase"
            style={{
              fontSize: "clamp(14.5px, calc(15.5 * var(--u)), 17px)",
              letterSpacing: "0.14em",
              lineHeight: 1.32,
            }}
          >
            01 / GLOBAL CONNECTIVITY
          </h3>
          <p
            className="text-[#515254]"
            style={{
              fontSize: "clamp(15px, calc(16 * var(--u)), 17px)",
              lineHeight: 1.54,
              marginTop: "calc(10 * var(--u))",
            }}
          >
            With modern metro networks, new tunnels, Atal Setu and Navi Mumbai
            International Airport, the region is becoming better connected to
            the business districts of Mumbai and to destinations across the
            world. More possibilities for work, travel and life.
          </p>
        </div>

        {/* 02 / GLOBAL OPPORTUNITIES */}
        <div
          className="life-card-02 hover-card absolute group cursor-default"
          style={{
            left: "calc(987 * var(--u))",
            top: "calc(128 * var(--u))",
            width: "calc(485 * var(--u))",
            height: "calc(256 * var(--u))",
          }}
        >
          <CropImage
            src="/assets/images/p4-opportunities.webp"
            alt="Global corporate parks, hyperscale data centres and technology-led industries"
            box={{ x: 987, y: 128, w: 485, h: 256 }}
            imgRect={{ x: 999.14, y: 14.47, w: 683.61, h: 441.62 }}
            fitCover
            className="w-full h-full"
          />
          <div
            className="life-badge-02 life-badge-item hover-badge-pop absolute left-0 top-0 bg-[#f6851f] flex items-center justify-center font-futura-medium text-white z-10"
            style={{
              width: "calc(59.01 * var(--u))",
              height: "calc(59.01 * var(--u))",
              fontSize: "calc(23.09 * var(--u))",
            }}
          >
            02
          </div>
        </div>

        <div
          className="life-copy-02 absolute font-futura-medium"
          style={{
            left: "calc(1493 * var(--u))",
            top: "calc(126 * var(--u))",
            width: "calc(342 * var(--u))",
          }}
        >
          <h3
            className="text-[#f6851f] uppercase"
            style={{
              fontSize: "clamp(14.5px, calc(15.5 * var(--u)), 17px)",
              letterSpacing: "0.14em",
              lineHeight: 1.32,
            }}
          >
            02 / GLOBAL OPPORTUNITIES
          </h3>
          <p
            className="text-[#515254]"
            style={{
              fontSize: "clamp(15px, calc(16 * var(--u)), 17px)",
              lineHeight: 1.54,
              marginTop: "calc(10 * var(--u))",
            }}
          >
            The emergence of corporate parks, hyperscale data centres and
            technology - led industries opens up the prospect of a new
            generation of careers. A place where tomorrow&rsquo;s professionals
            can aspire to build both their careers and their lives.
          </p>
        </div>

        {/* Horizontal Divider */}
        <div
          aria-hidden="true"
          className="life-divider absolute bg-[#cecfd1]"
          style={{
            left: "calc(88.46 * var(--u))",
            top: "calc(506 * var(--u))",
            width: "calc(1741.28 * var(--u))",
            height: "calc(1.04 * var(--u))",
          }}
        />

        {/* Middle Heading */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: "calc(89.29 * var(--u))",
            top: "calc(542 * var(--u))",
          }}
        >
          <h2
            className="life-heading-2 font-futura-medium uppercase text-[#414143]"
            style={{
              fontSize: "clamp(23px, calc(28 * var(--u)), 29px)",
              lineHeight: 1.15,
            }}
          >
            THE AMBITION OF A GLOBAL CITY.{" "}
            <span className="text-[#f6851f]">
              THE SOUL OF A BEAUTIFUL LIFE.
            </span>
          </h2>
        </div>

        {/* 03 / GLOBAL LIFESTYLE — Golf Valley Large Left */}
        <div
          className="life-card-03-main hover-card absolute group cursor-default"
          style={{
            left: "calc(89.339 * var(--u))",
            top: "calc(612 * var(--u))",
            width: "calc(264 * var(--u))",
            height: "calc(435 * var(--u))",
          }}
        >
          <CropImage
            src="/assets/images/p4-golf-valley.webp"
            alt="Kharghar Valley Golf Course"
            box={{ x: 89.339, y: 612, w: 264, h: 435 }}
            imgRect={{ x: -66.05, y: 557.41, w: 644.84, h: 429.89 }}
            fitCover
            className="w-full h-full"
          />
          <div
            className="life-badge-03 life-badge-item hover-badge-pop absolute left-0 top-0 bg-[#f6851f] flex items-center justify-center font-futura-medium text-white z-10"
            style={{
              width: "calc(59.01 * var(--u))",
              height: "calc(59.01 * var(--u))",
              fontSize: "calc(23.09 * var(--u))",
            }}
          >
            03
          </div>
          <div
            className="life-pill-golf hover-pill-lift absolute bg-white rounded-full flex items-center justify-center font-futura-medium uppercase text-[#414143] z-10"
            style={{
              left: "calc(14 * var(--u))",
              bottom: "calc(12 * var(--u))",
              width: "calc(136 * var(--u))",
              height: "calc(27 * var(--u))",
              fontSize: "clamp(10.5px, calc(11.5 * var(--u)), 12.5px)",
              letterSpacing: "0.14em",
            }}
          >
            GOLF VALLEY
          </div>
        </div>

        {/* 03 / GLOBAL LIFESTYLE — 3 Stacked Right Collage Images */}
        {COLLAGE_STACK.map((item, idx) => (
          <div
            key={item.pill}
            className={`life-stack-${idx} hover-card absolute group cursor-default`}
            style={{
              left: `calc(${item.box.x} * var(--u))`,
              top: `calc(${item.box.y} * var(--u))`,
              width: `calc(${item.box.w} * var(--u))`,
              height: `calc(${item.box.h} * var(--u))`,
            }}
          >
            <CropImage
              src={item.src}
              alt={item.alt}
              box={item.box}
              imgRect={item.imgRect}
              fitCover
              className="w-full h-full"
            />
            <div
              className={`life-stack-pill-${idx} hover-pill-lift absolute bg-white rounded-full flex items-center justify-center font-futura-medium uppercase text-[#414143] z-10`}
              style={{
                left: `calc(${item.pillBox.x - item.box.x} * var(--u))`,
                top: `calc(${item.pillBox.y - item.box.y} * var(--u))`,
                width: `calc(${item.pillBox.w} * var(--u))`,
                height: `calc(${item.pillBox.h} * var(--u))`,
                fontSize: "clamp(10px, calc(11 * var(--u)), 12px)",
                letterSpacing: "0.12em",
              }}
            >
              {item.pill}
            </div>
          </div>
        ))}

        <div
          className="life-copy-03 absolute font-futura-medium"
          style={{
            left: "calc(590 * var(--u))",
            top: "calc(610 * var(--u))",
            width: "calc(325 * var(--u))",
          }}
        >
          <h3
            className="text-[#f6851f] uppercase"
            style={{
              fontSize: "clamp(14.5px, calc(15.5 * var(--u)), 17px)",
              letterSpacing: "0.14em",
              lineHeight: 1.32,
            }}
          >
            03 / GLOBAL LIFESTYLE
          </h3>
          <p
            className="text-[#515254]"
            style={{
              fontSize: "clamp(15px, calc(16 * var(--u)), 17px)",
              lineHeight: 1.54,
              marginTop: "calc(12 * var(--u))",
            }}
          >
            A round of golf at Kharghar Valley Golf Course. An evening at
            ISKCON Temple. A family outing to Central Park. Add leading schools,
            institutions such as NIFT and Bharati Vidyapeeth, healthcare, cafés
            and retail destinations like Little World Mall. A rich lifestyle
            ecosystem for every generation.
          </p>
        </div>

        {/* 04 / GREEN LIVING */}
        <div
          className="life-card-04 hover-card absolute group cursor-default"
          style={{
            left: "calc(987 * var(--u))",
            top: "calc(612 * var(--u))",
            width: "calc(485 * var(--u))",
            height: "calc(435 * var(--u))",
          }}
        >
          <CropImage
            src="/assets/images/p4-green-living.webp"
            alt="Rolling green hills and open skies around Kharghar"
            box={{ x: 987, y: 612, w: 485, h: 435 }}
            imgRect={{ x: 965.65, y: 546.41, w: 656.77, h: 438.36 }}
            fitCover
            className="w-full h-full"
          />
          <div
            className="life-badge-04 life-badge-item hover-badge-pop absolute left-0 top-0 bg-[#f6851f] flex items-center justify-center font-futura-medium text-white z-10"
            style={{
              width: "calc(59.01 * var(--u))",
              height: "calc(59.01 * var(--u))",
              fontSize: "calc(23.09 * var(--u))",
            }}
          >
            04
          </div>
        </div>

        <div
          className="life-copy-04 absolute font-futura-medium"
          style={{
            left: "calc(1493 * var(--u))",
            top: "calc(610 * var(--u))",
            width: "calc(342 * var(--u))",
          }}
        >
          <h3
            className="text-[#f6851f] uppercase"
            style={{
              fontSize: "clamp(14.5px, calc(15.5 * var(--u)), 17px)",
              letterSpacing: "0.14em",
              lineHeight: 1.32,
            }}
          >
            04 / GREEN LIVING
          </h3>
          <p
            className="text-[#515254]"
            style={{
              fontSize: "clamp(15px, calc(16 * var(--u)), 17px)",
              lineHeight: 1.54,
              marginTop: "calc(12 * var(--u))",
            }}
          >
            Rolling hills, lush green surroundings and open skies offer a
            refreshing contrast to the energy of urban life. A place where
            mornings can be calmer, evenings more relaxed and weekends spent
            closer to nature.
          </p>
        </div>
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1280px) ================= */}
      <div className="xl:hidden py-10 px-4 sm:px-8 bg-white">
        <h2 className="font-futura-medium uppercase text-[#414143] text-xl sm:text-2xl leading-snug mb-6">
          A GLOBAL ADDRESS.{" "}
          <span className="text-[#f6851f]">A WHOLE NEW WORLD OF LIVING.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 01 */}
          <div className="life-m-card space-y-3">
            <div className="relative">
              <CropImage
                src="/assets/images/p4-connectivity.webp"
                alt="Global connectivity"
                box={{ x: 89.285, y: 174.339, w: 614.354, h: 250.152 }}
                imgRect={{ x: 76.55, y: 125.33, w: 693.82, h: 348.18 }}
                mobileAspect="aspect-[16/9]"
              />
              <span className="absolute left-0 top-0 w-11 h-11 bg-[#f6851f] text-white font-futura-medium text-lg flex items-center justify-center">
                01
              </span>
            </div>
            <div className="font-futura-medium">
              <h3 className="text-[#f6851f] text-sm sm:text-base tracking-[0.16em] uppercase">
                01 / GLOBAL CONNECTIVITY
              </h3>
              <p className="text-[#515254] text-[15px] sm:text-base leading-[1.6] mt-2">
                With modern metro networks, new tunnels, Atal Setu and Navi
                Mumbai International Airport, the region is becoming better
                connected to the business districts of Mumbai and to
                destinations across the world. More possibilities for work,
                travel and life.
              </p>
            </div>
          </div>

          {/* 02 */}
          <div className="life-m-card space-y-3">
            <div className="relative">
              <CropImage
                src="/assets/images/p4-opportunities.webp"
                alt="Global opportunities"
                box={{ x: 1005.822, y: 166.304, w: 614.354, h: 250.151 }}
                imgRect={{ x: 999.14, y: 14.47, w: 683.61, h: 441.62 }}
                mobileAspect="aspect-[16/9]"
              />
              <span className="absolute left-0 top-0 w-11 h-11 bg-[#f6851f] text-white font-futura-medium text-lg flex items-center justify-center">
                02
              </span>
            </div>
            <div className="font-futura-medium">
              <h3 className="text-[#f6851f] text-sm sm:text-base tracking-[0.16em] uppercase">
                02 / GLOBAL OPPORTUNITIES
              </h3>
              <p className="text-[#515254] text-[15px] sm:text-base leading-[1.6] mt-2">
                The emergence of corporate parks, hyperscale data centres and
                technology - led industries opens up the prospect of a new
                generation of careers. A place where tomorrow&rsquo;s
                professionals can aspire to build both their careers and their
                lives.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-[#cecfd1] my-8" />

        <h2 className="font-futura-medium uppercase text-[#414143] text-xl sm:text-2xl leading-snug mb-6">
          THE AMBITION OF A GLOBAL CITY.{" "}
          <span className="text-[#f6851f]">THE SOUL OF A BEAUTIFUL LIFE.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 03 */}
          <div className="life-m-card space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <CropImage
                  src="/assets/images/p4-golf-valley.webp"
                  alt="Golf Valley"
                  box={{ x: 89.339, y: 566.861, w: 334.064, h: 410.982 }}
                  imgRect={{ x: -66.05, y: 557.41, w: 644.84, h: 429.89 }}
                  mobileAspect="aspect-[3/4] h-full"
                />
                <span className="absolute left-0 top-0 w-11 h-11 bg-[#f6851f] text-white font-futura-medium text-lg flex items-center justify-center">
                  03
                </span>
                <span className="absolute left-2 bottom-2 bg-white text-[#414143] font-futura-medium uppercase text-[11px] tracking-[0.12em] px-2.5 py-1 rounded-full">
                  GOLF VALLEY
                </span>
              </div>
              <div className="grid grid-rows-3 gap-2">
                {COLLAGE_STACK.map((item) => (
                  <div key={item.pill} className="relative">
                    <CropImage
                      src={item.src}
                      alt={item.alt}
                      box={item.box}
                      imgRect={item.imgRect}
                      mobileAspect="h-full min-h-[82px]"
                    />
                    <span className="absolute left-1.5 bottom-1.5 bg-white text-[#414143] font-futura-medium uppercase text-[10px] tracking-[0.1em] px-2 py-0.5 rounded-full">
                      {item.pill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="font-futura-medium">
              <h3 className="text-[#f6851f] text-sm sm:text-base tracking-[0.16em] uppercase">
                03 / GLOBAL LIFESTYLE
              </h3>
              <p className="text-[#515254] text-[15px] sm:text-base leading-[1.6] mt-2">
                A round of golf at Kharghar Valley Golf Course. An evening at
                ISKCON Temple. A family outing to Central Park. Add leading
                schools, institutions such as NIFT and Bharati Vidyapeeth,
                healthcare, cafés and retail destinations like Little World
                Mall. A rich lifestyle ecosystem for every generation.
              </p>
            </div>
          </div>

          {/* 04 */}
          <div className="life-m-card space-y-3">
            <div className="relative">
              <CropImage
                src="/assets/images/p4-green-living.webp"
                alt="Green Living"
                box={{ x: 1005.822, y: 563.965, w: 614.354, h: 413.878 }}
                imgRect={{ x: 965.65, y: 546.41, w: 656.77, h: 438.36 }}
                mobileAspect="aspect-[16/10]"
              />
              <span className="absolute left-0 top-0 w-11 h-11 bg-[#f6851f] text-white font-futura-medium text-lg flex items-center justify-center">
                04
              </span>
            </div>
            <div className="font-futura-medium">
              <h3 className="text-[#f6851f] text-sm sm:text-base tracking-[0.16em] uppercase">
                04 / GREEN LIVING
              </h3>
              <p className="text-[#515254] text-[15px] sm:text-base leading-[1.6] mt-2">
                Rolling hills, lush green surroundings and open skies offer a
                refreshing contrast to the energy of urban life. A place where
                mornings can be calmer, evenings more relaxed and weekends spent
                closer to nature.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
