export const SEEN_KEY = "autodrive-intro";

/**
 * Runs before first paint (see app/layout.tsx) and decides whether the opening
 * film plays: once per tab, never for links to a section or reduced motion.
 *
 *   <html data-intro="play">  film covers the page, hero entrance is held
 *   <html data-intro="done">  film finished or skipped
 *   (absent)                  no film
 *
 * The timeout is a last resort so the page can never stay covered.
 */
export const INTRO_GATE = `try{if(!sessionStorage.getItem("${SEEN_KEY}")&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement.dataset;d.intro="play";setTimeout(function(){d.intro="done"},15000)}}catch(e){}`;
