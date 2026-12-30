import Image from "next/image";
import { container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

const FEATURES = ["Prices up front", "Full specifications", "Cars you can save", "Test drive by email"];

export function Services() {
  return (
    <section
      id="services"
      className={`${styles.afterBeam} relative z-[1] flex min-h-[max(100svh,640px)] flex-col justify-end overflow-hidden bg-surface-sunken`}
    >
      <Image
        data-reveal="ignite"
        src="/images/autodrive/taillight.jpg"
        alt="Red tail light on a black car, wet with rain"
        fill
        sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
        className="object-cover object-[30%_50%]"
      />
      <div aria-hidden="true" className={`${styles.shade} absolute inset-0`} />
      <div className={`${container} relative pb-14 pt-[40svh] lg:pb-20`}>
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
          <h2 data-reveal="rise" className={`${sectionHeading} text-white`}>
            Less sales talk, more car
          </h2>
          <p data-reveal="rise" className="max-w-[36em] text-pretty text-lg leading-relaxed lg:justify-self-end">
            Choose a car, see its price and details, and book a drive. There is no form to fill in
            and no call to wait for.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 text-lg leading-snug lg:mt-16 lg:grid-cols-4">
          {FEATURES.map((label, i) => (
            <li
              key={label}
              data-reveal="rise"
              data-reveal-order={i}
              className="border-t border-white/25 pt-4"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
