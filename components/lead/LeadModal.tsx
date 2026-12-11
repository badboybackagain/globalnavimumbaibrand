"use client";

import React, { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { useLeadModal } from "./LeadContext";
import { LeadForm } from "./LeadForm";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";

export function LeadModal() {
  const { isOpen, closeModal } = useLeadModal();
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);
  const restoreFocusOnCloseRef = useRef(false);

  const handleClose = useCallback(() => {
    restoreFocusOnCloseRef.current = true;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !backdropRef.current || !dialogRef.current) {
      closeModal();
      return;
    }

    gsap.to(dialogRef.current, {
      y: 12,
      scale: 0.97,
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.24,
      ease: "power2.in",
      onComplete: closeModal,
    });
  }, [closeModal]);

  useEffect(() => {
    if (!isOpen) return;

    prevFocusedRef.current = document.activeElement as HTMLElement | null;
    pauseScroll();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced && backdropRef.current && dialogRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out" }
      );
      gsap.fromTo(
        dialogRef.current,
        { y: 20, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.36, ease: "power3.out" }
      );
    }

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      resumeScroll();
      if (restoreFocusOnCloseRef.current) {
        prevFocusedRef.current?.focus();
        restoreFocusOnCloseRef.current = false;
      }
    };
  }, [isOpen, handleClose, pauseScroll, resumeScroll]);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      data-lenis-prevent=""
      data-lenis-prevent-wheel=""
      data-lenis-prevent-touch=""
      onClick={(e) => {
        if (e.target === backdropRef.current) handleClose();
      }}
      className="fixed inset-0 z-[110] bg-[#231f20]/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto overscroll-contain"
    >
      <div
        ref={dialogRef}
        data-lenis-prevent=""
        data-lenis-prevent-wheel=""
        data-lenis-prevent-touch=""
        className="relative w-full max-w-[560px] max-h-[90dvh] overflow-y-auto overscroll-contain bg-white border border-[#cecfd1] shadow-2xl p-5 sm:p-6"
      >
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1 gnm-gradient-bar"
        />

        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-2.5 right-2.5 w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#414143] hover:text-[#f6851f] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M2 2L16 16M16 2L2 16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Brand Identity & Single Enquiry Heading */}
        <div className="mb-4 pr-8">
          <img
            src="/assets/logos/global-wordmark.webp"
            alt="Global Navi Mumbai"
            className="h-7 w-auto object-contain mb-3"
          />

          <h2
            id="lead-modal-title"
            className="font-futura-medium uppercase text-xl sm:text-2xl text-[#414143] leading-snug"
          >
            ENQUIRE <span className="text-[#f6851f]">NOW.</span>
          </h2>
          <p className="font-futura-medium text-sm sm:text-[15px] text-[#515254] leading-[1.5] mt-1">
            Connect with our team to receive project details and assistance for
            Global Navi Mumbai.
          </p>
        </div>

        <LeadForm variant="modal" onSuccess={closeModal} />
      </div>
    </div>
  );
}
