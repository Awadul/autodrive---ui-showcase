import type { CSSProperties } from "react";
import { formatPrice } from "./data";
import styles from "./autodrive.module.css";

const COLUMN = "0\n1\n2\n3\n4\n5\n6\n7\n8\n9";

/** A price whose digits roll into place. Assistive tech reads a single price. */
export function Odometer({ value, className = "" }: { value: number; className?: string }) {
  const text = formatPrice(value);
  return (
    <p className={`flex leading-[1.1] tabular-nums ${className}`}>
      <span className="sr-only">{text}</span>
      {[...text].map((char, i) => {
        const isDigit = char >= "0" && char <= "9";
        return (
          // Keyed from the right so each place value keeps its column.
          <span key={text.length - i} aria-hidden="true" className={styles.digit}>
            <span
              style={
                isDigit
                  ? ({
                      transform: `translateY(${-1.1 * Number(char)}em)`,
                      "--roll": `${0.65 + i * 0.06}s`,
                    } as CSSProperties)
                  : undefined
              }
            >
              {isDigit ? COLUMN : char}
            </span>
          </span>
        );
      })}
    </p>
  );
}
