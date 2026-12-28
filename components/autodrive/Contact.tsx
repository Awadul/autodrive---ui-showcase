import Image from "next/image";
import { EMAIL, PHONE, type Car } from "./data";
import { button, container, display } from "./ui";
import styles from "./autodrive.module.css";

const LINK = "w-fit py-1 transition-colors hover:text-white";

export function Contact({ car }: { car: Car }) {
  const subject = encodeURIComponent(`Test drive: ${car.name}`);
  return (
    <section
      id="contact"
      className="relative flex min-h-[max(92svh,620px)] flex-col justify-end overflow-hidden"
    >
      {/* The opening film's first frame: the garage with the lights off again. */}
      <Image
        src="/images/autodrive/intro-poster.webp"
        alt=""
        fill
        sizes="(max-aspect-ratio: 16/9) 164vh, 100vw"
        className="object-cover object-[45%_50%]"
      />
      <div aria-hidden="true" className={`${styles.closing} absolute inset-0`} />
      <div className={`${container} relative flex flex-wrap items-end justify-between gap-x-16 gap-y-10 pb-16 pt-32 lg:pb-24`}>
        <div>
          <h2 data-reveal="rise" className={`${display} max-w-[11em] text-white`}>
            Ready to find your dream car?
          </h2>
          <p className="mt-5 max-w-[34em] text-lg leading-relaxed">
            Talk to our team today and book a test drive at our Makati showroom.
          </p>
          <a href={`mailto:${EMAIL}?subject=${subject}`} className={`${button.glass} mt-8`}>
            <span>
              Book the{" "}
              <span key={car.id} className={`${styles.swap} inline-block`}>
                {car.name}
              </span>
            </span>
          </a>
        </div>
        <address className="flex flex-col text-lg not-italic">
          <a href={PHONE.href} className={LINK}>
            {PHONE.label}
          </a>
          <a href={`mailto:${EMAIL}`} className={LINK}>
            {EMAIL}
          </a>
          <span className="py-1 text-subtle">Makati, Philippines</span>
        </address>
      </div>
    </section>
  );
}
