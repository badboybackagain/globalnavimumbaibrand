"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LeadForm } from "@/components/lead/LeadForm";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(".contact-left-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          clearProps: "transform,opacity",
        }).from(
          ".contact-form-reveal",
          {
            y: 30,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform,opacity",
          },
          0.16
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact and Enquiry"
      className="relative w-full bg-[#f4f5f5]/75 border-t border-b border-[#cecfd1]/60 scroll-mt-[64px]"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-14 xl:px-20 py-14 sm:py-20 xl:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
          {/* Left Column: Heading, Supporting Copy & Verified Brand Credentials */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="contact-left-reveal w-12 h-1 bg-[#f6851f] mb-4" />
              <p className="contact-left-reveal font-futura-medium uppercase text-[#f6851f] text-sm tracking-[0.2em] mb-2">
                CONNECT WITH US
              </p>
              <h2 className="contact-left-reveal font-futura-medium uppercase text-[#414143] text-2xl sm:text-3xl xl:text-[38px] leading-[1.15]">
                YOUR GLOBAL JOURNEY{" "}
                <span className="text-[#f6851f]">BEGINS HERE.</span>
              </h2>
            </div>

            <p className="contact-left-reveal font-futura-medium text-[#515254] text-[15px] sm:text-base xl:text-[17px] leading-[1.6] max-w-xl">
              Connect with our team to learn more about Global Navi Mumbai and
              receive complete project details.
            </p>

            {/* Verified Developer & Registration Reference */}
            <div className="contact-left-reveal pt-5 border-t border-[#cecfd1] space-y-5">
              <div className="flex flex-wrap items-center gap-5">
                <img
                  src="/assets/logos/logo-today.svg"
                  alt="Today — Bhadresh & Bhavesh Group"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <img
                  src="/assets/logos/logo-prachar.svg"
                  alt="Prachar Developers"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-3 font-gotham text-[#231f20]">
                <img
                  src="/assets/logos/maharera-qr.svg"
                  alt="MahaRERA QR Code PM1270002601669"
                  className="w-12 h-12 shrink-0 object-contain"
                />
                <div className="text-[13px] leading-snug">
                  <div className="text-[#515254]">MahaRERA Registration No:</div>
                  <div className="font-medium text-sm">PM1270002601669</div>
                  <div className="text-[11px] text-[#515254]">
                    https://maharera.maharashtra.gov.in
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Inline Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="contact-form-reveal relative bg-white border border-[#cecfd1] p-6 sm:p-8 shadow-[0_8px_30px_rgba(35,31,32,0.04)]">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1 gnm-gradient-bar"
              />

              <div className="mb-6">
                <h3 className="font-futura-medium uppercase text-lg sm:text-xl text-[#414143]">
                  Send an Enquiry
                </h3>
                <p className="font-futura-medium text-sm sm:text-[15px] text-[#515254] mt-1">
                  Share your contact details and our representative will connect
                  with you shortly.
                </p>
              </div>

              <LeadForm variant="inline" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
