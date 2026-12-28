"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "./data";
import { container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  return (
    <section id="testimonials" data-theme="light" className="bg-surface-sunken text-default">
      <div className={`${container} py-20`}>
        <h2 className={`${styles.wide} ${sectionHeading} mb-6`}>What our customers say</h2>

        {/* Quotes share one grid cell, so switching never changes the page height. */}
        <div aria-live="polite" className="grid">
          {TESTIMONIALS.map(({ name, quote }, i) => (
            <blockquote
              key={name}
              className={`${i === active ? "" : "invisible"} text-pretty max-w-[34em] text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.35] tracking-[-0.01em] [grid-area:1/1]`}
            >
              {i === active && touched
                ? quote.split(" ").map((word, w) => (
                    <span key={w}>
                      <span
                        className={`${styles.swap} inline-block`}
                        style={{ "--i": w * 0.5 } as CSSProperties}
                      >
                        {word}
                      </span>{" "}
                    </span>
                  ))
                : quote}
            </blockquote>
          ))}
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {TESTIMONIALS.map(({ name, avatar }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setTouched(true);
                setActive(i);
              }}
              className="group relative flex cursor-pointer items-center gap-3 rounded-large border border-line bg-surface-raised p-4 text-left text-sm leading-5 text-subtle transition-colors hover:bg-surface-raised-hovered"
            >
              {i === active && (
                <motion.span
                  layoutId="active-quote"
                  aria-hidden="true"
                  className="absolute -inset-px rounded-large border-2 border-line-selected"
                  transition={{ type: "spring", stiffness: 300, damping: 34 }}
                />
              )}
              <Image
                src={avatar}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span>
                <strong className="block text-base font-medium text-default">{name}</strong>
                Verified buyer
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
