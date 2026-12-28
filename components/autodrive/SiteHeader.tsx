"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EMAIL, PHONE, SECTIONS } from "./data";
import { button, container } from "./ui";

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
  const { scrollY } = useScroll();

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
    // The menu covers the page, so nothing behind it may scroll or take focus.
    const page = document.querySelectorAll<HTMLElement>("main, footer");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    page.forEach((el) => (el.inert = true));
    // Turning a tablet or widening the window brings back the full navigation.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setMenuOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      page.forEach((el) => (el.inert = false));
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 text-default">
      {/* Frosted glass. 85% is the clearest fill that keeps the links at AA over white. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b backdrop-blur-xl backdrop-saturate-150 transition-[opacity,background-color] duration-300 ${
          menuOpen ? "border-transparent bg-surface-sunken" : scrolled ? "border-line bg-surface/85" : "border-line bg-surface/85 opacity-0"
        }`}
      />
      <div className={`${container} relative flex h-16 items-center justify-between gap-6`}>
        <a href="#home" className="py-2 text-[22px] font-medium tracking-[0.01em] text-white">
          Auto<span className="text-icon-brand">Drive</span>
        </a>

        <nav aria-label="Main" className="-mr-3 hidden gap-1 text-[15px] md:flex">
          {SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`relative px-3 py-2.5 transition-colors hover:text-white ${
                active === id ? "text-white" : scrolled ? "text-subtle" : "text-white/85"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="active-section"
                  className="absolute inset-x-3 bottom-1.5 h-px bg-current"
                  transition={{ type: "spring", stiffness: 420, damping: 40 }}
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

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            id="mobile-menu"
            className="absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain bg-surface-sunken [scrollbar-width:none] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col items-start px-5 pt-[clamp(1rem,5dvh,3rem)] sm:px-8 [@media(max-height:500px)]:grid [@media(max-height:500px)]:grid-cols-2 [@media(max-height:500px)]:content-start [@media(max-height:500px)]:pt-2"
            >
              {SECTIONS.map(({ id, label }, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className={`w-full py-[clamp(0.5rem,1.6dvh,0.875rem)] text-[clamp(1.75rem,8vw,2.25rem)] leading-tight transition-colors [@media(max-height:500px)]:text-2xl ${
                    active === id ? "text-white" : "text-subtle active:text-white"
                  }`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="flex items-center gap-6 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-8 [@media(max-height:500px)]:pb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <a href="#contact" onClick={() => setMenuOpen(false)} className={button.glassSmall}>
                Book a test drive
              </a>
              <a href={PHONE.href} aria-label={`Call ${PHONE.label}`} className={button.text}>
                Call
              </a>
              <a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`} className={button.text}>
                Email
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
