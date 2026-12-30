"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

const PHOTO = "/images/autodrive/hero-car.jpg";
const RATIO = 16 / 9;

/** What the beam stops at. Coordinates are fractions of the photo; `still` is how far
    the still version zooms in. */
const DETAILS = [
  { x: 0.437, y: 0.575, still: 3.2, line: "It sees you first.", part: "Headlight" },
  { x: 0.537, y: 0.66, still: 3.2, line: "Still, for now.", part: "Wheel" },
  { x: 0.57, y: 0.43, still: 1.7, line: "One line, front to back.", part: "Roofline" },
];
const [LIGHT, WHEEL, ROOF] = DETAILS;

/** When each line is readable, as [in, full, full, out] of the scroll. */
const LINES = [
  [0.17, 0.22, 0.33, 0.38],
  [0.4, 0.45, 0.54, 0.59],
  [0.61, 0.66, 0.75, 0.8],
];

/**
 * One moment of the scene. x and y are the point of the photo the camera looks at,
 * placed `left` and `top` of the way across the screen. The beam is an ellipse of
 * light at bx, by, sized as a fraction of the photo's width.
 */
interface Shot {
  at: number;
  x: number;
  y: number;
  zoom: number;
  left: number;
  top: number;
  bx: number;
  by: number;
  rx: number;
  ry: number;
}

