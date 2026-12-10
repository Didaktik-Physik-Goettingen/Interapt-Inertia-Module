// The learning units after which the mental-effort pop-up asks (design_notes.md, section 2). The key is the unit id
// stored in effort_ratings, the route's name (so ratings join page_visits): choose once, never change.
// Module-specific; effort-rating.ts and the dialog are the same in all modules. Versuchsaufbau (p1) and
// Messstrategie (p7) are guides to the experiment and not rated (the rule of the other modules). Drehschwingungen (p3)
// and its sub-chapter Steiner (p4) are rated together at the end of p4, as the precession rates p2 + p3 together.
export const EFFORT_UNITS: Record<string, string> = {
    'p2-inertia': 'Das Trägheitsmoment',
    'p4-steiner': 'Drehschwingungen und Satz von Steiner',
    'p5-ellipsoid': 'Das Trägheitsellipsoid',
    'p6-acceleration': 'Teil B: Winkelbeschleunigung',
    'p8-outlook': 'Vom Ellipsoid zum Kreisel',
};
