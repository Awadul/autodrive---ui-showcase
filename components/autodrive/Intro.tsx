"use client";

import { useEffect, useRef } from "react";
import { SEEN_KEY } from "./introGate";
import hero from "./autodrive.module.css";
import styles from "./intro.module.css";

/** Seconds into the film when the car has rolled to its spot. The last frames settle into
    the hero photo itself, so the film can dissolve into the page. */
const REVEAL_AT = 2.9;
/** From here on the car is nearly in place with its lights on, and the hero need not light up again. */
const LIT_AT = 2;
/** The dissolve in intro.module.css, after which the rest of the download is dropped. */
const DISSOLVE_MS = 800;
/** Give up if a started film has not moved on for this long (slow network, blocked autoplay). */
const STALL_MS = 1500;

export function replayIntro() {
  try {
    sessionStorage.removeItem(SEEN_KEY);
  } catch {}
  history.replaceState(null, "", location.pathname);
  window.scrollTo({ top: 0, behavior: "instant" });
  location.reload();
}

export function Intro() {
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const screen = screenRef.current;
    if (!screen || root.dataset.intro !== "play") return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}

    // Made here, not in the markup: browser extensions add speed buttons beside a <video>
    // before React starts, and React then rebuilds the page. It also means visitors who
    // skip the film never download it.
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.className = styles.film;
    screen.append(video);

    // Any sign that the visitor wants to get on with it ends the film.
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    function finish() {
      if (video.currentTime >= LIT_AT) root.dataset.film = "lit";
      root.dataset.intro = "done";
      cleanUp();
      setTimeout(dropFilm, DISSOLVE_MS);
    }
    function dropFilm() {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    function cleanUp() {
      clearInterval(watch);
      video.removeEventListener("error", finish);
      for (const name of events) window.removeEventListener(name, finish);
    }

    let lastTime = 0;
    let lastMoved = performance.now();
    const watch = setInterval(() => {
      const now = performance.now();
      if (lastTime === 0 && video.currentTime === 0) {
        // The gate gave up waiting: stop, and drop the unfinished download.
        if (root.dataset.intro !== "play") {
          cleanUp();
          dropFilm();
        }
        lastMoved = now;
        return;
      }
      if (video.currentTime !== lastTime || document.hidden) {
        lastTime = video.currentTime;
        lastMoved = now;
      }
      if (lastTime >= REVEAL_AT || now - lastMoved > STALL_MS) finish();
    }, 50);
    video.addEventListener("error", finish);
    for (const name of events) window.addEventListener(name, finish, { passive: true });

    video.src = matchMedia("(max-width: 900px)").matches
      ? "/images/autodrive/intro-small.mp4"
      : "/images/autodrive/intro.mp4";
    // A refused or interrupted play() is picked up by the stall check.
    video.play().catch(() => {});
    return () => {
      cleanUp();
      dropFilm();
      video.remove();
    };
  }, []);

  return (
    <div className={styles.intro}>
      {/* The hero's own framing, so the last frame sits exactly over the photo below. */}
      <div aria-hidden="true" className={`${hero.hero} relative overflow-hidden`}>
        <div className={hero.heroFrame}>
          <div className="absolute -inset-[1.5%]">
            <div ref={screenRef} className={styles.film} />
          </div>
        </div>
        <div className={`${hero.heroShade} absolute inset-0`} />
      </div>
      <button type="button" className={styles.skip}>
        Skip intro
      </button>
    </div>
  );
}
