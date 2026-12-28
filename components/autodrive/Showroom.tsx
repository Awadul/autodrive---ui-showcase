"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Heart } from "lucide-react";
import { BRANDS, CARS, NO_FILTERS, PRICE_RANGES, TYPES, matches, type Car, type Filters } from "./data";
import { Odometer } from "./Odometer";
import { button, buttonArrow, card, container, sectionHeading } from "./ui";
import styles from "./autodrive.module.css";

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-xs font-medium text-subtle">
      {label}
      <span className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full min-w-[136px] cursor-pointer appearance-none rounded-medium border border-line-input bg-input pl-3 pr-9 text-base font-normal text-default transition-colors hover:bg-input-hovered"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2"
        />
      </span>
    </label>
  );
}

export function Showroom({ car, onSelect }: { car: Car; onSelect: (car: Car) => void }) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [saved, setSaved] = useState<string[]>([]);
  const available = CARS.filter((item) => matches(item, filters));
  const isFiltered = Object.values(filters).join() !== Object.values(NO_FILTERS).join();
  const isSaved = saved.includes(car.id);

  function applyFilters(patch: Partial<Filters>) {
    const next = { ...filters, ...patch };
    setFilters(next);
    // Keep the visitor's car when it still matches; otherwise open the first that does.
    if (matches(car, next)) return;
    const first = CARS.find((item) => matches(item, next));
    if (first) onSelect(first);
  }

  return (
    <section id="inventory" className={`${container} py-20`}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2
          data-reveal="wide"
          className={`${styles.wide} ${sectionHeading}`}
        >
          Featured cars
        </h2>
        <div className="flex w-full flex-wrap gap-3 md:w-auto">
          <FilterSelect
            label="Brand"
            value={filters.brand}
            options={BRANDS}
            onChange={(brand) => applyFilters({ brand })}
          />
          <FilterSelect
            label="Car type"
            value={filters.type}
            options={TYPES}
            onChange={(type) => applyFilters({ type })}
          />
          <FilterSelect
            label="Price range"
            value={filters.price}
            options={PRICE_RANGES}
            onChange={(price) => applyFilters({ price })}
          />
        </div>
      </div>

      <div className="mb-3 mt-4 flex min-h-11 items-center gap-2 text-sm text-subtle">
        <p aria-live="polite">
          {available.length === CARS.length
            ? `${CARS.length} cars in the showroom`
            : `Showing ${available.length} of ${CARS.length} cars`}
        </p>
        {isFiltered && available.length > 0 && (
          <button type="button" onClick={() => setFilters(NO_FILTERS)} className={`${button.subtle} text-sm`}>
            Clear filters
          </button>
        )}
      </div>

      {available.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${card} flex min-h-[380px] flex-col items-center justify-center gap-2 p-6 text-center`}
        >
          <h3 className="text-xl font-[653]">No cars match your search</h3>
          <p className="mb-4 text-subtle">Try another brand, type or price range.</p>
          <button
            type="button"
            onClick={() => setFilters(NO_FILTERS)}
            className={button.primary}
          >
            Show all cars
          </button>
        </motion.div>
      ) : (
        <>
          <div className={styles.lanes} data-reveal="drop">
            {CARS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.lane}
                aria-pressed={item.id === car.id}
                aria-label={item.name}
                disabled={!available.includes(item)}
                onClick={() => onSelect(item)}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, 1000px"
                  className="object-cover"
                  style={{ objectPosition: item.focus }}
                />
                <span className={`${styles.laneName} text-base font-medium text-white`}>{item.name}</span>
              </button>
            ))}
          </div>

          <div className={`${card} mt-3 flex flex-wrap items-start justify-between gap-x-12 gap-y-6 p-4 sm:p-6`}>
            <div className="flex-[1_1_320px]">
              <ul className="mb-3 flex gap-2 text-xs font-medium">
                {[car.brand, car.type].map((tag) => (
                  <li key={tag} className="rounded-small bg-neutral px-2 py-1 text-subtle">
                    {tag}
                  </li>
                ))}
              </ul>
              <h3
                key={car.id}
                className={`${styles.wide} ${styles.swap} mb-1 text-2xl font-[653] leading-tight`}
              >
                {car.name}
              </h3>
              <Odometer
                value={car.price}
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-[653]"
              />
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="#contact"
                  className={button.primary}
                >
                  Book a test drive
                  <ArrowRight className={buttonArrow} />
                </a>
                <button
                  type="button"
                  aria-pressed={isSaved}
                  aria-label={`Save ${car.name}`}
                  onClick={() =>
                    setSaved((ids) =>
                      ids.includes(car.id) ? ids.filter((id) => id !== car.id) : [...ids, car.id]
                    )
                  }
                  className={button.default}
                >
                  <motion.span
                    key={`${car.id}-${isSaved}`}
                    initial={isSaved ? { scale: 0.5 } : false}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  >
                    <Heart className={`h-4 w-4 ${isSaved ? "fill-icon-brand text-icon-brand" : ""}`} />
                  </motion.span>
                  {isSaved ? "Saved" : "Save"}
                </button>
              </div>
            </div>

            <dl key={car.id} className="grid flex-[1_1_520px] gap-x-8 text-sm sm:grid-cols-2">
              {car.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className="flex justify-between gap-4 border-b border-line py-3"
                >
                  <dt className="text-subtle">{spec.label}</dt>
                  <dd
                    className={`${styles.swap} text-right font-medium`}
                    style={{ "--i": i } as CSSProperties}
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      )}
    </section>
  );
}
