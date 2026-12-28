"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import {
  BRANDS,
  CARS,
  NO_FILTERS,
  PRICE_RANGES,
  TYPES,
  formatPrice,
  matches,
  type Car,
  type Filters,
} from "./data";
import { Lamp, LightSwitch } from "./Lamp";
import { Odometer } from "./Odometer";
import { useSavedCars } from "./savedCars";
import { button, container, sectionHeading } from "./ui";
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
    <label className="relative max-sm:flex-auto">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full [field-sizing:content] cursor-pointer appearance-none rounded-xlarge bg-surface-raised pl-2.5 pr-7 text-sm sm:pl-4 sm:pr-9 text-default transition-colors hover:bg-surface-raised-hovered"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-1/2 sm:right-3 h-4 w-4 -translate-y-1/2 text-icon-subtle"
      />
    </label>
  );
}

export function Showroom({ car, onSelect }: { car: Car; onSelect: (car: Car) => void }) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const { saved, toggle } = useSavedCars();
  const [lit, setLit] = useState(true);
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
    <section id="inventory" className={`${container} pb-28 pt-28 lg:pb-40 lg:pt-36`}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 data-reveal="rise" className={sectionHeading}>
          Pick a car to light up
        </h2>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          {isFiltered && available.length > 0 && (
            <button
              type="button"
              onClick={() => setFilters(NO_FILTERS)}
              className={`${button.text} mr-3 max-sm:order-last`}
            >
              Clear filters
            </button>
          )}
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
      <p aria-live="polite" className="sr-only">
        {`Showing ${available.length} of ${CARS.length} cars`}
      </p>

      {available.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex min-h-[420px] flex-col items-start justify-center gap-2"
        >
          <h3 className="text-2xl">No cars match your search</h3>
          <p className="mb-5 text-subtle">Try another brand, type or price range.</p>
          <button type="button" onClick={() => setFilters(NO_FILTERS)} className={button.glass}>
            Show all cars
          </button>
        </motion.div>
      ) : (
        <>
          <div
            className="relative mt-8 aspect-[4/5] overflow-hidden rounded-xxlarge bg-surface-raised sm:aspect-[16/10] lg:mt-12 lg:aspect-[2/1]"
          >
            <div
              data-reveal="strike"
              data-lit={lit}
              className={`${styles.stage} absolute inset-0`}
            >
              {CARS.map((item) => (
                <div
                  key={item.id}
                  aria-hidden={item.id !== car.id}
                  data-active={item.id === car.id}
                  className={`${styles.shot} ${styles.cover}`}
                  style={{ "--ratio": 5 / 3, "--focus": item.focus } as CSSProperties}
                >
                  <Image
                    src={item.image}
                    alt={item.id === car.id ? item.name : ""}
                    fill
                    sizes="(max-width: 640px) 192vw, (max-width: 1600px) 94vw, 1472px"
                    className={`${styles.graded} object-cover`}
                  />
                  {item.lamps.map((lamp) => (
                    <Lamp key={lamp.x} {...lamp} />
                  ))}
                </div>
              ))}
            </div>
            <div aria-hidden="true" className={`${styles.stageShade} absolute inset-0`} />
            <div
              key={car.id}
              className={`${styles.swap} absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-10 gap-y-1 p-5 text-white sm:p-8 lg:p-10`}
            >
              <h3 className="text-[clamp(2rem,4.4vw,4rem)] leading-[1.1]">{car.name}</h3>
              <Odometer value={car.price} className="text-[clamp(1.25rem,2vw,1.75rem)] lg:pb-2" />
            </div>
            <LightSwitch
              lit={lit}
              label={`${car.name} lights`}
              onChange={setLit}
              className="absolute right-4 top-4 sm:right-6 sm:top-6"
            />
          </div>

          <div className="-mx-5 mt-4 flex snap-x gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:px-0">
            {available.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === car.id}
                onClick={() => {
                  setLit(true);
                  onSelect(item);
                }}
                className="group w-[42vw] shrink-0 cursor-pointer snap-start scroll-ml-5 rounded-xlarge text-left text-sm leading-5 sm:w-auto"
              >
                <span className="relative block aspect-[16/10] overflow-hidden rounded-xlarge bg-surface-raised">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 42vw, 24vw"
                    className="object-cover opacity-50 transition-opacity duration-500 group-hover:opacity-80 group-aria-pressed:opacity-100"
                    style={{ objectPosition: `${item.focus * 100}% 50%` }}
                  />
                </span>
                <span className="mt-3 block text-subtle transition-colors group-hover:text-default group-aria-pressed:text-default sm:text-base">
                  {item.name}
                </span>
                <span className="block text-subtlest">{formatPrice(item.price)}</span>
              </button>
            ))}
          </div>

          <div className="mt-14 grid gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-[1fr_auto] lg:items-end">
            <dl key={car.id} className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
              {car.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={styles.swap}
                  style={{ "--i": i } as CSSProperties}
                >
                  <dt className="text-sm text-subtle">{spec.label}</dt>
                  <dd className="mt-1 text-lg leading-snug sm:text-[22px]">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-center gap-6">
              <a href="#contact" className={button.solid}>
                Book a test drive
              </a>
              <button
                type="button"
                aria-pressed={isSaved}
                aria-label={`Save ${car.name}`}
                onClick={() => toggle(car.id)}
                className={`${button.text} text-base`}
              >
                <Heart
                  aria-hidden="true"
                  className={`h-4 w-4 transition-colors ${isSaved ? "fill-icon-brand text-icon-brand" : ""}`}
                />
                {isSaved ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
