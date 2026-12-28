export const SEEN_KEY = "autodrive-intro";

/** A film that has not started by now is skipped. Decided here rather than in
    Intro.tsx because on a slow phone that code may not have loaded yet. */
const START_BY_MS = 2500;
const POSTER = "/images/autodrive/intro-poster.webp";

/**
 * Runs before first paint (see app/layout.tsx) and decides whether the opening
 * film plays: once per tab, never for links to a section or reduced motion.
 *
 *   <html data-intro="play">  film covers the page, hero entrance is held
 *   <html data-intro="done">  film finished or skipped
 *   (absent)                  no film
 *
 * The film's first frame is fetched early so the screen is never plain black.
 * The last timeout is a last resort so the page can never stay covered.
 */
export const INTRO_GATE = `try{if(!sessionStorage.getItem("${SEEN_KEY}")&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement.dataset;d.intro="play";var l=document.createElement("link");l.rel="preload";l.as="image";l.href="${POSTER}";l.fetchPriority="high";document.head.append(l);setTimeout(function(){var v=document.querySelector("video");if(!v||!v.currentTime)d.intro="done"},${START_BY_MS});setTimeout(function(){d.intro="done"},15000)}}catch(e){}`;
