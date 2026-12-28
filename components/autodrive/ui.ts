/** Shared component styles, so every control and heading follows one recipe. */

const BUTTON =
  "group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-medium px-4 text-base font-medium transition-[background-color,scale] active:scale-[.98]";

export const button = {
  /** One per section. */
  primary: `${BUTTON} bg-brand-bold text-on-brand hover:bg-brand-bold-hovered active:bg-brand-bold-pressed`,
  default: `${BUTTON} border border-line bg-neutral text-default hover:bg-neutral-hovered active:bg-neutral-pressed`,
  /** For use over photographs, where a transparent fill would lose contrast. */
  onPhoto: `${BUTTON} border border-line bg-surface-raised text-default hover:bg-surface-raised-hovered`,
  subtle: `${BUTTON} text-subtle hover:bg-neutral hover:text-default active:bg-neutral-hovered`,
};

export const buttonArrow = "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1";

export const sectionHeading =
  "text-[clamp(1.75rem,3.2vw,2.75rem)] font-[653] leading-[1.1] tracking-[-0.015em]";

export const card = "rounded-large border border-line bg-surface-raised";

export const container = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12";
