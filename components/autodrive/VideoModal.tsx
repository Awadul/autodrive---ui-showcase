"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export function VideoModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Website tour"
      className="fixed inset-0 z-50 grid place-items-center bg-blanket p-4 text-default backdrop-blur-sm"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative w-full max-w-[min(72rem,max(20rem,(100svh-11.5rem)*16/9))] overflow-hidden rounded-xxlarge bg-surface-overlay shadow-overlay"
        onClick={(event) => event.stopPropagation()}
        initial={{ scale: 0.97, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.98, y: 8 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
      >
        <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2 sm:pl-6">
          <h2 className="text-lg leading-6">Website tour</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-medium text-icon-subtle transition-colors hover:bg-neutral-hovered"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <video
          src="/images/autodrive/website-tour.mp4"
          poster="/images/autodrive/hero-car.jpg"
          controls
          autoPlay
          muted
          playsInline
          aria-describedby="tour-description"
          className="aspect-video w-full bg-black"
        />
        <p id="tour-description" className="px-4 py-4 text-sm text-subtle sm:px-6">
          The opening film, light switch, showroom, filters, saved cars, Follow the beam, tail
          light, phone layout and last switch. Sound is off until you turn it on.
        </p>
      </motion.div>
    </motion.div>
  );
}
