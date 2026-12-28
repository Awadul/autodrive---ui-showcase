/**
 * Shared component styles. The rules behind them:
 * - type stays at its natural width and regular weight; size makes the hierarchy
 * - a button is only as wide as its label
 * - most buttons are frosted glass; one solid button on the page, for booking
 * - red marks a state (lights on, saved, current), never a surface
 */

const BUTTON =
  "inline-flex w-fit cursor-pointer items-center justify-center gap-2.5 rounded-xlarge transition-colors duration-200";

export const button = {
  solid: `${BUTTON} h-12 bg-inverse px-6 text-base text-on-inverse hover:bg-inverse-hovered`,
  glass: `${BUTTON} h-12 bg-glass px-6 text-base text-white backdrop-blur-2xl hover:bg-glass-hovered`,
  /** For places where the button should stay in the background. */
  glassSmall: `${BUTTON} h-10 bg-glass px-4 text-sm text-white backdrop-blur-2xl hover:bg-glass-hovered`,
  text: "inline-flex min-h-10 w-fit cursor-pointer items-center gap-2 text-sm text-subtle transition-colors duration-200 hover:text-default",
};

export const display = "text-[clamp(2.375rem,1.75rem+2.75vw,4.75rem)] leading-[1.08] text-balance";

export const sectionHeading = "text-[clamp(2.125rem,1.4rem+2.85vw,4rem)] leading-[1.1] text-balance";

export const container = "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-16";
