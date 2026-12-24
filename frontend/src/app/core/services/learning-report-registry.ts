import * as p1 from '../../features/learning_features/p1-setup/p1-setup-content';
import * as p2 from '../../features/learning_features/p2-inertia/p2-inertia-content';
import * as p3 from '../../features/learning_features/p3-torsion/p3-torsion-content';
import * as p4 from '../../features/learning_features/p4-steiner/p4-steiner-content';
import * as p5 from '../../features/learning_features/p5-ellipsoid/p5-ellipsoid-content';
import * as p6 from '../../features/learning_features/p6-acceleration/p6-acceleration-content';
import * as p7 from '../../features/learning_features/p7-measurement/p7-measurement-content';
import * as p8 from '../../features/learning_features/p8-outlook/p8-outlook-content';

export type TextStyle = 'normal' | 'lamp' | 'glossary';

// Every learning page's blocks in the template's order: the HTML report and marking read the page's text from here.
// Simulations aren't in the report: a text block before them carries their task. Link boxes appear as normal text.
export type ReportBlock =
    | { type: 'text';     html: string; style?: TextStyle }
    | { type: 'image';    src: string; alt: string; caption?: string }
    | { type: 'question'; questionId: string }
    | { type: 'spoiler';  label: string; html: string };

export interface PageDefinition {
    route: string;
    page: number;
    title: string;
    subtitle?: string;
    blocks: ReportBlock[];
}

