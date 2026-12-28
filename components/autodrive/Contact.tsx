import { ArrowRight } from "lucide-react";
import type { Car } from "./data";
import styles from "./autodrive.module.css";

const EMAIL = "hello@autodrive.ph";

export function Contact({ car }: { car: Car }) {
  const subject = encodeURIComponent(`Test drive: ${car.name}`);
  return (
    <section id="contact" className="bg-[#c4151f] text-white">
      <div className="mx-auto grid max-w-[1440px] items-end gap-x-16 gap-y-10 px-5 py-[88px] lg:grid-cols-[1.5fr_1fr] lg:px-12">
        <div>
          <h2
            data-reveal="wide"
            className={`${styles.wide} mb-5 text-[clamp(2.2rem,5.2vw,5rem)] font-[750] leading-none tracking-[-0.025em]`}
          >
            Ready to find your dream car?
          </h2>
          <p className="max-w-[30em] text-[19px]">
            Talk to our team today and book a test drive at our Makati showroom.
          </p>
          <a
            href={`mailto:${EMAIL}?subject=${subject}`}
            className="group mt-7 inline-flex min-h-14 items-center gap-3 rounded bg-[#0e1013] px-6 font-semibold transition-[background-color,scale] hover:bg-black active:scale-[.97]"
          >
            <span>
              Book the{" "}
              <span key={car.id} className={`${styles.swap} inline-block`}>
                {car.name}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </a>
        </div>
        <address className="flex flex-col text-[21px] font-semibold not-italic">
          <a
            href="tel:+639171234567"
            className="border-b border-white/55 py-4 transition-[padding,border-color] duration-300 hover:border-white hover:pl-3"
          >
            +63 917 123 4567
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="border-b border-white/55 py-4 transition-[padding,border-color] duration-300 hover:border-white hover:pl-3"
          >
            {EMAIL}
          </a>
          <span className="py-4">Makati, Philippines</span>
        </address>
      </div>
    </section>
  );
}
