"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { TESTIMONIALS } from "./data";
import { container } from "./ui";
import styles from "./autodrive.module.css";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  return (
    <section id="testimonials" data-theme="light" className="bg-surface-sunken text-default">
      <div className={`${container} py-28 lg:py-40`}>
        <h2 className="text-lg text-subtle">What our customers say</h2>

        {/* Quotes share one grid cell, so switching never changes the page height. */}
        <div aria-live="polite" className="mt-6 grid lg:mt-8">
          {TESTIMONIALS.map(({ name, quote }, i) => (
            <blockquote
              key={name}
              className={`${i === active ? "" : "invisible"} max-w-[26em] text-pretty text-[clamp(1.625rem,3.4vw,3rem)] leading-[1.25] [grid-area:1/1]`}
            >
              {i === active && touched
                ? quote.split(" ").map((word, w) => (
                    <span key={w}>
                      <span
                        className={`${styles.swap} inline-block`}
                        style={{ "--i": w * 0.4 } as CSSProperties}
                      >
                        {word}
                      </span>{" "}
                    </span>
                  ))
                : quote}
            </blockquote>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-x-14 gap-y-1 sm:flex-row sm:flex-wrap lg:mt-20">
          {TESTIMONIALS.map(({ name, avatar }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setTouched(true);
                setActive(i);
              }}
              className="group flex cursor-pointer items-center gap-3 py-2 text-left leading-5"
            >
              <Image
                src={avatar}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-aria-pressed:opacity-100 group-aria-pressed:grayscale-0"
              />
              <span className="text-sm text-subtlest">
                <span className="block text-base text-subtle group-aria-pressed:text-default">
                  {name}
                </span>
                Verified buyer
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
