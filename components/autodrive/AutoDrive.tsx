"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { CARS } from "./data";
import { useReveals } from "./useReveals";
import { Intro, replayIntro } from "./Intro";
import { SiteHeader } from "./SiteHeader";
import { Hero } from "./Hero";
import { Showroom } from "./Showroom";
import { Services } from "./Services";
import { About } from "./About";
import { Testimonials } from "./Testimonials";
import { Contact } from "./Contact";
import { VideoModal } from "./VideoModal";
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
        className={`${styles.root} overflow-x-clip bg-[#08090b] text-[17px] leading-[1.55] text-[#eef0f3]`}
      >
        <SiteHeader />
        <main>
          <Hero onWatch={() => setVideoOpen(true)} watchButtonRef={watchButtonRef} />
          <Showroom car={car} onSelect={setCar} />
          <Services />
          <About />
          <Testimonials />
          <Contact car={car} />
        </main>
        <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-6 text-[15px] text-[#b4bac3] lg:px-12">
          <span>© 2026 AutoDrive. All rights reserved.</span>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={replayIntro}
              className="cursor-pointer py-2.5 transition-colors hover:text-[#ff5a63] motion-reduce:hidden"
            >
              Replay intro
            </button>
            <a href="#home" className="py-2.5 text-white transition-colors hover:text-[#ff5a63]">
              Back to top
            </a>
          </div>
          <details className="basis-full">
            <summary className="w-fit cursor-pointer py-2.5 transition-colors hover:text-white">
              Photo credits
            </summary>
            <ul className="flex flex-col gap-1.5 pb-2 pt-1">
              {CARS.map(({ id, name, credit }) => (
                <li key={id}>
                  <a href={credit.source} className="underline underline-offset-4 hover:text-white">
                    {name}
                  </a>{" "}
                  by {credit.by},{" "}
                  <a
                    href={credit.licenceUrl}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {credit.licence}
                  </a>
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
