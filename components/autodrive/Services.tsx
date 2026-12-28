import Image from "next/image";
import { BadgeCheck, CalendarCheck, Headset, Wallet } from "lucide-react";
import { container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

const FEATURES = [
  { label: "Verified dealers", Icon: BadgeCheck },
  { label: "Expert support", Icon: Headset },
  { label: "Easy financing", Icon: Wallet },
  { label: "Test drive available", Icon: CalendarCheck },
];

export function Services() {
  return (
    <section id="services" className="relative flex min-h-[660px] items-end overflow-hidden">
      <Image
        data-reveal="ignite"
        src="/images/autodrive/taillight.jpg"
        alt="Red tail light on a black car, wet with rain"
        fill
        sizes="100vw"
        className="object-cover object-[30%_50%]"
      />
      <div aria-hidden="true" className={`${styles.shade} absolute inset-0`} />
      <div className={`${container} relative pb-12 pt-[280px]`}>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 data-reveal="wide" className={`${styles.wide} ${sectionHeading}`}>
            Your trusted
            <br />
            car dealer
          </h2>
          <p className="max-w-[34em] text-pretty">
            We are committed to providing the best cars and services to keep our customers
            satisfied, with expert guidance and a smooth buying experience from start to finish.
          </p>
        </div>
        {/* One container with hairlines: the 1px gaps show the border colour. */}
        <ul className="mt-8 grid gap-px overflow-hidden rounded-large border border-line bg-line font-medium sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ label, Icon }, i) => (
            <li
              key={label}
              data-reveal="wipe"
              data-reveal-order={i}
              className="flex items-center gap-3 bg-surface-raised p-4"
            >
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-icon-brand" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
