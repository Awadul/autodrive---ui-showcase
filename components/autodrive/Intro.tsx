"use client";

import { useEffect, useRef } from "react";
import { SEEN_KEY } from "./introGate";
import styles from "./intro.module.css";

/** Seconds into the film when the car has all but left the frame. */
const REVEAL_AT = 5.9;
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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const video = videoRef.current;
    if (!video || root.dataset.intro !== "play") return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}

    // Any sign that the visitor wants to get on with it ends the film.
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    function finish() {
      root.dataset.intro = "done";
      cleanUp();
    }
    function cleanUp() {
      clearInterval(watch);
      video!.removeEventListener("error", finish);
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
          video.removeAttribute("src");
          video.load();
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

    // Set here, not in the markup, so visitors who skip the film never download it.
    video.src = matchMedia("(max-width: 900px)").matches
      ? "/images/autodrive/intro-small.mp4"
      : "/images/autodrive/intro.mp4";
    // A refused or interrupted play() is picked up by the stall check.
    video.play().catch(() => {});
    return cleanUp;
  }, []);

  return (
    <div className={styles.intro}>
      <video ref={videoRef} muted playsInline aria-hidden="true" className={styles.film} />
      <button type="button" className={styles.skip}>
        Skip intro
      </button>
    </div>
  );
}
