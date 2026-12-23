// The way to the unit „Fehlerfortpflanzung“ (interapt-fehler-module, /fehler/ on the server). The same file in every module
// that links to it. It always opens in a new tab: the module stays open where the student left it.

/** /fehler/ beside this module on the server; locally the unit's own ng serve (port 4206) */
export function errorUnitUrl(): string {
    if (typeof window === 'undefined') return '../fehler/';     // prerendered: relative to the base href, the same address
    return window.location.hostname === 'localhost' ? 'http://localhost:4206/' : new URL('../fehler/', document.baseURI).href;
}

/** Call it directly in the click handler, or a pop-up blocker stops it. noopener also keeps the new tab from starting
    with a copy of this module's sessionStorage (dev mode, simulation gates). */
export function openErrorUnit(): void {
    window.open(errorUnitUrl(), '_blank', 'noopener');
}
