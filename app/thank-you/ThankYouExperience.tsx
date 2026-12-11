"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function ThankYouExperience() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".thank-you-content", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
        gsap.from(".thank-you-check", {
          scale: 0.82,
          opacity: 0,
          duration: 0.55,
          delay: 0.12,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        });
      });
      return () => motion.revert();
    },
    { scope: pageRef }
  );

  return (
    <main
      ref={pageRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-5 py-12 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 gnm-gradient-bar"
      />

      <section className="thank-you-content w-full max-w-xl text-center">
        <img
          src="/assets/logos/global-wordmark.webp"
          alt="Global Navi Mumbai"
          className="mx-auto mb-10 h-auto w-[min(76vw,320px)] object-contain sm:mb-12"
        />

        <div className="thank-you-check mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#f6851f]/25 bg-[#fef1ea] sm:mb-8 sm:h-[72px] sm:w-[72px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="h-8 w-8 text-[#d43f27] sm:h-9 sm:w-9"
            fill="none"
          >
            <path
              d="m8 16.5 5.2 5.2L24.5 10"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <h1 className="font-futura-medium text-3xl leading-tight text-[#414143] sm:text-4xl">
          Thank You for Your <span className="text-[#d43f27]">Enquiry!</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg font-futura-medium text-base leading-relaxed text-[#515254] sm:mt-6 sm:text-lg">
          Your enquiry has been submitted successfully. Our team will get in
          touch with you shortly.
        </p>

        <Link
          href="/"
          scroll={true}
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#f6851f] px-8 py-3 font-futura-medium text-sm uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#d43f27] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f] focus-visible:ring-offset-2 sm:mt-10"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}
