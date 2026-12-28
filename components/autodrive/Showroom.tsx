"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Heart } from "lucide-react";
import { BRANDS, CARS, NO_FILTERS, PRICE_RANGES, TYPES, matches, type Car, type Filters } from "./data";
import { Odometer } from "./Odometer";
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
    <label className="flex flex-1 flex-col gap-1 text-sm text-[#b4bac3]">
      {label}
      <span className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full min-w-[136px] cursor-pointer appearance-none rounded border border-[#555b65] bg-[#16181d] pl-3 pr-9 text-base text-white transition-colors hover:border-white"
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
    <section id="inventory" className="mx-auto max-w-[1440px] px-5 pb-24 pt-20 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        <h2
          data-reveal="wide"
          className={`${styles.wide} text-[clamp(2.1rem,4.4vw,4rem)] font-bold leading-none tracking-[-0.02em]`}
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

      <p aria-live="polite" className="mb-4 mt-5 text-[#b4bac3]">
        {available.length === CARS.length
          ? `${CARS.length} cars in the showroom`
          : `Showing ${available.length} of ${CARS.length} cars`}
      </p>

      {available.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[380px] flex-col items-start justify-center gap-4"
        >
          <p className="text-3xl font-semibold">No cars match your search.</p>
          <p className="text-[#b4bac3]">Try another brand, type or price range.</p>
          <button
            type="button"
            onClick={() => setFilters(NO_FILTERS)}
            className="min-h-[52px] cursor-pointer rounded bg-[#d01823] px-6 font-semibold transition-[background-color,scale] hover:bg-[#b3121c] active:scale-[.97]"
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
                <span className={`${styles.laneName} text-lg font-semibold`}>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-start justify-between gap-x-12 gap-y-8">
            <div className="flex-[1_1_320px]">
              <h3
                key={car.id}
                className={`${styles.wide} ${styles.swap} mb-1.5 text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-tight`}
              >
                {car.name}
              </h3>
              <Odometer
                value={car.price}
                className="text-[clamp(2rem,3.8vw,3.4rem)] font-bold text-[#ff4650]"
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="group inline-flex min-h-[52px] items-center gap-3 rounded bg-[#d01823] px-5 font-semibold transition-[background-color,scale] hover:bg-[#b3121c] active:scale-[.97]"
                >
                  Book a test drive
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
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
                  className="inline-flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded border border-[#555b65] px-5 font-semibold transition-[border-color,scale] hover:border-white active:scale-[.97]"
                >
                  <motion.span
                    key={`${car.id}-${isSaved}`}
                    initial={isSaved ? { scale: 0.5 } : false}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  >
                    <Heart className={`h-5 w-5 ${isSaved ? "fill-[#ff4650] text-[#ff4650]" : ""}`} />
                  </motion.span>
                  {isSaved ? "Saved" : "Save"}
                </button>
              </div>
            </div>

            <dl key={car.id} className="grid flex-[1_1_520px] gap-x-9 sm:grid-cols-2">
              {car.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className="flex justify-between gap-4 border-b border-[#2d3138] py-3"
                >
                  <dt className="text-[#b4bac3]">{spec.label}</dt>
                  <dd
                    className={`${styles.swap} text-right font-semibold`}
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
