"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useScroll, useTransform } from "framer-motion";
import styles from "./autodrive.module.css";

const STATS = [
  { label: "Happy customers", value: 10, decimals: 0, suffix: "K+" },
  { label: "Average rating", value: 4.8, decimals: 1, suffix: "/5" },
  { label: "Years experience", value: 15, decimals: 0, suffix: "+" },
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
        duration: 1.4,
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
    <section id="about" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12 lg:py-[120px]">
      <div className="grid items-center gap-x-[72px] gap-y-10 lg:grid-cols-[1.35fr_1fr]">
        <div ref={frameRef}>
          <div data-reveal="door" className="relative aspect-[16/10] overflow-hidden rounded">
            <motion.div className={`${styles.parallax} absolute -inset-y-[8%] inset-x-0`} style={{ y }}>
              <Image
                src="/images/autodrive/interior.jpg"
                alt="Black leather cabin with red ambient lighting, city lights outside"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
        <div>
          <h2
            data-reveal="wide"
            className={`${styles.wide} mb-5 text-[clamp(2rem,3.5vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.02em]`}
          >
            More than just a dealership
          </h2>
          <p className="text-pretty text-[#ccd1d8]">
            At AutoDrive, we take the stress out of choosing your next car. Our specialists match
            you with the right vehicle, handle the paperwork and offer hassle-free financing that
            fits your budget.
          </p>
        </div>
      </div>
      <dl className="mt-16 grid gap-8 sm:grid-cols-3">
        {STATS.map(({ label, ...stat }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-[#b4bac3]">{label}</dt>
            <dd
              className={`${styles.wide} text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.1] tabular-nums`}
            >
              <CountUp {...stat} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
