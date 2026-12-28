"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useScroll, useTransform } from "framer-motion";
import { container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

/** Measured on this site, not marketing claims. */
const STATS = [
  { label: "Cars to light up", value: 4, decimals: 0, suffix: "" },
  // Largest image on a simulated slow 4G phone, production build.
  { label: "To show the car on a slow phone, in testing", value: 1.2, decimals: 1, suffix: "s" },
  { label: "Screen widths tested", value: 5, decimals: 0, suffix: "" },
];

function CountUp({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = value.toFixed(decimals) + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    let controls: { stop: () => void } | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      controls = animate(0, value, {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          el.textContent = latest.toFixed(decimals) + suffix;
        },
      });
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      controls?.stop();
      el.textContent = final;
    };
  }, [value, decimals, suffix, final]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </>
  );
}

export function About() {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section id="about" className={`${container} pb-28 pt-20 lg:pb-36 lg:pt-28`}>
      <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.6fr_1fr]">
        <div ref={frameRef} className="relative aspect-[4/3] overflow-hidden rounded-xxlarge lg:aspect-[16/10]">
          <motion.div className={`${styles.parallax} absolute -inset-y-[8%] inset-x-0`} style={{ y }}>
            <Image
              data-reveal="settle"
              src="/images/autodrive/interior.jpg"
              alt="Black leather cabin with red ambient lighting, city lights outside"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        <div className="lg:pb-4">
          <h2 data-reveal="rise" className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-balance">
            The website is the product
          </h2>
          <p data-reveal="rise" className="mt-5 max-w-[34em] text-pretty text-lg leading-relaxed text-subtle">
            AutoDrive is a proof of work, not a real dealership. The cars, prices and
            specifications are samples. The design, the motion and the code are what is on show.
          </p>
        </div>
      </div>
      <dl className="mt-20 grid grid-cols-3 gap-x-4 sm:gap-x-8 lg:mt-28">
        {STATS.map(({ label, ...stat }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-sm leading-snug text-subtle sm:text-base">{label}</dt>
            <dd className={`${sectionHeading} tabular-nums`}>
              <CountUp {...stat} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
