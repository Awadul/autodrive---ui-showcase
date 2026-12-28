"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SECTIONS } from "./data";
import { container } from "./ui";

/** The last section whose top has passed the upper part of the viewport. */
function currentSection() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atEnd) return SECTIONS[SECTIONS.length - 1].id;
  let current = "";
  for (const { id } of SECTIONS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
  }
  return current;
}

export function SiteHeader() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    setActive(currentSection());
  });

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 text-default">
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b border-line bg-surface transition-opacity duration-300 ${
          scrolled || menuOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className={`${container} relative flex h-16 items-center justify-between gap-6`}>
        <a href="#home" className="py-2 text-[22px] font-extrabold [font-variation-settings:'wdth'_125]">
          Auto<span className="text-icon-brand">Drive</span>
        </a>

        <nav aria-label="Main" className="-mr-3 hidden gap-1 text-sm font-medium md:flex">
          {SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`relative rounded-medium px-3 py-2.5 transition-colors hover:bg-neutral hover:text-default ${
                active === id ? "text-default" : scrolled ? "text-subtle" : "text-default"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="active-section"
                  className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-line-selected"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="-mr-2.5 grid h-11 w-11 cursor-pointer place-items-center rounded-medium transition-colors hover:bg-neutral md:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Reading progress: a quiet hint, so it stays well below the brand red. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-subtle/55"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden="true"
              className="fixed inset-0 top-16 -z-10 bg-blanket md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              key="menu"
              id="mobile-menu"
              aria-label="Mobile"
              className="absolute inset-x-0 top-full flex flex-col gap-1 bg-surface px-2 pb-4 pt-2 shadow-overlay sm:px-4 md:hidden"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {SECTIONS.map(({ id, label }, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className={`rounded-medium px-3 py-3 text-base font-medium transition-colors hover:bg-neutral ${
                    active === id ? "bg-brand-subtlest text-brand" : ""
                  }`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {label}
                </motion.a>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
