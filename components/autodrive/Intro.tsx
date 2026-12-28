"use client";

import { useEffect } from "react";
import Image from "next/image";
import { SEEN_KEY } from "./introGate";
import styles from "./intro.module.css";

/** The scene plus the hero's own entrance, which waits for it. */
const SETTLED_MS = 6000;

export function replayIntro() {
  try {
    sessionStorage.removeItem(SEEN_KEY);
  } catch {}
  history.replaceState(null, "", location.pathname);
  window.scrollTo({ top: 0, behavior: "instant" });
  location.reload();
}

const CAR = { src: "/images/autodrive/hero-car-cutout.webp", fill: true } as const;
const SIZES = "(max-width: 1490px) 94vw, 1400px";

export function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro) return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}

    // Any sign that the visitor wants to get on with it ends the scene.
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    function finish() {
      root.dataset.intro = "done";
      cleanUp();
    }
    function cleanUp() {
      clearTimeout(timer);
      for (const name of events) window.removeEventListener(name, finish);
    }
    const timer = setTimeout(finish, SETTLED_MS);
    for (const name of events) window.addEventListener(name, finish, { passive: true });
    return cleanUp;
  }, []);

  return (
    <div className={styles.intro}>
      <div className={styles.curtain} />
      <div aria-hidden="true" className={styles.car}>
        <div className={styles.smoke} />
        <div className={styles.smoke} />
        <div className={styles.shake}>
          <Image {...CAR} alt="" preload sizes={SIZES} className={styles.body} />
          <Image {...CAR} alt="" preload sizes={SIZES} className={styles.lamps} />
          <div
            className={`${styles.glow} left-[10%] top-[4%] h-[92%] w-[56%]`}
            style={{
              background:
                "radial-gradient(closest-side, rgb(225 238 255 / .8), rgb(190 215 255 / .2) 34%, transparent)",
            }}
          />
          <div
            className={`${styles.glow} left-[-10%] top-[14%] h-[74%] w-[34%]`}
            style={{
              background:
                "radial-gradient(closest-side, rgb(225 238 255 / .7), rgb(190 215 255 / .18) 36%, transparent)",
            }}
          />
          {/* Light thrown onto the floor ahead of the car */}
          <div
            className={`${styles.glow} left-[-34%] top-[74%] h-[46%] w-[92%]`}
            style={{
              background: "radial-gradient(closest-side, rgb(190 212 255 / .26), transparent)",
            }}
          />
        </div>
      </div>
      <div aria-hidden="true" className={styles.start}>
        <span>
          Engine
          <br />
          start
        </span>
      </div>
      <button type="button" className={styles.skip}>
        Skip intro
      </button>
    </div>
  );
}
