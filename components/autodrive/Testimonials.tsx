"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "./data";
import styles from "./autodrive.module.css";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  return (
    <section id="testimonials" className="bg-[#e4e7eb] text-[#0e1013]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12">
        <h2 className="mb-8 text-[22px] font-semibold leading-tight">What our customers say</h2>

        {/* Quotes share one grid cell, so switching never changes the page height. */}
        <div aria-live="polite" className="grid">
          {TESTIMONIALS.map(({ name, quote }, i) => (
            <blockquote
              key={name}
              className={`${i === active ? "" : "invisible"} text-pretty text-[clamp(1.5rem,3.3vw,3rem)] font-medium leading-[1.22] tracking-[-0.015em] [grid-area:1/1]`}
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

        <div className="mt-10 grid gap-x-8 gap-y-3 md:grid-cols-3">
          {TESTIMONIALS.map(({ name, avatar }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setTouched(true);
                setActive(i);
              }}
              className="group relative flex cursor-pointer items-center gap-3.5 border-t-[3px] border-[#c3c9d1] pb-1.5 pt-4 text-left leading-snug"
            >
              {i === active && (
                <motion.span
                  layoutId="active-quote"
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-[3px] h-[3px] bg-[#c4151f]"
                  transition={{ type: "spring", stiffness: 300, damping: 34 }}
                />
              )}
              <Image
                src={avatar}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span>
                <strong className="block font-semibold">{name}</strong>
                Verified buyer
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
