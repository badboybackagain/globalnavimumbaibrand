"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { createSheenTween } from "@/components/animations/motionHelpers";
import { useLeadModal } from "@/components/lead/LeadContext";

gsap.registerPlugin(ScrollTrigger);

const HERO_FEATURES = [
  {
    icon: "/assets/icons/hero-icon-metro.svg",
    w: 52.39,
    h: 65.39,
    x: 755.0,
    y: 891.7,
    labelTop: "METRO",
    labelBottom: "LINE",
    labelX: 781.2,
  },
  {
    icon: "/assets/icons/hero-icon-bullet.svg",
    w: 80.33,
    h: 80.86,
    x: 940.8,
    y: 876.0,
    labelTop: "BULLET",
    labelBottom: "TRAIN",
    labelX: 981.1,
  },
  {
    icon: "/assets/icons/hero-icon-park.svg",
    w: 81.36,
    h: 77.51,
    x: 1122.3,
    y: 879.4,
    labelTop: "CENTRAL",
    labelBottom: "PARK",
    labelX: 1163.0,
  },
  {
    icon: "/assets/icons/hero-icon-atal.svg",
    w: 118.71,
    h: 60.64,
    x: 1307.8,
    y: 896.5,
    labelTop: "ATAL",
    labelBottom: "SETU",
    labelX: 1367.2,
  },
  {
    icon: "/assets/icons/hero-icon-itpark.svg",
    w: 65.81,
    h: 75.46,
    x: 1513.2,
    y: 881.4,
    labelTop: "IT",
    labelBottom: "PARK",
    labelX: 1546.1,
  },
  {
    icon: "/assets/icons/hero-icon-temple.svg",
    w: 66.8,
    h: 66.55,
    x: 1704.3,
    y: 890.3,
    labelTop: "ISKCON",
    labelBottom: "TEMPLE",
    labelX: 1737.8,
  },
];

const HERO_DIVIDERS_X = [878.5, 1068.5, 1258.5, 1466.0, 1638.0];

/** Exact percentage coordinates inside the 1672x941 hero artwork frame */
const HERO_SPRITE_LAYERS = [
  {
    id: "plane",
    src: "/assets/images/hero-plane.webp",
    alt: "",
    className: "hero-plane-layer",
    style: { left: "22.1292%", top: "32.4123%", width: "12.2608%", height: "9.7768%" },
  },
  {
    id: "birds-left",
    src: "/assets/images/hero-birds-left.webp",
    alt: "",
    className: "hero-birds-left",
    style: { left: "68.5407%", top: "34.0064%", width: "4.7249%", height: "11.6897%" },
  },
  {
    id: "birds-center",
    src: "/assets/images/hero-birds-center.webp",
    alt: "",
    className: "hero-birds-center",
    style: { left: "73.2656%", top: "36.9819%", width: "2.9904%", height: "8.7141%" },
  },
  {
    id: "birds-right",
    src: "/assets/images/hero-birds-right.webp",
    alt: "",
    className: "hero-birds-right",
    style: { left: "76.2560%", top: "35.0691%", width: "3.5287%", height: "8.5016%" },
  },
];

