import { Lightbulb, LightbulbOff } from "lucide-react";
import type { Lamp as LampSpot } from "./data";
import { button } from "./ui";
import styles from "./autodrive.module.css";

/** Glow over a headlight. Place it inside a frame with the photo's own proportions. */
export function Lamp({ x, y, size }: LampSpot) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.glow} absolute aspect-square -translate-x-1/2 -translate-y-1/2 mix-blend-screen`}
      style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` }}
    />
  );
}

/** The switch that runs through the page: opening, showroom and ending. */
export function LightSwitch({
  lit,
  label,
  onChange,
  className = "",
}: {
  lit: boolean;
  /** Full name for assistive tech, for example "Showroom lights". */
  label: string;
  onChange: (lit: boolean) => void;
  className?: string;
}) {
  const Icon = lit ? Lightbulb : LightbulbOff;
  return (
    <button
      type="button"
      aria-pressed={lit}
      aria-label={label}
      onClick={() => onChange(!lit)}
      className={`${button.glassSmall} max-sm:w-10 max-sm:rounded-full max-sm:px-0 ${className}`}
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
      <span className="max-sm:hidden">Lights {lit ? "off" : "on"}</span>
    </button>
  );
}
