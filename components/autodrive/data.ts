/** A headlight: centre and glow width, as percentages of the photo. */
export interface Lamp {
  x: number;
  y: number;
  size: number;
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  type: string;
  price: number;
  image: string;
  /** Horizontal focus, 0 to 1, when the photo is cropped. */
  focus: number;
  lamps: Lamp[];
  specs: { label: string; value: string }[];
  /** The photo's licence requires naming the photographer. */
  credit: { by: string; source: string; licence: string; licenceUrl: string };
}

const BY_SA_4 = {
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};
const BY_SA_3_DE = {
  licence: "CC BY-SA 3.0 DE",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
};

function specs(
  year: string,
  fuel: string,
  mileage: string,
  engine: string,
  gearbox: string,
  drive: string,
  seats: string
) {
  return [
    { label: "Year", value: year },
    { label: "Fuel", value: fuel },
    { label: "Mileage", value: mileage },
    { label: "Engine", value: engine },
    { label: "Gearbox", value: gearbox },
    { label: "Drive", value: `${drive}, ${seats}` },
  ];
}

export const CARS: Car[] = [
  {
    id: "bmw-5-series",
    name: "BMW 5 Series",
    brand: "BMW",
    type: "Sedan",
    price: 4500000,
    image: "/images/autodrive/bmw-5-series.jpg",
    focus: 0.48,
    lamps: [{ x: 43, y: 56, size: 24 }, { x: 7.5, y: 50, size: 12 }],
    specs: specs("2022", "Diesel", "45K km", "2.0L TwinPower Turbo", "8-Speed Automatic", "RWD", "5 seats"),
    credit: {
      by: "Vauxford",
      source: "https://commons.wikimedia.org/wiki/File:2020_BMW_530d_M_Sport_facelift.jpg",
      ...BY_SA_4,
    },
  },
  {
    id: "mercedes-c-class",
    name: "Mercedes C-Class",
    brand: "Mercedes-Benz",
    type: "Sedan",
    price: 4200000,
    image: "/images/autodrive/mercedes-c-class.jpg",
    focus: 0.48,
    lamps: [{ x: 39.5, y: 54.5, size: 24 }, { x: 7.5, y: 49, size: 12 }],
    specs: specs("2021", "Gasoline", "38K km", "2.0L Turbo Inline-4", "9G-Tronic Automatic", "RWD", "5 seats"),
    credit: {
      by: "M 93",
      source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_C_300_d_AMG_Line_(W_206)_%E2%80%93_f_10032024.jpg",
      ...BY_SA_3_DE,
    },
  },
  {
    id: "toyota-corolla",
    name: "Toyota Corolla",
    brand: "Toyota",
    type: "Sedan",
    price: 1800000,
    image: "/images/autodrive/toyota-corolla.jpg",
    focus: 0.44,
    lamps: [{ x: 44, y: 47.5, size: 24 }, { x: 9, y: 47, size: 12 }],
    specs: specs("2023", "Gasoline", "22K km", "1.8L Naturally Aspirated", "CVT Automatic", "FWD", "5 seats"),
    credit: {
      by: "Gold Pony",
      source: "https://commons.wikimedia.org/wiki/File:2021_Toyota_Corolla_SE_front_view_(United_States).jpg",
      ...BY_SA_4,
    },
  },
  {
    id: "range-rover-evoque",
    name: "Range Rover Evoque",
    brand: "Land Rover",
    type: "SUV",
    price: 5800000,
    image: "/images/autodrive/range-rover-evoque.jpg",
    focus: 0.48,
    lamps: [{ x: 31, y: 45.5, size: 24 }, { x: 6, y: 42, size: 12 }],
    specs: specs("2021", "Diesel", "42K km", "2.0L Ingenium Turbo", "9-Speed Automatic", "AWD", "5 seats"),
    credit: {
      by: "M 93",
      source: "https://commons.wikimedia.org/wiki/File:Land_Rover_Range_Rover_Evoque_R_Dynamic_(II)_%E2%80%93_f_13072025.jpg",
      ...BY_SA_3_DE,
    },
  },
];

export const ALL_BRANDS = "All brands";
export const ALL_TYPES = "All types";
export const ANY_PRICE = "Any price";

export const BRANDS = [ALL_BRANDS, ...new Set(CARS.map((car) => car.brand))];
export const TYPES = [ALL_TYPES, ...new Set(CARS.map((car) => car.type))];
export const PRICE_RANGES = [ANY_PRICE, "Under ₱2M", "₱2M – ₱5M", "Above ₱5M"];

export interface Filters {
  brand: string;
  type: string;
  price: string;
}

export const NO_FILTERS: Filters = { brand: ALL_BRANDS, type: ALL_TYPES, price: ANY_PRICE };

function inPriceRange(price: number, range: string) {
  if (range === "Under ₱2M") return price < 2000000;
  if (range === "₱2M – ₱5M") return price >= 2000000 && price <= 5000000;
  if (range === "Above ₱5M") return price > 5000000;
  return true;
}

export function matches(car: Car, filters: Filters) {
  return (
    (filters.brand === ALL_BRANDS || car.brand === filters.brand) &&
    (filters.type === ALL_TYPES || car.type === filters.type) &&
    inPriceRange(car.price, filters.price)
  );
}

export function formatPrice(price: number) {
  return `₱${price.toLocaleString("en-US")}`;
}

export const EMAIL = "awaisabdullahm@gmail.com";
export const LOCATION = "Islamabad, Pakistan";
export const AUTHOR = { name: "Muhammad Awais Abdullah (Awadul)", url: "https://github.com/Awadul" };

export const SECTIONS = [
  { id: "inventory", label: "Inventory" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "making", label: "Making of" },
  { id: "contact", label: "Contact" },
];

/** Every statement here is true of this site. Keep it that way when the site changes. */
export const MAKING = [
  {
    title: "The idea",
    text: "One light switch runs through the page. It wakes the garage at the start, lights each car as you choose it, and is waiting for you at the end.",
  },
  {
    title: "The film",
    text: "The opening is an AI-generated clip in which the car parks exactly where the page’s own photo has it. You can skip it. The website tour mixes more AI clips of the car with recordings of the real pages.",
  },
  {
    title: "The testing",
    text: "Every section was checked from a small phone to a very wide monitor, by keyboard alone, and with motion turned off.",
  },
];
