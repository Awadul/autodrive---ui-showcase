"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { AUTHOR, CARS } from "./data";
import { useReveals } from "./useReveals";
import { Intro, replayIntro } from "./Intro";
import { SiteHeader } from "./SiteHeader";
import { Hero } from "./Hero";
import { Showroom } from "./Showroom";
import { Beam } from "./Beam";
import { Services } from "./Services";
import { About } from "./About";
import { Making } from "./Making";
import { Contact } from "./Contact";
import { VideoModal } from "./VideoModal";
import { SmartLink } from "./SmartLink";
import { button, container } from "./ui";
import styles from "./autodrive.module.css";

export function AutoDrive() {
  const rootRef = useRef<HTMLDivElement>(null);
  const watchButtonRef = useRef<HTMLButtonElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  // Shared so the contact section can name the car chosen in the showroom.
  const [car, setCar] = useState(CARS[1]);
  const closeVideo = useCallback(() => setVideoOpen(false), []);

  useReveals(rootRef);

  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <div
        ref={rootRef}
        inert={videoOpen}
        className={`${styles.root} overflow-x-clip bg-surface-sunken text-base leading-6 text-default`}
      >
        <SiteHeader />
        <main>
          <Hero onWatch={() => setVideoOpen(true)} watchButtonRef={watchButtonRef} />
          <Showroom car={car} onSelect={setCar} />
          <Beam />
          <Services />
          <About />
          <Making />
          <Contact car={car} />
        </main>
        <footer className={`${container} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-sm text-subtle`}>
          <p>
            © 2026 AutoDrive. A proof-of-work website by{" "}
            <a
              href={AUTHOR.url}
              className="text-default underline decoration-line-bold underline-offset-4 transition-colors hover:decoration-current"
            >
              {AUTHOR.name}
            </a>
          </p>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={replayIntro}
              className={`${button.text} motion-reduce:hidden`}
            >
              Replay intro
            </button>
            <a href="#home" className={button.text}>
              Back to top
            </a>
          </div>
          <details className="basis-full">
            <summary className="w-fit cursor-pointer py-2.5 transition-colors hover:text-default">
              Photo credits
            </summary>
            <ul className="flex flex-col gap-3 pb-2 pt-2">
              {CARS.map(({ id, name, credit }) => (
                <li key={id}>
                  <SmartLink href={credit.source} title={name} source="Wikimedia Commons" icon="image" />{" "}
                  by {credit.by}, licence{" "}
                  <SmartLink href={credit.licenceUrl} title={credit.licence} />
                </li>
              ))}
              <li>Cropped, extended and colour-adjusted. Edited versions carry the same licence.</li>
            </ul>
          </details>
        </footer>
      </div>
      <AnimatePresence onExitComplete={() => watchButtonRef.current?.focus({ preventScroll: true })}>
        {videoOpen && <VideoModal key="video" onClose={closeVideo} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
