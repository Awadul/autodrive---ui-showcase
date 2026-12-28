import Image from "next/image";
import styles from "./autodrive.module.css";

const FEATURES = ["Verified dealers", "Expert support", "Easy financing", "Test drive available"];

export function Services() {
  return (
    <section id="services" className="relative flex min-h-[700px] items-end overflow-hidden">
      <Image
        data-reveal="ignite"
        src="/images/autodrive/taillight.jpg"
        alt="Red tail light on a black car, wet with rain"
        fill
        sizes="100vw"
        className="object-cover object-[30%_50%]"
      />
      <div aria-hidden="true" className={`${styles.shade} absolute inset-0`} />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-[300px] lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2
            data-reveal="wide"
            className={`${styles.wide} text-[clamp(2.1rem,4.4vw,4rem)] font-bold leading-none tracking-[-0.02em]`}
          >
            Your trusted
            <br />
            car dealer
          </h2>
          <p className="max-w-[31em] text-pretty">
            We are committed to providing the best cars and services to keep our customers
            satisfied, with expert guidance and a smooth buying experience from start to finish.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-8 text-xl font-semibold sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <li
              key={feature}
              data-reveal="wipe"
              data-reveal-order={i}
              className="border-t-[3px] border-[#ff2f3b] py-4"
            >
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
