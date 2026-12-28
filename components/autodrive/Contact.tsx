"use client";

import { useState } from "react";
import Image from "next/image";
import { EMAIL, LOCATION, type Car } from "./data";
import { Lamp, LightSwitch } from "./Lamp";
import { button, container, display } from "./ui";
import styles from "./autodrive.module.css";

const LINK = "w-fit py-1 transition-colors hover:text-white";

const LAMPS = [
  { x: 44.5, y: 56.5, size: 20 },
  { x: 27.5, y: 57, size: 12 },
];

export function Contact({ car }: { car: Car }) {
  const [lit, setLit] = useState(false);
  const subject = encodeURIComponent(`Test drive: ${car.name}`);
  return (
    <section
      id="contact"
      className={`${styles.hero} ${styles.ending} relative flex flex-col justify-end overflow-hidden`}
    >
      {/* Two frames of the same shot: the garage goes dark again, until the switch is used. */}
      <div aria-hidden="true" data-lit={lit} className={styles.heroFrame}>
        <div className="absolute inset-0">
          <Image
            src="/images/autodrive/intro-poster.webp"
            alt=""
            fill
            sizes="(max-aspect-ratio: 1/1) 125vh, max(112vw, 200vh)"
            className="object-cover"
          />
          <Image
            src="/images/autodrive/hero-car.jpg"
            alt=""
            fill
            sizes="(max-aspect-ratio: 1/1) 125vh, max(112vw, 200vh)"
            className={`${styles.litLayer} object-cover`}
          />
          {LAMPS.map((lamp) => (
            <Lamp key={lamp.x} {...lamp} />
          ))}
        </div>
      </div>
      <div aria-hidden="true" className={`${styles.heroShade} absolute inset-0`} />
      <div className={`${container} relative flex flex-wrap items-end justify-between gap-x-16 gap-y-10 pb-16 lg:pb-14`}>
        <div>
          <h2 data-reveal="rise" className={`${display} max-w-[11em] text-white`}>
            The last switch is yours
          </h2>
          <p className="mt-5 max-w-[34em] text-lg leading-relaxed">
            Booking opens an email to the person who made this site. Ask about the car, or about
            the work.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}?subject=${subject}`} className={button.glass}>
              <span>
                Book the{" "}
                <span key={car.id} className={`${styles.swap} inline-block`}>
                  {car.name}
                </span>
              </span>
            </a>
            <LightSwitch lit={lit} label="Closing garage lights" onChange={setLit} />
          </div>
        </div>
        <address className="flex flex-col text-lg not-italic">
          <a href={`mailto:${EMAIL}`} className={LINK}>
            {EMAIL}
          </a>
          <span className="py-1 text-subtle">{LOCATION}</span>
        </address>
      </div>
    </section>
  );
}
