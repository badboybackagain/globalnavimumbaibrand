"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Off-white cinematic landing curtain with centered Global Navi Mumbai logo
 * that slides smoothly upward to reveal the animated Hero homepage.
 */
export function IntroCurtain() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const hasFinishedRef = useRef(false);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (hasFinishedRef.current) return;

      const curtain = curtainRef.current;
      if (!curtain) return;

      const logo = curtain.querySelector<HTMLElement>(".intro-curtain-logo");
      const globe = curtain.querySelector<HTMLElement>(".intro-curtain-globe");
      const bar = curtain.querySelector<HTMLElement>(".intro-curtain-bar");
      const center = curtain.querySelector<HTMLElement>(".intro-curtain-center");
      if (!logo || !globe || !bar || !center) return;

      const finish = () => {
        hasFinishedRef.current = true;
        setDone(true);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.fromTo(
        logo,
        { scale: 0.94, y: 10, opacity: 0.7 },
        { scale: 1, y: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
        0
      )
        .fromTo(
          globe,
          { rotation: -14, scale: 0.9 },
          { rotation: 0, scale: 1, duration: 0.65, ease: "power3.out" },
          0
        )
        .fromTo(
          bar,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.52, ease: "power2.inOut" },
          0.12
        )
        .to(
          center,
          { y: -22, opacity: 0, duration: 0.42, ease: "power2.in" },
          0.62
        )
        .to(
          curtain,
          {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
          },
          0.68
        );
    },
    { scope: curtainRef }
  );

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex items-center justify-center bg-[#f8f7f4] border-b border-[#cecfd1]/70 pointer-events-none select-none will-change-transform ${done ? "invisible" : ""}`}
    >
      <div className="intro-curtain-center flex flex-col items-center px-6">
        <div className="intro-curtain-logo relative w-[240px] sm:w-[320px] md:w-[380px] aspect-[1176/410]">
          <img
            src="/assets/logos/global-wordmark-text.webp"
            alt=""
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-contain"
          />
          <img
            src="/assets/logos/global-wordmark-globe.webp"
            alt=""
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="intro-curtain-globe absolute pointer-events-none will-change-transform"
            style={{
              left: "32.1429%",
              top: "0.9756%",
              width: "22.1088%",
              height: "63.4146%",
            }}
          />
        </div>
        <div className="mt-5 w-24 sm:w-32 h-[2px] bg-[#cecfd1]/50 overflow-hidden">
          <div className="intro-curtain-bar w-full h-full bg-[#f6851f]" />
        </div>
      </div>
    </div>
  );
}
