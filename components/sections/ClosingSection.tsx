"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  createSectionIdleController,
  createSheenTween,
} from "@/components/animations/motionHelpers";

gsap.registerPlugin(ScrollTrigger);

const LEGAL_DISCLAIMER_LINE_1 =
  "All images, plans, layouts, amenities, elevations, specifications, dimensions and other representations displayed on this website are indicative and for illustrative purposes only and may be subject to change. The availability, applicability and continuation of any offer, scheme or promotional benefit shall be at the sole discretion of the Promoter";
const LEGAL_DISCLAIMER_LINE_2 =
  "and may be changed, modified, withdrawn or discontinued without prior notice. *Terms and Conditions Apply.";

export function ClosingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP: Triggered Cinematic Finale Curtain & Brand Reveal + Gentle Living Globe & Ribbon Sheen
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const idleCtrl = createSectionIdleController(sectionRef.current, () => [
            gsap.to(".closing-globe-img", {
              rotation: 3.2,
              scale: 1.032,
              duration: 7.2,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            }),
            createSheenTween(".closing-ribbon-sheen", {
              duration: 1.65,
              repeatDelay: 5.8,
              delay: 0.7,
            }),
          ]);

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
            onComplete: () => idleCtrl.activate(),
          });

          tl.fromTo(
            ".closing-logo-today",
            { x: -38, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.9 },
            0
          )
            .fromTo(
              ".closing-logo-prachar",
              { x: 38, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.9 },
              0.08
            )
            .fromTo(
              ".closing-dotted-rule",
              { scaleX: 0, opacity: 0, transformOrigin: "center center" },
              { scaleX: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" },
              0.3
            )
            .fromTo(
              ".closing-wordmark",
              {
                clipPath: "inset(0% 50% 0% 50%)",
                scale: 1.09,
                opacity: 0.2,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                opacity: 1,
                duration: 1.15,
                ease: "power4.inOut",
              },
              0.38
            )
            .fromTo(
              ".closing-banner",
              { clipPath: "inset(0% 50% 0% 50%)", opacity: 0 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.95,
                ease: "power4.inOut",
              },
              0.78
            )
            .fromTo(
              ".closing-banner-text",
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7 },
              1.02
            )
            .fromTo(
              ".closing-meta",
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8 },
              1.0
            );

          return () => idleCtrl.destroy();
        }
      );

      // MOBILE & TABLET (< 1024px)
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const idleCtrl = createSectionIdleController(sectionRef.current, () => [
            gsap.to(".closing-globe-img", {
              rotation: 3.2,
              scale: 1.032,
              duration: 7.2,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            }),
            createSheenTween(".closing-ribbon-sheen", {
              duration: 1.65,
              repeatDelay: 5.8,
              delay: 0.7,
            }),
          ]);

          const mTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
            onComplete: () => idleCtrl.activate(),
          });

          mTl
            .from(".closing-m-logos", {
              y: 18,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform,opacity",
            })
            .from(
              ".closing-m-wordmark",
              {
                clipPath: "inset(0 50% 0 50%)",
                opacity: 0,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "clipPath,opacity",
              },
              "-=0.35"
            )
            .from(
              ".closing-m-meta",
              {
                y: 12,
                opacity: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
              "-=0.4"
            );

          return () => idleCtrl.destroy();
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="closing"
      ref={sectionRef}
      aria-label="Global Navi Mumbai Closing Brand Experience and Legal Disclaimer"
      className="relative w-full bg-white overflow-hidden scroll-mt-[52px]"
    >
      {/* ================= DESKTOP EXACT 1920x1080 COMPOSITION ================= */}
      <div className="hidden lg:block pdf-canvas-section">
        {/* Top-right MahaRERA details & QR code */}
        <div
          className="closing-meta absolute z-10 text-left font-gotham text-[#221f1f]"
          style={{
            left: "calc(1608.68 * var(--u))",
            top: "calc(56.5 * var(--u))",
            width: "calc(198 * var(--u))",
          }}
        >
          <p
            style={{
              fontSize: "calc(13.17 * var(--u))",
              lineHeight: 1.15,
            }}
          >
            MahaRERA Registration No:
          </p>
          <p
            className="text-[#231f20]"
            style={{
              fontSize: "calc(19.16 * var(--u))",
              lineHeight: 1.2,
              marginTop: "calc(2 * var(--u))",
            }}
          >
            PM1270002601669
          </p>
          <p
            style={{
              fontSize: "calc(10.07 * var(--u))",
              lineHeight: 1.2,
              marginTop: "calc(2 * var(--u))",
            }}
          >
            https://maharera.maharashtra.gov.in
          </p>
        </div>

        <div
          className="closing-meta absolute z-10"
          style={{
            left: "calc(1805.8 * var(--u))",
            top: "calc(54.7 * var(--u))",
            width: "calc(59.1 * var(--u))",
            height: "calc(59.2 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/maharera-qr.svg"
            alt="MahaRERA Registration QR Code PM1270002601669"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Center Developer Logos (Today + Prachar) */}
        <div
          className="closing-logo-today absolute"
          style={{
            left: "calc(758.4 * var(--u))",
            top: "calc(295.4 * var(--u))",
            width: "calc(175.9 * var(--u))",
            height: "calc(76.9 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/logo-today.svg"
            alt="Today — Bhadresh & Bhavesh Group"
            className="w-full h-full object-contain"
          />
        </div>

        <div
          className="closing-logo-prachar absolute"
          style={{
            left: "calc(965 * var(--u))",
            top: "calc(279.3 * var(--u))",
            width: "calc(172 * var(--u))",
            height: "calc(95 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/logo-prachar.svg"
            alt="Prachar Developers — Building with Passion"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Subtle dotted rule below developer logos */}
        <div
          aria-hidden="true"
          className="closing-dotted-rule absolute border-b border-dotted border-[#a7a9ac]"
          style={{
            left: "calc(896 * var(--u))",
            top: "calc(447 * var(--u))",
            width: "calc(128 * var(--u))",
            height: "calc(1 * var(--u))",
          }}
        />

        {/* Center Global Navi Mumbai Logo with Cleanly Isolated Animated Globe */}
        <div
          className="closing-wordmark absolute"
          style={{
            left: "calc(660 * var(--u))",
            top: "calc(533 * var(--u))",
            width: "calc(588 * var(--u))",
            height: "calc(205 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/global-wordmark-text.webp"
            alt="Global Navi Mumbai"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain select-none"
          />
          <img
            src="/assets/logos/global-wordmark-globe.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="closing-globe-img absolute pointer-events-none select-none will-change-transform"
            style={{
              left: "32.1429%",
              top: "0.9756%",
              width: "22.1088%",
              height: "63.4146%",
            }}
          />
        </div>

        {/* Center Promotional Tagline Banner */}
        <div
          className="closing-banner gnm-gradient-bar absolute flex flex-col items-center justify-center text-white font-futura-regular uppercase text-center overflow-hidden"
          style={{
            left: "calc(673.36 * var(--u))",
            top: "calc(750.6 * var(--u))",
            width: "calc(568.83 * var(--u))",
            height: "calc(74.4 * var(--u))",
          }}
        >
          <span aria-hidden="true" className="sheen-beam closing-ribbon-sheen" />
          <span
            className="closing-banner-text"
            style={{
              fontSize: "calc(27 * var(--u))",
              letterSpacing: "0.13em",
              lineHeight: 1.22,
            }}
          >
            2027&apos;s BIGGEST
          </span>
          <span
            className="closing-banner-text"
            style={{
              fontSize: "calc(27 * var(--u))",
              letterSpacing: "0.13em",
              lineHeight: 1.22,
            }}
          >
            PRE-MARKET OPPORTUNITY
          </span>
        </div>

        {/* Bottom Legal Disclaimer */}
        <footer
          className="closing-meta absolute inset-x-0 text-center font-futura-book text-[#231f20]"
          style={{
            top: "calc(1025 * var(--u))",
            fontSize: "calc(11.67 * var(--u))",
            lineHeight: 1.43,
            paddingLeft: "calc(60 * var(--u))",
            paddingRight: "calc(60 * var(--u))",
          }}
        >
          <p>{LEGAL_DISCLAIMER_LINE_1}</p>
          <p>{LEGAL_DISCLAIMER_LINE_2}</p>
        </footer>
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1024px) ================= */}
      <footer className="lg:hidden py-12 px-4 sm:px-8 bg-white border-t border-[#cecfd1]/50">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center">
          {/* Developer Logos */}
          <div className="closing-m-logos flex items-center justify-center gap-4 mb-6">
            <img
              src="/assets/logos/logo-today.svg"
              alt="Today — Bhadresh & Bhavesh Group"
              className="h-12 sm:h-14 w-auto"
            />
            <img
              src="/assets/logos/logo-prachar.svg"
              alt="Prachar Developers"
              className="h-14 sm:h-16 w-auto"
            />
          </div>

          <div className="w-28 border-b border-dotted border-[#a7a9ac] mb-8" />

          {/* Global Navi Mumbai Wordmark & Banner */}
          <div className="closing-m-wordmark relative w-full max-w-[360px] aspect-[1176/410] mb-3">
            <img
              src="/assets/logos/global-wordmark-text.webp"
              alt="Global Navi Mumbai"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain select-none"
            />
            <img
              src="/assets/logos/global-wordmark-globe.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="closing-globe-img absolute pointer-events-none select-none will-change-transform"
              style={{
                left: "32.1429%",
                top: "0.9756%",
                width: "22.1088%",
                height: "63.4146%",
              }}
            />
          </div>
          <div className="closing-m-meta relative overflow-hidden gnm-gradient-bar w-full max-w-[360px] py-2 px-4 text-white font-futura-regular uppercase text-sm sm:text-base tracking-[0.16em] leading-snug mb-8">
            <span aria-hidden="true" className="sheen-beam closing-ribbon-sheen" />
            <div>2027&apos;s BIGGEST</div>
            <div>PRE-MARKET OPPORTUNITY</div>
          </div>

          {/* MahaRERA */}
          <div className="closing-m-meta flex items-center justify-center gap-3 mb-8">
            <div className="font-gotham text-[#231f20] text-left">
              <p className="text-[11px] leading-tight">
                MahaRERA Registration No:
              </p>
              <p className="text-base font-medium leading-tight">
                PM1270002601669
              </p>
              <p className="text-[10px] leading-tight">
                https://maharera.maharashtra.gov.in
              </p>
            </div>
            <img
              src="/assets/logos/maharera-qr.svg"
              alt="MahaRERA QR Code PM1270002601669"
              className="w-12 h-12 shrink-0"
            />
          </div>

          {/* Legal Disclaimer */}
          <p className="closing-m-meta font-futura-book text-[#231f20] text-[10px] sm:text-xs leading-relaxed">
            {LEGAL_DISCLAIMER_LINE_1} {LEGAL_DISCLAIMER_LINE_2}
          </p>
        </div>
      </footer>
    </section>
  );
}