function HeroArtworkEffects({ isDesktop }: { isDesktop: boolean }) {
  return (
    <>
      {/* Subtle Orange Sun Atmospheric Radiance (screen-blended: pure invisible on #fff sky) */}
      <div
        aria-hidden="true"
        className="hero-sun-glow absolute pointer-events-none rounded-full"
        style={{
          left: "34%",
          top: "17%",
          width: "29%",
          height: "36%",
          mixBlendMode: "screen",
          background:
            "radial-gradient(circle, rgba(255,168,76,0.42) 0%, rgba(246,133,31,0.22) 48%, rgba(246,133,31,0) 74%)",
        }}
      />

      {/* Waterfront Specular Light Shimmer over Atal Setu / Harbor Water */}
      {isDesktop && (
        <div
          aria-hidden="true"
          className="absolute pointer-events-none overflow-hidden"
          style={{
            left: "7%",
            top: "54%",
            width: "31%",
            height: "22%",
            mixBlendMode: "screen",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 50%, #000 35%, transparent 72%)",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 50%, #000 35%, transparent 72%)",
          }}
        >
          <div
            className="hero-water-shimmer w-[140%] h-full -ml-[20%]"
            style={{
              background:
                "repeating-linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(195,234,255,0.24) 4%, rgba(255,255,255,0) 9%)",
            }}
          />
        </div>
      )}

      {/* Subtle Bullet Train, Metro & Tunnel Warm Light Glints */}
      {isDesktop && (
        <>
          <div
            aria-hidden="true"
            className="hero-transit-glint absolute pointer-events-none rounded-full"
            style={{
              left: "35.5%",
              top: "68.5%",
              width: "5%",
              height: "5%",
              mixBlendMode: "screen",
              background:
                "radial-gradient(circle, rgba(255,220,165,0.5) 0%, rgba(255,168,76,0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hero-transit-glint absolute pointer-events-none rounded-full"
            style={{
              left: "44%",
              top: "59.5%",
              width: "4%",
              height: "4%",
              mixBlendMode: "screen",
              background:
                "radial-gradient(circle, rgba(255,214,150,0.42) 0%, rgba(255,168,76,0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hero-transit-glint absolute pointer-events-none rounded-full"
            style={{
              left: "79.5%",
              top: "59.5%",
              width: "9%",
              height: "13%",
              mixBlendMode: "screen",
              background:
                "radial-gradient(circle, rgba(255,180,90,0.28) 0%, rgba(246,133,31,0) 72%)",
            }}
          />
        </>
      )}

      {/* Cleanly Separated Transparent Aeroplane & 3 Bird Sub-Flocks (wrapped for pointer parallax) */}
      <div className="hero-sprites-parallax absolute inset-0 pointer-events-none will-change-transform">
        {HERO_SPRITE_LAYERS.map((layer) => (
          <img
            key={layer.id}
            src={layer.src}
            alt={layer.alt}
            aria-hidden="true"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className={`${layer.className} absolute max-w-none select-none pointer-events-none will-change-transform`}
            style={layer.style}
          />
        ))}
      </div>
    </>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openModal } = useLeadModal();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ambientTweens: gsap.core.Tween[] = [];
        let ambientStarted = false;

        const startAmbientMotion = () => {
          if (ambientStarted) return;
          ambientStarted = true;

          // 1. Aeroplane: Smooth realistic forward/upward glide & subtle air-current bank
          ambientTweens.push(
            gsap.to(".hero-plane-layer", {
              xPercent: -16,
              yPercent: -9,
              rotation: -1.4,
              duration: 7.5,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
          );

          // 2. Three Bird Flocks: Natural soaring variations in speed & direction
          ambientTweens.push(
            gsap.to(".hero-birds-left", {
              xPercent: -12,
              yPercent: -7,
              scale: 1.03,
              duration: 6.1,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            }),
            gsap.to(".hero-birds-center", {
              xPercent: 9,
              yPercent: -6,
              scale: 0.97,
              duration: 7.3,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: 0.4,
            }),
            gsap.to(".hero-birds-right", {
              xPercent: -8,
              yPercent: 6,
              scale: 1.02,
              duration: 5.6,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: 0.8,
            })
          );

          // 3. Orange Sun: Subtle atmospheric glow breathing
          ambientTweens.push(
            gsap.to(".hero-sun-glow", {
              scale: 1.08,
              opacity: 0.85,
              duration: 5.2,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
          );

          // 4. Waterfront Shimmer, Transit Glints & Ribbon Light Sheen (desktop)
          if (window.innerWidth >= 1280) {
            ambientTweens.push(
              gsap.to(".hero-water-shimmer", {
                xPercent: 12,
                opacity: 0.72,
                duration: 6.4,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
              }),
              gsap.to(".hero-transit-glint", {
                opacity: 0.45,
                scale: 1.12,
                duration: 3.4,
                stagger: 0.6,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
              }),
              createSheenTween(".hero-ribbon-sheen", {
                repeatDelay: 5.4,
                delay: 0.8,
              })
            );
          } else {
            ambientTweens.push(
              createSheenTween(".hero-ribbon-sheen", {
                repeatDelay: 5.8,
                delay: 0.8,
              })
            );
          }
        };

        // Pause ambient loops whenever the Hero leaves the viewport for optimal CPU/GPU efficiency
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => ambientTweens.forEach((t) => t.play()),
          onEnterBack: () => ambientTweens.forEach((t) => t.play()),
          onLeave: () => ambientTweens.forEach((t) => t.pause()),
          onLeaveBack: () => ambientTweens.forEach((t) => t.pause()),
        });

        // Synchronous GPU-composited Hero entrance timed cleanly behind the lifting IntroCurtain
        const intro = gsap.timeline({
          delay: 0.78,
          defaults: { ease: "power3.out" },
          onComplete: startAmbientMotion,
        });

        // 1. Developer branding & MahaRERA
        intro
          .from(".hero-top-meta", {
            y: -12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            clearProps: "transform,opacity",
          })
          // 2. Smooth GPU-composited Hero artwork entrance + subtle internal depth settle
          .from(
            ".hero-artwork-clip",
            {
              y: 18,
              scale: 0.975,
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.04
          )
          .from(
            ".hero-artwork-stage",
            {
              scale: 1.07,
              duration: 1.05,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.04
          )
          // 3. Aeroplane & Birds glide into their initial sky positions cleanly
          .from(
            ".hero-plane-layer",
            {
              xPercent: 32,
              yPercent: 18,
              scale: 0.9,
              rotation: 2.5,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.18
          )
          .from(
            [".hero-birds-left", ".hero-birds-center", ".hero-birds-right"],
            {
              xPercent: 16,
              yPercent: 12,
              opacity: 0,
              scale: 0.92,
              duration: 0.72,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            0.26
          )
          // 4. Global Navi Mumbai branding
          .from(
            ".hero-intro-line",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.65,
              ease: "power3.inOut",
              clearProps: "transform",
            },
            0.22
          )
          .from(
            ".hero-brand-reveal",
            {
              y: 18,
              opacity: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.24
          )
          // 5. Main tagline
          .from(
            ".hero-tagline-text",
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.34
          )
          // 6. Six infrastructure icons sequentially
          .from(
            ".hero-feature-item",
            {
              y: 16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.44
          )
          .from(
            ".hero-feature-divider",
            {
              scaleY: 0,
              transformOrigin: "center bottom",
              duration: 0.4,
              stagger: 0.05,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.5
          )
          .from(
            ".hero-cta-strip",
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.56
          );

        return () => {
          ambientTweens.forEach((t) => t.kill());
        };
      });

      // Desktop Scroll-Driven Parallax & Hero-to-Connectivity Transition
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const exitTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 64px",
              end: "bottom top",
              scrub: 0.75,
            },
          });

          exitTl
            .to(
              ".hero-artwork-stage",
              {
                yPercent: 11,
                scale: 1.06,
                ease: "none",
              },
              0
            )
            .to(
              ".hero-bottom-band",
              {
                y: -36,
                opacity: 0.15,
                ease: "none",
              },
              0.18
            )
            .to(
              ".hero-top-meta",
              {
                y: -18,
                opacity: 0.28,
                ease: "none",
              },
              0.15
            );
        }
      );

      // Subtle Desktop Pointer-Driven Sky Depth Parallax (scoped & cleanly removed on revert)
      mm.add(
        "(min-width: 1280px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
        () => {
          const sec = sectionRef.current;
          const sprites = sec?.querySelector<HTMLElement>(".hero-sprites-parallax");
          const baseImg = sec?.querySelector<HTMLElement>(".hero-artwork-img");
          if (!sec || !sprites || !baseImg) return;

          const xSprites = gsap.quickTo(sprites, "x", { duration: 0.65, ease: "power2.out" });
          const ySprites = gsap.quickTo(sprites, "y", { duration: 0.65, ease: "power2.out" });
          const xBase = gsap.quickTo(baseImg, "x", { duration: 0.85, ease: "power2.out" });
          const yBase = gsap.quickTo(baseImg, "y", { duration: 0.85, ease: "power2.out" });

          const onMove = (e: PointerEvent) => {
            const r = sec.getBoundingClientRect();
            if (!r.width || !r.height) return;
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            xSprites(nx * 14);
            ySprites(ny * 9);
            xBase(nx * -5);
            yBase(ny * -3);
          };

          const onLeave = () => {
            xSprites(0);
            ySprites(0);
            xBase(0);
            yBase(0);
          };

          sec.addEventListener("pointermove", onMove, { passive: true });
          sec.addEventListener("pointerleave", onLeave);
          return () => {
            sec.removeEventListener("pointermove", onMove);
            sec.removeEventListener("pointerleave", onLeave);
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Global Navi Mumbai Hero"
      className="relative w-full bg-white overflow-hidden scroll-mt-[64px]"
    >
      {/* ================= DESKTOP EXACT 1920 COMPOSITION ================= */}
      <div
        className="hidden xl:block pdf-canvas-section"
        style={{ height: "calc(1140 * var(--u))" }}
      >
        {/* Top-left developer logos */}
        <div
          className="hero-top-meta absolute z-20"
          style={{
            left: "calc(53 * var(--u))",
            top: "calc(53.2 * var(--u))",
            width: "calc(163.06 * var(--u))",
            height: "calc(69.36 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/logo-today.svg"
            alt="Today — Bhadresh & Bhavesh Group"
            className="w-full h-full object-contain"
          />
        </div>

        <div
          className="hero-top-meta absolute z-20"
          style={{
            left: "calc(235.6 * var(--u))",
            top: "calc(39.0 * var(--u))",
            width: "calc(150.44 * var(--u))",
            height: "calc(85.23 * var(--u))",
          }}
        >
          <img
            src="/assets/logos/logo-prachar.svg"
            alt="Prachar Developers — Building with Passion"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Top-right MahaRERA details & QR code */}
        <div
          className="hero-top-meta absolute z-20 flex items-center gap-[14px]"
          style={{
            right: "calc(53 * var(--u))",
            top: "calc(48 * var(--u))",
          }}
        >
          <div className="font-gotham text-[#231f20] text-right whitespace-nowrap">
            <p
              style={{
                fontSize: "clamp(11.5px, calc(13.8 * var(--u)), 14.5px)",
                lineHeight: 1.15,
                letterSpacing: "0.01em",
              }}
            >
              MahaRERA Registration No:
            </p>
            <p
              style={{
                fontSize: "clamp(15px, calc(19.5 * var(--u)), 21px)",
                lineHeight: 1.2,
                marginTop: "2px",
              }}
            >
              PM1270002601669
            </p>
            <p
              style={{
                fontSize: "clamp(10.5px, calc(11.4 * var(--u)), 12px)",
                lineHeight: 1.2,
                marginTop: "2px",
              }}
            >
              https://maharera.maharashtra.gov.in
            </p>
          </div>

          <img
            src="/assets/logos/maharera-qr.svg"
            alt="MahaRERA Registration QR Code PM1270002601669"
            style={{
              width: "clamp(46px, calc(54 * var(--u)), 56px)",
              height: "clamp(46px, calc(54 * var(--u)), 56px)",
            }}
            className="shrink-0 object-contain"
          />
        </div>

        {/* Central Infrastructure Illustration + Layered Live Elements */}
        <div
          className="hero-artwork-clip absolute overflow-hidden pointer-events-none"
          style={{
            left: "calc(87.69 * var(--u))",
            top: 0,
            width: "calc(1744.62 * var(--u))",
            height: "calc(844.24 * var(--u))",
          }}
        >
          <div
            className="hero-artwork-stage absolute will-change-transform"
            style={{
              left: 0,
              top: "calc(-137.63 * var(--u))",
              width: "calc(1744.62 * var(--u))",
              height: "calc(981.87 * var(--u))",
            }}
          >
            <img
              src="/assets/images/hero-illustration.webp"
              alt="Global Navi Mumbai central infrastructure illustration showing sun, airport, Atal Setu, port, bullet train, metro line, Central Park, IT park, tunnel and ISKCON temple"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="hero-artwork-img block w-full h-full select-none"
            />
            <HeroArtworkEffects isDesktop />
          </div>
        </div>

        {/* Bottom Band wrapper for coordinated scroll-exit */}
        <div className="hero-bottom-band absolute inset-0 pointer-events-none">
          {/* Bottom-left Global Navi Mumbai Brand Lockup */}
          <div
            className="hero-brand-reveal absolute z-10 flex items-center"
            style={{
              left: "calc(141.34 * var(--u))",
              top: "calc(791 * var(--u))",
              width: "calc(390 * var(--u))",
            }}
          >
            <span
              className="font-futura-regular text-[#231f20] uppercase whitespace-nowrap"
              style={{
                fontSize: "calc(25.5 * var(--u))",
                letterSpacing: "0.24em",
                lineHeight: 1,
              }}
            >
              INTRODUCING
            </span>
            <span
              className="hero-intro-line flex-1 bg-[#231f20]"
              style={{
                height: "calc(1.3 * var(--u))",
                marginLeft: "calc(8 * var(--u))",
              }}
            />
          </div>

          <div
            className="hero-brand-reveal absolute z-10"
            style={{
              left: "calc(141.34 * var(--u))",
              top: "calc(827 * var(--u))",
              width: "calc(389.97 * var(--u))",
              height: "calc(136 * var(--u))",
            }}
          >
            <img
              src="/assets/logos/global-wordmark.webp"
              alt="Global Navi Mumbai"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-contain object-left"
            />
          </div>

          <div
            className="hero-brand-reveal gnm-gradient-bar absolute z-10 flex flex-col items-center justify-center text-white font-futura-regular uppercase text-center overflow-hidden"
            style={{
              left: "calc(141.34 * var(--u))",
              top: "calc(974.99 * var(--u))",
              width: "calc(389.97 * var(--u))",
              height: "calc(51.01 * var(--u))",
            }}
          >
            <span aria-hidden="true" className="sheen-beam hero-ribbon-sheen" />
            <span
              style={{
                fontSize: "calc(18.5 * var(--u))",
                letterSpacing: "0.13em",
                lineHeight: 1.22,
              }}
            >
              2027&apos;s BIGGEST
            </span>
            <span
              style={{
                fontSize: "calc(18.5 * var(--u))",
                letterSpacing: "0.13em",
                lineHeight: 1.22,
              }}
            >
              PRE-MARKET OPPORTUNITY
            </span>
          </div>

          {/* Bottom-right Tagline with Masked Overflow Reveal */}
          <div
            className="absolute z-10 overflow-hidden"
            style={{
              left: "calc(708.25 * var(--u))",
              top: "calc(809 * var(--u))",
            }}
          >
            <h1
              className="hero-tagline-text font-aok text-[#333132]"
              style={{
                fontSize: "calc(39.86 * var(--u))",
                lineHeight: 1.15,
                letterSpacing: "0.005em",
              }}
            >
              The emerging growth corridor of Navi Mumbai.
            </h1>
          </div>

          {/* Six Infrastructure Icons & Labels */}
          {HERO_FEATURES.map((feat) => (
            <div
              key={feat.labelTop + feat.labelBottom}
              className="hero-feature-item hover-group pointer-events-auto cursor-default"
            >
              <div
                className="hover-lift-icon absolute z-10"
                style={{
                  left: `calc(${feat.x} * var(--u))`,
                  top: `calc(${feat.y} * var(--u))`,
                  width: `calc(${feat.w} * var(--u))`,
                  height: `calc(${feat.h} * var(--u))`,
                }}
              >
                <img
                  src={feat.icon}
                  alt={`${feat.labelTop} ${feat.labelBottom}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div
                className="absolute z-10 font-aok text-[#333132] text-center uppercase"
                style={{
                  left: `calc(${feat.labelX} * var(--u))`,
                  top: "calc(965 * var(--u))",
                  transform: "translateX(-50%)",
                  fontSize: "calc(23.72 * var(--u))",
                  lineHeight: 1.04,
                }}
              >
                <div>{feat.labelTop}</div>
                <div>{feat.labelBottom}</div>
              </div>
            </div>
          ))}

          {/* Vertical hairlines separating the 6 infrastructure icons */}
          {HERO_DIVIDERS_X.map((dx) => (
            <div
              key={dx}
              aria-hidden="true"
              className="hero-feature-divider absolute z-10 bg-[#333132]/55"
              style={{
                left: `calc(${dx} * var(--u))`,
                top: "calc(928 * var(--u))",
                width: "calc(1.2 * var(--u))",
                height: "calc(76 * var(--u))",
              }}
            />
          ))}
          {/* Reserved Hero Single CTA (zero overlap with illustration, branding, tagline or icons) */}
          <div
            className="hero-cta-strip pointer-events-auto absolute z-20"
            style={{
              left: "calc(708.25 * var(--u))",
              top: "calc(1050 * var(--u))",
            }}
          >
            <button
              type="button"
              onClick={() => openModal()}
              className="px-7 py-3 bg-[#f6851f] hover:bg-[#d43f27] text-white font-futura-medium uppercase text-[13px] xl:text-[14px] tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE & TABLET ADAPTATION (< 1280px) ================= */}
      <div className="xl:hidden px-4 sm:px-8 pt-6 pb-10 bg-white">
        {/* Top bar: Developer Logos + MahaRERA */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div className="hero-top-meta flex items-center gap-3">
            <img
              src="/assets/logos/logo-today.svg"
              alt="Today — Bhadresh & Bhavesh Group"
              className="h-10 sm:h-12 w-auto"
            />
            <img
              src="/assets/logos/logo-prachar.svg"
              alt="Prachar Developers"
              className="h-11 sm:h-14 w-auto"
            />
          </div>
          <div className="hero-top-meta flex items-center gap-2.5 ml-auto">
            <div className="font-gotham text-[#231f20] text-left">
              <p className="text-[11px] sm:text-xs leading-tight">
                MahaRERA Registration No:
              </p>
              <p className="text-sm sm:text-base font-medium leading-tight">
                PM1270002601669
              </p>
              <p className="text-[10.5px] sm:text-xs leading-tight">
                https://maharera.maharashtra.gov.in
              </p>
            </div>
            <img
              src="/assets/logos/maharera-qr.svg"
              alt="MahaRERA QR Code"
              className="w-11 h-11 sm:w-12 sm:h-12 shrink-0"
            />
          </div>
        </div>

        {/* Central Illustration with Live Plane & Birds */}
        <div className="hero-artwork-clip overflow-hidden -mx-2 sm:mx-0 my-2">
          <div className="hero-artwork-stage relative w-full aspect-[1672/941]">
            <img
              src="/assets/images/hero-illustration.webp"
              alt="Global Navi Mumbai infrastructure illustration"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="hero-artwork-img w-full h-full object-contain"
            />
            <HeroArtworkEffects isDesktop={false} />
          </div>
        </div>

        {/* Brand Lockup + Tagline */}
        <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="hero-brand-reveal max-w-[320px] mx-auto md:mx-0 w-full">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-futura-regular text-[#231f20] text-base tracking-[0.22em] uppercase">
                INTRODUCING
              </span>
              <span className="hero-intro-line flex-1 h-px bg-[#231f20]" />
            </div>
            <img
              src="/assets/logos/global-wordmark.webp"
              alt="Global Navi Mumbai"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-auto mb-2"
            />
            <div className="relative overflow-hidden gnm-gradient-bar py-1.5 px-3 text-center text-white font-futura-regular uppercase tracking-[0.16em] text-xs sm:text-sm leading-snug">
              <span aria-hidden="true" className="sheen-beam hero-ribbon-sheen" />
              <div>2027&apos;s BIGGEST</div>
              <div>PRE-MARKET OPPORTUNITY</div>
            </div>
          </div>

          <div className="flex-1">
            <div className="overflow-hidden mb-4">
              <h1 className="hero-tagline-text font-aok text-[#333132] text-xl sm:text-2xl text-center md:text-left">
                The emerging growth corridor of Navi Mumbai.
              </h1>
            </div>

            {/* Hero Mobile & Tablet Single CTA */}
            <div className="hero-cta-strip flex items-center justify-center md:justify-start mb-6">
              <button
                type="button"
                onClick={() => openModal()}
                className="min-h-[44px] inline-flex items-center justify-center px-7 py-3 bg-[#f6851f] hover:bg-[#d43f27] text-white font-futura-medium uppercase text-xs sm:text-[13px] tracking-[0.15em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
              >
                Enquire Now
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 items-end">
              {HERO_FEATURES.map((feat) => (
                <div
                  key={feat.labelTop + feat.labelBottom}
                  className="hero-feature-item flex flex-col items-center text-center"
                >
                  <img
                    src={feat.icon}
                    alt={`${feat.labelTop} ${feat.labelBottom}`}
                    className="h-10 sm:h-11 w-auto object-contain mb-2"
                  />
                  <div className="font-aok text-[#333132] text-xs sm:text-sm leading-tight uppercase">
                    <div>{feat.labelTop}</div>
                    <div>{feat.labelBottom}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
