import gsap from "gsap";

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
