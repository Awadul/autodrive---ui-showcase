"use client";

import { useRef, useState, type PointerEvent, type RefObject } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import styles from "./autodrive.module.css";

const DRIFT = { stiffness: 60, damping: 18 };

export function Hero({
  onWatch,
  watchButtonRef,
}: {
  onWatch: () => void;
  watchButtonRef: RefObject<HTMLButtonElement | null>;
}) {
  const [lit, setLit] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll: the photo falls behind while the copy leaves first.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const copyOpacity = useTransform(scrollYProgress, [0.4, 0.85], [1, 0]);

  // Pointer: a few pixels of drift, mouse only.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const driftX = useSpring(pointerX, DRIFT);
  const driftY = useSpring(pointerY, DRIFT);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - box.left) / box.width - 0.5) * -22);
    pointerY.set(((event.clientY - box.top) / box.height - 0.5) * -12);
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className={`${lit ? styles.on : styles.off} relative flex min-h-[clamp(780px,58vw,1080px)] flex-col overflow-hidden pt-16`}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 aspect-video w-[max(100%,960px)] -translate-x-1/2"
      >
        <motion.div className={`${styles.parallax} absolute inset-0`} style={{ y: photoY }}>
          <motion.div
            className={`${styles.parallax} absolute -inset-[1.5%]`}
            style={{ x: driftX, y: driftY }}
          >
            <Image
              src="/images/autodrive/hero-car.jpg"
              alt=""
              fill
              preload
              sizes="(max-width: 960px) 960px, 100vw"
              className={`${styles.photo} object-cover`}
            />
            <div
              className={`${styles.lamp} absolute left-[34.5%] top-[43.5%] h-[26%] w-[20%] mix-blend-screen`}
              style={{
                background:
                  "radial-gradient(closest-side, rgb(225 238 255 / .75), rgb(190 215 255 / .2) 38%, transparent)",
              }}
            />
            <div
              className={`${styles.lamp} absolute left-[21.6%] top-[48%] h-[18%] w-[12%] mix-blend-screen`}
              style={{
                background:
                  "radial-gradient(closest-side, rgb(225 238 255 / .6), rgb(190 215 255 / .16) 40%, transparent)",
              }}
            />
          </motion.div>
          <div className="absolute -inset-x-[2%] -bottom-[3%] top-0 bg-[linear-gradient(to_bottom,rgb(8_9_11/.72),transparent_40%,transparent_64%,#08090b_95%)]" />
        </motion.div>
      </div>

      <motion.div
        className={`${styles.parallax} relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pb-10 lg:px-12`}
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <h1 className="mt-[clamp(14px,1.8vw,30px)] text-[clamp(min(8.6vw,2.3rem),6.9vw,7rem)] font-[750] leading-[.98] tracking-[-0.025em]">
          <span className={styles.line}>Luxury cars for a</span>
          <span className={styles.line}>better tomorrow</span>
        </h1>

        <div
          className={`${styles.late} mt-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-6`}
        >
          <p className="max-w-[25em] text-lg text-pretty">
            Explore our premium collection of cars and experience unmatched performance, comfort and
            style.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#inventory"
              className="group inline-flex min-h-14 items-center gap-3 rounded bg-[#d01823] px-6 font-semibold transition-[background-color,scale] hover:bg-[#b3121c] active:scale-[.97]"
            >
              Browse inventory
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
            <button
              ref={watchButtonRef}
              type="button"
              onClick={onWatch}
              className="inline-flex min-h-14 cursor-pointer items-center gap-3 rounded border border-white/45 bg-black/50 px-5 font-semibold transition-[background-color,scale] hover:bg-white/15 active:scale-[.97]"
            >
              <Play className="h-4 w-4 fill-current" />
              Watch video
            </button>
            <button
              type="button"
              aria-pressed={lit}
              aria-label="Showroom lights"
              onClick={() => setLit((on) => !on)}
              className="flex h-[88px] w-[88px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border-[5px] border-[#30343a] bg-[#131519] text-[13px] font-semibold leading-tight transition-[scale,border-color] hover:border-[#4a5059] active:scale-95"
            >
              <span
                aria-hidden="true"
                className={`h-1 w-6 rounded-sm transition-colors ${lit ? "bg-[#ff3a45]" : "bg-[#5b616b]"}`}
              />
              <span>
                Lights
                <br />
                {lit ? "off" : "on"}
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
