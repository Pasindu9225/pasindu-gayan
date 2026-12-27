// Runs before the page paints: the opening shows only on the first visit of a session.
export const bootScript = `try{if(!sessionStorage.booted&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.boot="on"}catch(e){}`;
