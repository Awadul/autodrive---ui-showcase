import Image from "next/image";
import { container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

const FEATURES = ["Verified dealers", "Expert support", "Easy financing", "Test drive available"];

export function Services() {
  return (
    <section
      id="services"
      className="relative flex min-h-[max(100svh,640px)] flex-col justify-end overflow-hidden"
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
            Your trusted car dealer
          </h2>
          <p data-reveal="rise" className="max-w-[36em] text-pretty text-lg leading-relaxed lg:justify-self-end">
            We are committed to providing the best cars and services to keep our customers
            satisfied, with expert guidance and a smooth buying experience from start to finish.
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
