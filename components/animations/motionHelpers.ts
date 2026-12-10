import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Attaches continuous scroll-linked vertical parallax & subtle depth zoom to CropImage layers.
 * Keyframes hold an exact 1:1 resting PDF crop (`yPercent: 0, scale: 1`) across the centered
 * viewport band (`0.43..0.57`) so sections align pixel-accurately at 1920x1080, 1440x900, and 1366x768,
 * while gliding smoothly during viewport entry and exit.
 */
export function attachSectionParallax(
  sectionEl: HTMLElement | null,
  triggerEl?: HTMLElement | null,
  options?: { amplitude?: number; overscan?: number }
) {
  if (!sectionEl) return;
  const trigger = triggerEl || sectionEl;
  const amplitude = options?.amplitude ?? 5;
  const overscan = options?.overscan ?? 1.13;

  const layers = gsap.utils.toArray<HTMLElement>(
    sectionEl.querySelectorAll(".crop-parallax-layer")
  );
  if (!layers.length) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  tl.fromTo(
    layers,
    { yPercent: -amplitude, scale: overscan },
    { yPercent: 0, scale: 1, duration: 0.43, ease: "none" },
    0
  )
    .to(layers, { yPercent: 0, scale: 1, duration: 0.14, ease: "none" }, 0.43)
    .to(
      layers,
      { yPercent: amplitude, scale: 1.09, duration: 0.43, ease: "none" },
      0.57
    );
}

/**
 * Manages resting-state ambient animations for a section:
 * 1. Builds loops only after entrance transitions finish (`activate()`).
 * 2. Automatically pauses every registered tween whenever the section leaves the viewport
 *    and resumes when visible again, avoiding wasted offscreen CPU/GPU work.
 */
export function createSectionIdleController(
  sectionEl: HTMLElement | null,
  buildTweens: () => gsap.core.Animation[]
) {
  let started = false;
  let animations: gsap.core.Animation[] = [];
  let inView = true;

  const st = sectionEl
    ? ScrollTrigger.create({
        trigger: sectionEl,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => {
          inView = true;
          animations.forEach((a) => a.play());
        },
        onEnterBack: () => {
          inView = true;
          animations.forEach((a) => a.play());
        },
        onLeave: () => {
          inView = false;
          animations.forEach((a) => a.pause());
        },
        onLeaveBack: () => {
          inView = false;
          animations.forEach((a) => a.pause());
        },
      })
    : null;

  return {
    activate: () => {
      if (started) return;
      started = true;
      animations = buildTweens();
      const visibleNow = st ? st.isActive : inView;
      if (!visibleNow) {
        animations.forEach((a) => a.pause());
      }
    },
    destroy: () => {
      animations.forEach((a) => a.kill());
      animations = [];
      st?.kill();
    },
  };
}

/**
 * Shared light-sheen sweep tween across ribbons, banners, and accent tiles.
 */
export function createSheenTween(
  targets: gsap.TweenTarget,
  options?: { duration?: number; repeatDelay?: number; stagger?: number; delay?: number }
) {
  return gsap.fromTo(
    targets,
    { xPercent: -160, skewX: -22 },
    {
      xPercent: 460,
      skewX: -22,
      duration: options?.duration ?? 1.55,
      repeat: -1,
      repeatDelay: options?.repeatDelay ?? 5.5,
      stagger: options?.stagger ?? 0,
      delay: options?.delay ?? 0.6,
      ease: "power2.inOut",
    }
  );
}
