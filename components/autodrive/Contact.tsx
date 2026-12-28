import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import type { Car } from "./data";
import { button, buttonArrow, card, container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

const EMAIL = "hello@autodrive.ph";
const ROW = "flex min-h-14 items-center gap-3 px-4 py-3 sm:px-6";
const ICON = "h-5 w-5 shrink-0 text-icon-brand";

export function Contact({ car }: { car: Car }) {
  const subject = encodeURIComponent(`Test drive: ${car.name}`);
  return (
    <section id="contact" className="bg-brand-subtlest">
      <div className={`${container} grid items-center gap-x-16 gap-y-8 py-20 lg:grid-cols-[1.5fr_1fr]`}>
        <div>
          <h2 data-reveal="wide" className={`${styles.wide} ${sectionHeading} mb-3`}>
            Ready to find your dream car?
          </h2>
          <p className="max-w-[34em]">
            Talk to our team today and book a test drive at our Makati showroom.
          </p>
          <a href={`mailto:${EMAIL}?subject=${subject}`} className={`${button.primary} mt-6`}>
            <span>
              Book the{" "}
              <span key={car.id} className={`${styles.swap} inline-block`}>
                {car.name}
              </span>
            </span>
            <ArrowRight aria-hidden="true" className={buttonArrow} />
          </a>
        </div>
        <address className={`${card} flex flex-col divide-y divide-line overflow-hidden font-medium not-italic`}>
          <a href="tel:+639171234567" className={`${ROW} -outline-offset-2 transition-colors hover:bg-surface-raised-hovered`}>
            <Phone aria-hidden="true" className={ICON} />
            +63 917 123 4567
          </a>
          <a href={`mailto:${EMAIL}`} className={`${ROW} -outline-offset-2 transition-colors hover:bg-surface-raised-hovered`}>
            <Mail aria-hidden="true" className={ICON} />
            {EMAIL}
          </a>
          <span className={ROW}>
            <MapPin aria-hidden="true" className={ICON} />
            Makati, Philippines
          </span>
        </address>
      </div>
    </section>
  );
}
