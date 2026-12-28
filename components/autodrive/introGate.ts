export const SEEN_KEY = "autodrive-intro";

/**
 * Runs before first paint (see app/layout.tsx) so returning visitors never see
 * a flash of the scene. It plays once per tab, and not for links to a section.
 */
export const INTRO_GATE = `try{if(sessionStorage.getItem("${SEEN_KEY}")||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="off"}catch(e){}`;
