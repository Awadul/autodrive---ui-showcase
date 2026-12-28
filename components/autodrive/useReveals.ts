import { useEffect, type RefObject } from "react";

const EASE = "cubic-bezier(.16,1,.3,1)";

const REVEALS: Record<string, { frames: (el: Element) => Keyframe[]; duration: number; delay: number }> = {
  // Headings: the variable font's width axis opens from condensed to its set width.
  wide: {
    frames: (el) => [
      { fontVariationSettings: "'wdth' 62", opacity: 0 },
      { fontVariationSettings: getComputedStyle(el).fontVariationSettings, opacity: 1 },
    ],
    duration: 1200,
    delay: 80,
  },
  wipe: {
    frames: () => [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
    duration: 900,
    delay: 160,
  },
  drop: {
    frames: () => [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }],
    duration: 1100,
    delay: 60,
  },
  door: {
    frames: () => [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)" }],
    duration: 1300,
    delay: 100,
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
 */
export function useReveals(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const reveal = REVEALS[el.dataset.reveal ?? ""];
        if (!reveal || reduced.matches) continue;
        el.animate(reveal.frames(el), {
          duration: reveal.duration,
          delay: reveal.delay + Number(el.dataset.revealOrder ?? 0) * 110,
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
