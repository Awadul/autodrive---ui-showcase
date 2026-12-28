import { useSyncExternalStore } from "react";

const KEY = "autodrive-saved";
const listeners = new Set<() => void>();
/** Used when the browser refuses storage, so saving still works for this visit. */
let memory = "[]";

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function parse(text: string): string[] {
  try {
    const ids: unknown = JSON.parse(text);
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function toggle(id: string) {
  const ids = parse(read());
  memory = JSON.stringify(ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id]);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** Saved car ids, kept between visits on this device. */
export function useSavedCars() {
  const text = useSyncExternalStore(subscribe, read, () => "[]");
  return { saved: parse(text), toggle };
}
