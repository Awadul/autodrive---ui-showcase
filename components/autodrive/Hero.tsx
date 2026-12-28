"use client";

import { useRef, useState, type PointerEvent, type RefObject } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Lightbulb, LightbulbOff, Play } from "lucide-react";
import { button, container, display } from "./ui";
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
  const copyOpacity = useTransform(scrollYProgress, [0.25, 0.7], [1, 0]);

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
      className={`${lit ? styles.on : styles.off} ${styles.hero} relative flex flex-col justify-end overflow-hidden`}
    >
      {/* A 16:9 frame that always covers its area, so the lamp glows stay on the lamps. */}
      <div aria-hidden="true" className={styles.heroFrame}>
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
              sizes="(max-aspect-ratio: 1/1) 120vh, max(100vw, 178vh)"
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
        </motion.div>
      </div>
      <div aria-hidden="true" className={`${styles.heroShade} absolute inset-0`} />

      <motion.div
        className={`${container} relative pb-10 lg:pb-14`}
        style={{ opacity: copyOpacity }}
      >
        <div>
          <h1 className={`${styles.line} ${display} max-w-[13em] text-white`}>
            Luxury cars for a better tomorrow
          </h1>
          <div className={`${styles.late} mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 pr-12 sm:gap-x-6 sm:pr-0 lg:mt-8`}>
            <a href="#inventory" className={button.glass}>
              Browse inventory
            </a>
            <button
              ref={watchButtonRef}
              type="button"
              onClick={onWatch}
              className={`${button.text} text-base text-white/85 hover:text-white`}
            >
              <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
              Watch video
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={lit}
          aria-label="Showroom lights"
          onClick={() => setLit((on) => !on)}
          className={`${styles.late} ${button.glassSmall} absolute bottom-11 right-5 max-sm:w-10 sm:right-8 lg:bottom-[3.75rem] lg:right-16 max-sm:rounded-full max-sm:px-0`}
        >
          {lit ? (
            <Lightbulb aria-hidden="true" className="h-4 w-4" />
          ) : (
            <LightbulbOff aria-hidden="true" className="h-4 w-4" />
          )}
          <span className="max-sm:hidden">Lights {lit ? "off" : "on"}</span>
        </button>
      </motion.div>
    </section>
  );
}
