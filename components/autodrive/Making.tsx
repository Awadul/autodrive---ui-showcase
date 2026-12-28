"use client";

import { useState, type CSSProperties } from "react";
import { MAKING } from "./data";
import { container } from "./ui";
import styles from "./autodrive.module.css";

export function Making() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  return (
    <section id="making" data-theme="light" className="bg-surface-sunken text-default">
      <div className={`${container} py-28 lg:py-40`}>
        <h2 className="text-lg text-subtle">How this site was made</h2>

        {/* The texts share one grid cell, so switching never changes the page height. */}
        <div aria-live="polite" className="mt-6 grid lg:mt-8">
          {MAKING.map(({ title, text }, i) => (
            <p
              key={title}
              className={`${i === active ? "" : "invisible"} max-w-[26em] text-pretty text-[clamp(1.625rem,3.4vw,3rem)] leading-[1.25] [grid-area:1/1]`}
            >
              {i === active && touched
                ? text.split(" ").map((word, w) => (
                    <span key={w}>
                      <span
                        className={`${styles.swap} inline-block`}
                        style={{ "--i": w * 0.2 } as CSSProperties}
                      >
                        {word}
                      </span>{" "}
                    </span>
                  ))
                : text}
            </p>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-2 lg:mt-20">
          {MAKING.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setTouched(true);
                setActive(i);
              }}
              className="min-h-11 cursor-pointer border-b border-transparent text-base text-subtle transition-colors hover:text-default aria-pressed:border-current aria-pressed:text-default"
            >
              {title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
