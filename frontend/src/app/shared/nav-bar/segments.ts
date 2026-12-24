export interface SubpageItem {
    label: string;
    route: string;
    queryParams?: Record<string, string>;
}

export interface SegmentDef {
    id: string;
    label: string;
    number?: number;    // marker of a main chapter
    icon?: string;      // SVG path for the marker, in place of a number
    sub?: boolean;      // sub-chapter of the chapter above: an indented row with a dot as its marker
    subpages: SubpageItem[];
}


// The module's single learning path, in order (also the list on the start page). The chapters follow the experiment:
// Teil A has the Satz von Steiner and the Trägheitsellipsoid as sub-chapters (own routes; Steiner is rated together
// with p3, the ellipsoid on its own). Vertiefung (p8) has the magnifier.
const STOPWATCH = 'M6 .5h4V2H6zM8 3a6.25 6.25 0 1 0 0 12.5A6.25 6.25 0 0 0 8 3zm0 1.6a4.65 4.65 0 1 1 0 9.3 4.65 4.65 0 0 1 0-9.3zM7.25 6h1.5v3.8h-1.5z';
const MAGNIFIER = 'M7 1.5a5.5 5.5 0 1 0 0 11A5.5 5.5 0 0 0 7 1.5zm0 1.6a3.9 3.9 0 1 1 0 7.8 3.9 3.9 0 0 1 0-7.8zM10 11.1l3.8 3.8 1.1-1.1-3.8-3.8z';

const sub = (route: string, labels: string[]) =>
    labels.map((label, i) => ({ label: `(${i + 1}/${labels.length}) - ${label}`, route, queryParams: { page: String(i + 1) } }));

export const SEGMENTS: SegmentDef[] = [
    { id: 'p1-setup', label: 'Einstieg: Versuchsaufbau', number: 1,
      subpages: sub('/learning/p1-setup', ['Einführung', 'Komponenten', 'Messprogramm']) },
    { id: 'p2-inertia', label: 'Das Trägheitsmoment', number: 2,
      subpages: sub('/learning/p2-inertia', ['Masse der Drehbewegung', 'Es kommt auf die Achse an', 'Vom Massenpunkt zum Körper']) },
    { id: 'p3-torsion', label: 'Teil A: Drehschwingungen', number: 3,
      subpages: sub('/learning/p3-torsion', ['Die Winkelrichtgröße', 'Schwingungsdauer und Trägheitsmoment', 'Messen mit dem Drehgestell']) },
    { id: 'p4-steiner', label: 'Der Satz von Steiner', sub: true,
      subpages: sub('/learning/p4-steiner', ['Achse durch den Schwerpunkt', 'Parallele Achsen']) },
    { id: 'p5-ellipsoid', label: 'Das Trägheitsellipsoid', sub: true,
      subpages: sub('/learning/p5-ellipsoid', ['Trägheitsmoment und Richtung', 'Das Ellipsoid', 'Erwartung: der Würfel', 'Das Polardiagramm']) },
    { id: 'p6-acceleration', label: 'Teil B: Winkelbeschleunigung', number: 4,
      subpages: sub('/learning/p6-acceleration', ['Drehmoment und Winkelbeschleunigung', 'Der Papierstreifen', 'Das Rad als Pendel']) },
    { id: 'p7-measurement', label: 'Messstrategie', icon: STOPWATCH,
      subpages: sub('/learning/p7-measurement', ['Ablauf und Sorgfalt', 'Freie Simulation']) },
    { id: 'p8-outlook', label: 'Vertiefung: Der Kreisel', icon: MAGNIFIER,
      subpages: sub('/learning/p8-outlook', ['Drehimpuls und Winkelgeschwindigkeit', 'Das Rad des Kreisels']) },
];
