"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollToSection: (id: string) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollToSection: () => {},
  pauseScroll: () => {},
  resumeScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    // Buttery momentum scroll synchronized cleanly with GSAP ScrollTrigger
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.3,
      orientation: "vertical",
    });

    lenisRef.current = lenis;

    // Synchronize Lenis scroll position directly with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Single coordinated animation frame loop driven by GSAP ticker
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    // Refresh ScrollTrigger once fonts and initial images settle
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const navOffset = -64;

    // If element is wrapped in a ScrollTrigger pin-spacer, measure the spacer's document top
    const spacer = target.closest(".pin-spacer") as HTMLElement | null;
    const anchorEl = spacer || target;
    const targetTop =
      id === "home"
        ? 0
        : Math.max(
            0,
            anchorEl.getBoundingClientRect().top + window.scrollY + navOffset
          );

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetTop, {
        duration: 1.35,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: targetTop, behavior: "auto" });
    }
  };

  const pauseScroll = () => {
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  };

  const resumeScroll = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    lenisRef.current?.start();
  };

  return (
    <ScrollContext.Provider value={{ scrollToSection, pauseScroll, resumeScroll }}>
      {children}
    </ScrollContext.Provider>
  );
}
