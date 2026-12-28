import { useEffect, type RefObject } from "react";

const EASE = "cubic-bezier(.16,1,.3,1)";

// Text that arrives on scroll must be readable almost at once: slower fades get
// scrolled past. Only the lights, the page's signature, take longer.
const STAGGER = 30;
const LIGHTS = new Set(["strike", "ignite"]);

const REVEALS: Record<string, { frames: (el: Element) => Keyframe[]; duration: number; delay: number }> = {
  rise: {
    frames: () => [
      { opacity: 0, transform: "translateY(20px)" },
      { opacity: 1, transform: "none" },
    ],
    duration: 400,
    delay: 0,
  },
  // Photographs ease back into place inside their frame.
  settle: {
    frames: () => [{ transform: "scale(1.04)" }, { transform: "none" }],
    duration: 500,
    delay: 0,
  },
  // Showroom stage: the lights come on as the car arrives.
  strike: {
    frames: () => [
      { filter: "brightness(.12)" },
      { filter: "brightness(.7)", offset: 0.3 },
      { filter: "brightness(.25)", offset: 0.45 },
      { filter: "brightness(1)" },
    ],
    duration: 800,
    delay: 0,
  },
  // Tail light: dark, a brief over-bright strike, then steady.
  ignite: {
    frames: () => [
      { filter: "brightness(.12) saturate(.5)" },
      { filter: "brightness(.12) saturate(.5)", offset: 0.25 },
      { filter: "brightness(1.35) saturate(1.1)", offset: 0.5 },
      { filter: "brightness(1) saturate(1)" },
    ],
    duration: 1700,
    delay: 150,
  },
};

/**
 * Plays each [data-reveal] element's entrance once, as it scrolls into view.
 * Elements are never hidden in the markup, so the page is complete without
 * JavaScript, and nothing is animated when the visitor prefers reduced motion.
 * On phones only the lights play.
 */
export function useReveals(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia("(max-width: 47.99rem)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const name = el.dataset.reveal ?? "";
        const reveal = REVEALS[name];
        if (!reveal || reduced.matches || (phone.matches && !LIGHTS.has(name))) continue;
        el.animate(reveal.frames(el), {
          duration: reveal.duration,
          delay: reveal.delay + Number(el.dataset.revealOrder ?? 0) * STAGGER,
          easing: EASE,
          fill: "backwards",
        });
      }
    });
    for (const el of root.querySelectorAll("[data-reveal]")) {
      if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [rootRef]);
}