export const PAGE_REGISTRY: PageDefinition[] = [

    // ── 1: Einstieg Versuchsaufbau ────────────────────────────────────────
    {
        route: '/learning/p1-setup', page: 1,
        title: '[1] Einstieg: Versuchsaufbau', subtitle: 'Einführung',
        blocks: [
            { type: 'text', html: p1.setupText1a },
            { type: 'text', html: p1.setupText1b, style: 'lamp' },
            { type: 'question', questionId: 'p1-setup-1-messgroesse' },
        ],
    },
    {
        route: '/learning/p1-setup', page: 2,
        title: '[1] Einstieg: Versuchsaufbau', subtitle: 'Komponenten',
        blocks: [
            { type: 'text', html: p1.setupText2a },
            { type: 'image', src: 'assets/images/p1_setup/versuch.jpg', alt: 'Foto des Versuchsplatzes mit Drehgestell, Probekörpern und den Rädern für Teil B', caption: p1.setupText2b },
            { type: 'image', src: 'assets/images/p1_setup/drehgestell.svg', alt: 'Schema des Drehgestells, beschriftet', caption: p1.setupText2c },
            { type: 'image', src: 'assets/images/p1_setup/rad_beschriften.svg', alt: 'Schema des Aufbaus für Teil B mit fünf nummerierten Teilen' },
            { type: 'question', questionId: 'p1-setup-2-rad-beschriften' },
            { type: 'image', src: 'assets/images/p1_setup/rad.svg', alt: 'Aufbau für Teil B, beschriftet', caption: p1.setupText2d },
            { type: 'text', html: p1.setupText2e, style: 'lamp' },
            { type: 'question', questionId: 'p1-setup-3-scheibe' },
        ],
    },
    {
        route: '/learning/p1-setup', page: 3,
        title: '[1] Einstieg: Versuchsaufbau', subtitle: 'Messprogramm',
        blocks: [
            { type: 'text', html: p1.setupText3a },
            { type: 'text', html: p1.setupText3b, style: 'lamp' },
            { type: 'question', questionId: 'p1-setup-4-teil-a' },
            { type: 'question', questionId: 'p1-setup-5-teil-b' },
        ],
    },

    // ── 2: Das Trägheitsmoment ────────────────────────────────────────────
    {
        route: '/learning/p2-inertia', page: 1,
        title: '[2] Das Trägheitsmoment', subtitle: 'Masse der Drehbewegung',
        blocks: [
            { type: 'text', html: p2.inertiaText1a },
            { type: 'image', src: 'assets/images/p2_inertia/massenpunkte.svg', alt: 'Massenpunkte auf Kreisen um eine Drehachse', caption: p2.inertiaText1b },
            { type: 'text', html: p2.inertiaText1c },
            { type: 'text', html: p2.inertiaText1d, style: 'lamp' },
            { type: 'question', questionId: 'p2-inertia-1-abstand' },
            { type: 'question', questionId: 'p2-inertia-2-abhaengigkeit' },
        ],
    },
    {
        route: '/learning/p2-inertia', page: 2,
        title: '[2] Das Trägheitsmoment', subtitle: 'Es kommt auf die Achse an',
        blocks: [
            { type: 'text', html: p2.inertiaText2a },
            { type: 'question', questionId: 'p2-inertia-3-erwartung-hantel' },
            { type: 'text', html: p2.inertiaText2b },
            { type: 'question', questionId: 'p2-inertia-4-stab' },
            { type: 'text', html: p2.inertiaText2c, style: 'lamp' },
        ],
    },
    {
        route: '/learning/p2-inertia', page: 3,
        title: '[2] Das Trägheitsmoment', subtitle: 'Vom Massenpunkt zum Körper',
        blocks: [
            { type: 'text', html: p2.inertiaText3a },
            { type: 'text', html: p2.inertiaText3b },
            { type: 'question', questionId: 'p2-inertia-5-hohlzylinder' },
            { type: 'question', questionId: 'p2-inertia-6-stab-formel' },
        ],
    },

    // ── 3: Teil A: Drehschwingungen ────────────────────────────────────────
    {
        route: '/learning/p3-torsion', page: 1,
        title: '[3] Teil A: Drehschwingungen', subtitle: 'Die Winkelrichtgröße',
        blocks: [
            { type: 'text', html: p3.torsionText1a },
            { type: 'image', src: 'assets/images/p3_torsion/winkelrichtgroesse.svg', alt: 'Statische Messung der Winkelrichtgröße mit Scheibe und Gewicht', caption: p3.torsionText1b },
            { type: 'text', html: p3.torsionText1c },
            { type: 'text', html: p3.torsionText1d, style: 'lamp' },
            { type: 'question', questionId: 'p3-torsion-1-drehmoment' },
            { type: 'question', questionId: 'p3-torsion-2-steigung' },
            { type: 'question', questionId: 'p3-torsion-3-statisch' },
        ],
    },
    {
        route: '/learning/p3-torsion', page: 2,
        title: '[3] Teil A: Drehschwingungen', subtitle: 'Schwingungsdauer und Trägheitsmoment',
        blocks: [
            { type: 'text', html: p3.torsionText2a },
            { type: 'text', html: p3.torsionText2b, style: 'lamp' },
            { type: 'text', html: p3.torsionText2c },
            { type: 'text', html: p3.torsionText2d },
            { type: 'question', questionId: 'p3-torsion-4-erwartung-ring' },
            { type: 'text', html: p3.torsionText2e },
            { type: 'question', questionId: 'p3-torsion-5-amplitude' },
        ],
    },
    {
        route: '/learning/p3-torsion', page: 3,
        title: '[3] Teil A: Drehschwingungen', subtitle: 'Messen mit dem Drehgestell',
        blocks: [
            { type: 'text', html: p3.torsionText3a },
            { type: 'text', html: p3.torsionText3b },
            { type: 'question', questionId: 'p3-torsion-6-zehn-perioden' },
            { type: 'question', questionId: 'p3-torsion-7-ruhelage' },
            { type: 'text', html: p3.torsionText3c, style: 'lamp' },
        ],
    },

    // ── 3a: Der Satz von Steiner ──────────────────────────────────────────
    {
        route: '/learning/p4-steiner', page: 1,
        title: '[3] Teil A: Der Satz von Steiner', subtitle: 'Achse durch den Schwerpunkt',
        blocks: [
            { type: 'text', html: p4.steinerText1a },
            { type: 'image', src: 'assets/images/p4_steiner/steiner.svg', alt: 'Körper mit Schwerpunkt S und zwei parallelen Achsen im Abstand d', caption: p4.steinerText1b },
            { type: 'text', html: p4.steinerText1c },
            { type: 'text', html: p4.steinerText1d, style: 'lamp' },
            { type: 'question', questionId: 'p4-steiner-1-formel' },
            { type: 'question', questionId: 'p4-steiner-2-minimum' },
        ],
    },
    {
        route: '/learning/p4-steiner', page: 2,
        title: '[3] Teil A: Der Satz von Steiner', subtitle: 'Parallele Achsen',
        blocks: [
            { type: 'text', html: p4.steinerText2a },
            { type: 'text', html: p4.steinerText2b },
            { type: 'question', questionId: 'p4-steiner-3-zwei-achsen' },
            { type: 'question', questionId: 'p4-steiner-4-diagramm' },
            { type: 'text', html: p4.steinerText2c, style: 'lamp' },
        ],
    },

    // ── 3: Teil A: Das Trägheitsellipsoid ────────────────────────────────
    {
        route: '/learning/p5-ellipsoid', page: 1,
        title: '[3] Teil A: Das Trägheitsellipsoid', subtitle: 'Trägheitsmoment und Richtung',
        blocks: [
            { type: 'text', html: p5.ellipsoidText1a },
            { type: 'text', html: p5.ellipsoidText1b },
            { type: 'text', html: p5.ellipsoidText1c, style: 'lamp' },
            { type: 'question', questionId: 'p5-ellipsoid-1-hauptachsen-quader' },
            { type: 'question', questionId: 'p5-ellipsoid-2-formel-ebene' },
        ],
    },
    {
        route: '/learning/p5-ellipsoid', page: 2,
        title: '[3] Teil A: Das Trägheitsellipsoid', subtitle: 'Das Ellipsoid',
        blocks: [
            { type: 'text', html: p5.ellipsoidText2a },
            { type: 'text', html: p5.ellipsoidText2b },
            { type: 'text', html: p5.ellipsoidText2c, style: 'lamp' },
            { type: 'question', questionId: 'p5-ellipsoid-3-langer-koerper' },
            { type: 'question', questionId: 'p5-ellipsoid-4-radius' },
        ],
    },
    {
        route: '/learning/p5-ellipsoid', page: 3,
        title: '[3] Teil A: Das Trägheitsellipsoid', subtitle: 'Erwartung: der Würfel',
        blocks: [
            { type: 'text', html: p5.ellipsoidText3a },
            { type: 'question', questionId: 'p5-ellipsoid-5-erwartung-wuerfel' },
            { type: 'text', html: p5.ellipsoidText3b },
            { type: 'text', html: p5.ellipsoidText3c, style: 'lamp' },
            { type: 'question', questionId: 'p5-ellipsoid-6-kugelfoermig' },
        ],
    },
    {
        route: '/learning/p5-ellipsoid', page: 4,
        title: '[3] Teil A: Das Trägheitsellipsoid', subtitle: 'Das Polardiagramm',
        blocks: [
            { type: 'text', html: p5.ellipsoidText4a },
            { type: 'image', src: 'assets/images/p5_ellipsoid/polardiagramm.svg', alt: 'Polardiagramm von 1/√Θ eines erfundenen Körpers mit Ellipse und Halbachsen', caption: p5.ellipsoidText4b },
            { type: 'text', html: p5.ellipsoidText4c },
            { type: 'question', questionId: 'p5-ellipsoid-7-ablesen' },
            { type: 'question', questionId: 'p5-ellipsoid-8-180-grad' },
            { type: 'text', html: p5.ellipsoidText4d },
            { type: 'question', questionId: 'p5-ellipsoid-9-uebungskoerper' },
            { type: 'text', html: p5.ellipsoidText4e, style: 'lamp' },
        ],
    },

    // ── 4: Teil B: Winkelbeschleunigung ───────────────────────────────────
    {
        route: '/learning/p6-acceleration', page: 1,
        title: '[4] Teil B: Winkelbeschleunigung', subtitle: 'Drehmoment und Winkelbeschleunigung',
        blocks: [
            { type: 'text', html: p6.accelText1a },
            { type: 'image', src: 'assets/images/p6_acceleration/kraefte.svg', alt: 'Kräfte an Masse und Rad in Teil B', caption: p6.accelText1b },
            { type: 'text', html: p6.accelText1c },
            { type: 'text', html: p6.accelText1d, style: 'lamp' },
            { type: 'question', questionId: 'p6-acceleration-1-fadenkraft' },
            { type: 'question', questionId: 'p6-acceleration-2-radien' },
            { type: 'question', questionId: 'p6-acceleration-3-gleichungen' },
        ],
    },
    {
        route: '/learning/p6-acceleration', page: 2,
        title: '[4] Teil B: Winkelbeschleunigung', subtitle: 'Der Papierstreifen',
        blocks: [
            { type: 'text', html: p6.accelText2a },
            { type: 'text', html: p6.accelText2b },
            { type: 'question', questionId: 'p6-acceleration-4-abstaende' },
            { type: 'question', questionId: 'p6-acceleration-5-steigung' },
            { type: 'text', html: p6.accelText2c, style: 'lamp' },
            { type: 'question', questionId: 'p6-acceleration-6-ein-umlauf' },
        ],
    },
    {
        route: '/learning/p6-acceleration', page: 3,
        title: '[4] Teil B: Winkelbeschleunigung', subtitle: 'Das Rad als Pendel',
        blocks: [
            { type: 'text', html: p6.accelText3a },
            { type: 'text', html: p6.accelText3b },
            { type: 'text', html: p6.accelText3c },
            { type: 'question', questionId: 'p6-acceleration-7-gegenueber' },
            { type: 'question', questionId: 'p6-acceleration-8-was-schwingt' },
        ],
    },

    // ── Messstrategie ─────────────────────────────────────────────────────
    {
        route: '/learning/p7-measurement', page: 1,
        title: 'Messstrategie', subtitle: 'Ablauf und Sorgfalt',
        blocks: [
            { type: 'text', html: p7.measureText1a },
            { type: 'text', html: p7.measureText1b, style: 'lamp' },
            { type: 'question', questionId: 'p7-measurement-1-sorgfalt' },
            { type: 'question', questionId: 'p7-measurement-2-tischchen' },
            { type: 'text', html: p7.measureText1c },
        ],
    },
    {
        route: '/learning/p7-measurement', page: 2,
        title: 'Messstrategie', subtitle: 'Freie Simulation',
        blocks: [
            { type: 'text', html: p7.measureText2a },
        ],
    },

    // ── Vertiefung ────────────────────────────────────────────────────────
    {
        route: '/learning/p8-outlook', page: 1,
        title: 'Vertiefung: Der Kreisel', subtitle: 'Drehimpuls und Winkelgeschwindigkeit',
        blocks: [
            { type: 'text', html: p8.outlookText1a },
            { type: 'image', src: 'assets/images/p8_outlook/tangentialebene.svg', alt: 'Schnitt durch das Ellipsoid mit Drehachse, Tangentialebene und L', caption: p8.outlookText1d },
            { type: 'text', html: p8.outlookText1b },
            { type: 'question', questionId: 'p8-outlook-1-parallel' },
            { type: 'text', html: p8.outlookText1c, style: 'lamp' },
            { type: 'question', questionId: 'p8-outlook-2-lager' },
        ],
    },
    {
        route: '/learning/p8-outlook', page: 2,
        title: 'Vertiefung: Der Kreisel', subtitle: 'Das Rad des Kreisels',
        blocks: [
            { type: 'text', html: p8.outlookText2a },
            { type: 'question', questionId: 'p8-outlook-3-rad' },
            { type: 'question', questionId: 'p8-outlook-4-unterstuetzungspunkt' },
            { type: 'text', html: p8.outlookText2b },
        ],
    },
];

export const PAGE_LOOKUP = new Map<string, PageDefinition>(
    PAGE_REGISTRY.map(p => [`${p.route}:${p.page}`, p])
);