function shots(upright: boolean): Shot[] {
  const wide = { x: upright ? 0.47 : 0.5, y: 0.5, zoom: 1, left: 0.5, top: upright ? 0.42 : 0.5 };
  const near = upright ? { zoom: 1.12, left: 0.5, top: 0.4 } : { zoom: 1.8, left: 0.6, top: 0.45 };
  const on = (detail: { x: number; y: number }) => ({ bx: detail.x, by: detail.y });
  const small = upright ? { rx: 0.13, ry: 0.13 } : { rx: 0.13, ry: 0.12 };
  const long = upright ? { rx: 0.24, ry: 0.1 } : { rx: 0.26, ry: 0.1 };
  const light = { x: LIGHT.x, y: LIGHT.y, ...near, ...on(LIGHT), ...small };
  const wheel = { x: WHEEL.x, y: WHEEL.y, ...near, ...on(WHEEL), ...small };
  const roof = { x: upright ? 0.6 : ROOF.x, y: ROOF.y, ...near, zoom: upright ? 1 : 1.45, ...on(ROOF), ...long };
  return [
    { at: 0, ...wide, bx: upright ? 0.36 : 0.2, by: 0.6, ...small },
    { at: 0.05, ...wide, bx: upright ? 0.37 : 0.22, by: 0.6, ...small },
    { at: 0.22, ...light },
    { at: 0.32, ...light },
    { at: 0.45, ...wheel },
    { at: 0.54, ...wheel },
    { at: 0.66, ...roof },
    { at: 0.75, ...roof },
    { at: 0.88, ...wide, ...on(ROOF), ...long },
    { at: 1, ...wide, ...on(ROOF), ...long },
  ];
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
/** 0 before `from`, 1 after `to`, easing in between. */
function ramp(value: number, from: number, to: number) {
  const t = clamp((value - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
}

function shotAt(list: Shot[], progress: number): Shot {
  const next = list.findIndex((shot) => shot.at >= progress);
  if (next <= 0) return list[next === 0 ? 0 : list.length - 1];
  const a = list[next - 1];
  const b = list[next];
  const t = ramp(progress, a.at, b.at);
  const mixed = { ...a };
  for (const key of Object.keys(a) as (keyof Shot)[]) mixed[key] = a[key] + (b[key] - a[key]) * t;
  return mixed;
}

/**
 * A walk around the car in the dark. The page scrolls at its normal speed; the stage
 * stays in view while the scroll position moves the camera and a beam of light.
 * With reduced motion, or without JavaScript, the same details are three stills.
 */
export function Beam() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLUListElement>(null);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  // Rounds off the steps of a mouse wheel. The page itself is never slowed.
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 36, mass: 0.4 });

  const draw = useCallback((p: number) => {
    const stage = stageRef.current;
    if (!stage || !stage.clientWidth) return;
    const { clientWidth: width, clientHeight: height } = stage;
    const shot = shotAt(shots(height > width), p);

    const photoWidth = Math.max(width, height * RATIO) * shot.zoom;
    const photoHeight = photoWidth / RATIO;
    // Aim at the detail, but never past the edge of the photo.
    const x = clamp(shot.left * width - shot.x * photoWidth, width - photoWidth, 0);
    const y = clamp(shot.top * height - shot.y * photoHeight, height - photoHeight, 0);
    cameraRef.current!.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${shot.zoom})`;

    const dark = darkRef.current!;
    dark.style.background = `radial-gradient(${shot.rx * photoWidth}px ${shot.ry * photoWidth}px at ${x + shot.bx * photoWidth}px ${y + shot.by * photoWidth / RATIO}px, transparent 18%, rgb(4 5 6 / .55) 62%, rgb(4 5 6 / .95))`;
    // The garage lights come up for the last look and stay on until the next section covers them.
    const lights = ramp(p, 0.78, 0.86);
    dark.style.opacity = String(1 - lights);
    glowRef.current!.style.opacity = String(Math.max(ramp(p, 0.2, 0.24) - ramp(p, 0.34, 0.4), lights));

    titleRef.current!.style.opacity = String(1 - ramp(p, 0.07, 0.14));
    [...linesRef.current!.children].forEach((line, i) => {
      const [start, full, leave, end] = LINES[i];
      const seen = ramp(p, start, full) - ramp(p, leave, end);
      (line as HTMLElement).style.opacity = String(seen);
      (line as HTMLElement).style.transform = `translateY(${(p < full ? 1 - seen : seen - 1) * 16}px)`;
    });
  }, []);

  useMotionValueEvent(progress, "change", draw);
  useEffect(() => {
    const observer = new ResizeObserver(() => draw(progress.get()));
    observer.observe(stageRef.current!);
    return () => observer.disconnect();
  }, [draw, progress]);

  return (
    <section aria-label="Follow the beam">
      <div className={`${styles.beam} relative`}>
        <div ref={trackRef} aria-hidden="true" className={`${styles.beamTrack} absolute inset-x-0 top-0`} />
        <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden bg-[#040506]">
          <div ref={cameraRef} className={styles.camera}>
            <Image
              src={PHOTO}
              alt="Silver sports car in a dark garage"
              fill
              sizes="(max-aspect-ratio: 1/1) 130vh, 180vw"
              className="object-cover"
            />
            <div
              ref={glowRef}
              aria-hidden="true"
              className={`${styles.flare} absolute left-[44.5%] top-[56.5%] aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-screen`}
            />
          </div>
          <div ref={darkRef} aria-hidden="true" className="absolute inset-0 bg-[#040506]" />
          <div aria-hidden="true" className={`${styles.beamShade} absolute inset-0`} />
          <div className={`${container} absolute inset-x-0 bottom-0 grid pb-16 text-white lg:pb-20 [@media(max-height:480px)]:pb-6`}>
            <div ref={titleRef} className="self-end [grid-area:1/1]">
              <h2 className={sectionHeading}>Follow the beam</h2>
              <p className="mt-4 text-lg text-white/85">Keep scrolling. The light does the rest.</p>
            </div>
            <ul ref={linesRef} className="contents">
              {DETAILS.map(({ part, line }) => (
                <li key={part} className="self-end opacity-0 [grid-area:1/1]">
                  <span className="text-lg text-white/85">{part}</span>
                  <p className={`${sectionHeading} mt-1`}>{line}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={`${styles.beamStills} ${container} pb-28 lg:pb-40`}>
        <h2 className={sectionHeading}>A closer look</h2>
        <ul className="mt-8 grid gap-x-4 gap-y-10 md:grid-cols-3 lg:mt-12">
          {DETAILS.map(({ x, y, still, part, line }) => (
            <li key={part}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xxlarge">
                <Image
                  src={PHOTO}
                  alt={`${part} of the silver sports car`}
                  fill
                  sizes="(max-width: 768px) 300vw, 120vw"
                  className="object-cover"
                  style={{
                    objectPosition: `${x * 100}% 50%`,
                    transform: `scale(${still})`,
                    transformOrigin: `${x * 100}% ${y * 100}%`,
                  }}
                />
              </div>
              <p className="mt-4 text-subtle">{part}</p>
              <p className="text-[22px] leading-snug">{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
