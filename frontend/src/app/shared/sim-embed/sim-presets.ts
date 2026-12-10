// One entry per simulation embed: the complete ApplyPreset state, the controls the page offers, the readouts it shows
// and the rule that releases its "Weiter" button. Keys and commands follow the Unity bridge (InertiaWebBridge.cs in
// ../interapt-unity-simulations, design_notes.md section 4). Every preset is a complete state with every show flag set
// (a test checks it): missing keys would take the sim's defaults. Values and reasons per page: design_notes.md section 5.

export const SIM_SHOW_FLAGS = [
    'stand', 'axis', 'ellipsoid', 'principalAxes', 'radiusMarker', 'tangentPlane', 'L', 'omega', 'D', 'labels',
] as const;

export type SimShowFlag = typeof SIM_SHOW_FLAGS[number];
export type SimShow = Record<SimShowFlag, boolean>;
export type SimSetup = 'torsion' | 'wheel';
export type SimPlot = 'none' | 'polar' | 'steiner';
export type SimBodyId =
    'sphere' | 'cylinder' | 'hollowCylinder' | 'disc' | 'ring' | 'cube' | 'rod' | 'dumbbell' | 'cuboid' | 'cross';

// the bodies' names on the page (the sim's BodyCatalog)
export const BODY_LABELS: Record<SimBodyId, string> = {
    sphere: 'Kugel', cylinder: 'Zylinder', hollowCylinder: 'Hohlzylinder', disc: 'Scheibe', cube: 'Würfel',
    rod: 'Stab', dumbbell: 'Hantel', ring: 'Ring', cuboid: 'Quader', cross: 'Übungskörper',
};

export interface SimPreset {
    setup: SimSetup;
    body: SimBodyId;
    aspect: number;                     // the cuboid's edge ratio k (edges k : √k : 1; 1 = cube)
    tiltDeg: number;                    // the body turned on its mount about the horizontal axis …
    yawDeg: number;                     // … after turning it about its own vertical axis
    axisOffset: number;                 // m: the axis moved away from the centre of mass along the body (Steiner)
    amplitudeDeg: number;               // the deflection when the oscillation starts
    oscillating: boolean;
    spinning: boolean;                  // p8: driven at spinRpm about the vertical axis
    spinRpm: number;
    torsionConstant: number;            // D* in N m/rad; 0 = the sim's default
    fallingMassKg: number;              // Part B
    plot: SimPlot;                      // the panel the sim draws beside the apparatus
    timeScale: number;
    paused: boolean;
    show: SimShow;
}

// a mark the student picked on the flat strip (Part B)
export interface SimPick {
    index: number;                      // 0 = the first mark after the release; marks are 0.1 s apart
    positionMm: number;                 // read to 0.5 mm
}

// state message of the sim, ~10 Hz. No Θ in SI units, no period, no acceleration (design_notes.md section 4).
export interface SimState {
    run: number;                        // +1 on every restart (preset, body)
    segment: number;                    // +1 on every restart and every change of the experiment
    time: number;                       // s of simulated time since the restart
    setup: SimSetup;
    body: SimBodyId;
    tiltDeg: number;
    yawDeg: number;
    axisOffset: number;
    aspect: number;
    phiDeg: number;
    oscillating: boolean;
    spinning: boolean;
    axisRadius: number;                 // the ellipsoid's radius along the axis (display m), −1 off the centre of mass
    stopwatch: number;                  // s of simulated time
    stopwatchRunning: boolean;
    polarPoints: number;
    steinerPoints: number;
    fallingMassKg: number;
    released: boolean;
    wheelDone: boolean;                 // one revolution recorded, the strip lies flat in the scene
    marks: number;
    picks: SimPick[];
    paused: boolean;
}

export type SimCommand =
    'ApplyPreset' | 'SetHelpers' | 'SetBody' | 'SetTiltDeg' | 'SetYawDeg' | 'SetAxisOffset' | 'SetAspect' |
    'SetAmplitudeDeg' | 'SetSpinRpm' | 'SetFallingMassKg' | 'StartOscillation' | 'Release' | 'ClearPicks' |
    'Stopwatch' | 'SetTimeScale' | 'SetPaused' | 'Restart';

// preset keys a slider may change, and the command that changes each one alone. None restarts: the body goes on
// oscillating (or spinning) with the new setting; a new amplitude deflects anew and lets go.
export type SimNumberKey = 'tiltDeg' | 'yawDeg' | 'axisOffset' | 'aspect' | 'amplitudeDeg' | 'spinRpm' | 'fallingMassKg' | 'timeScale';
export const SET_COMMAND: Record<SimNumberKey, SimCommand> = {
    tiltDeg: 'SetTiltDeg',
    yawDeg: 'SetYawDeg',
    axisOffset: 'SetAxisOffset',
    aspect: 'SetAspect',
    amplitudeDeg: 'SetAmplitudeDeg',
    spinRpm: 'SetSpinRpm',
    fallingMassKg: 'SetFallingMassKg',
    timeScale: 'SetTimeScale',
};

// label: HTML (sub/sup/i only, no MathJax: the panel updates at 10 Hz). Parameters are sliders; a slider moves either
// in steps between min and max or over a list of stops (the cube's corner axis at 54.7°, the lab's four masses).
// display: slider value × display = the number shown (the offset is sent in m and shown in cm).
// The body is the one parameter that isn't on a scale: a small segmented choice (D6, design_notes.md section 5).
// Switches only show or hide helpers. Pause is on every panel, Zurücksetzen on panels with a slider, choice or switch.
export type SimShowSwitch = { kind: 'switch'; show: SimShowFlag[]; label: string };
export type SimButtonAction = 'start' | 'release' | 'clearPicks';
export type SimSlider = {
    kind: 'slider'; key: SimNumberKey; label: string; unit: string;
    min: number; max: number; step: number; stops?: number[]; display?: number;
};
export type SimChoice = { kind: 'choice'; key: 'body'; label: string; options: SimBodyId[] };
export type SimControl =
    | SimSlider
    | SimChoice
    | SimShowSwitch
    | { kind: 'button'; label: string; action: SimButtonAction };

// stopwatch: the panel's stopwatch on the sim's clock (D5); picks: Part B's picked marks as a table
export type SimReadout = 'stopwatch' | 'picks';

// what was set in one segment of the sim (from a restart or change to the next); the gates read all segments
export interface SimRunRecord {
    body: SimBodyId;
    tiltDeg: number;
    yawDeg: number;
    axisOffset: number;
    aspect: number;
    amplitudeDeg: number;
    oscillating: boolean;
    spinRpm: number;
    fallingMassKg: number;
}

export interface SimEmbedConfig {
    id: string;
    page: string;                       // route + sub-page the embed sits on
    learningTarget: string;             // dev note
    preset: SimPreset;
    controls: SimControl[];
    readouts?: SimReadout[];
    gate?: (runs: SimRunRecord[], state: SimState | null) => boolean;
    gateHint?: string;                  // shown below the panel until the gate is reached
    free?: boolean;                     // free experimenting: all parameters, no limit on the number of controls
}


// all helpers off, the apparatus on; presets switch on what the page needs
export const HIDE_ALL: SimShow = {
    stand: true, axis: false, ellipsoid: false, principalAxes: false, radiusMarker: false, tangentPlane: false,
    L: false, omega: false, D: false, labels: false,
};

// the defaults every preset starts from (complete: the sim gets every key)
const BASE: SimPreset = {
    setup: 'torsion', body: 'rod', aspect: 4, tiltDeg: 0, yawDeg: 0, axisOffset: 0, amplitudeDeg: 45,
    oscillating: false, spinning: false, spinRpm: 30, torsionConstant: 0, fallingMassKg: 0.2, plot: 'none',
    timeScale: 1, paused: false, show: { ...HIDE_ALL },
};

// the cube's corner axis: tilt arccos(1/√3) = 54.7° at yaw 45° (the body diagonal)
export const CORNER_TILT = 54.7;

// the lab's seven bodies; the sim leaves the Tischchen out (design_notes.md section 2)
export const LAB_BODIES: SimBodyId[] = ['sphere', 'cylinder', 'hollowCylinder', 'disc', 'cube', 'rod', 'dumbbell'];

const distinct = (values: (number | string | boolean)[]) => new Set(values).size;

const ZEITLUPE: SimSlider = { kind: 'slider', key: 'timeScale', label: 'Zeitlupe', unit: '×', min: 0.1, max: 1, step: 0.05 };
const AUSLENKEN: SimControl = { kind: 'button', label: 'Auslenken', action: 'start' };


export const SIM_PRESETS: Record<string, SimEmbedConfig> = {
    'p2-axes': {
        id: 'p2-axes',
        page: '/learning/p2-inertia?page=2',
        learningTarget: 'Θ hängt von der Achse ab: die Hantel schwingt um eine Achse quer zur Stange langsam, längs der Stange schnell. Der Stab um seine Längsachse ist der Fall der Fehlvorstellung.',
        preset: { ...BASE, body: 'dumbbell', oscillating: true, amplitudeDeg: 60, show: { ...HIDE_ALL, axis: true } },
        controls: [
            { kind: 'choice', key: 'body', label: 'Körper', options: ['dumbbell', 'rod'] },
            { kind: 'slider', key: 'tiltDeg', label: 'Neigung', unit: '°', min: 0, max: 90, step: 15 },
            AUSLENKEN,
        ],
        gate: (runs) => distinct(runs.map(r => r.tiltDeg)) >= 2,
        gateHint: 'Weiter geht es, sobald Sie mindestens zwei Neigungen ausprobiert haben.',
    },
    'p3-torsion': {
        id: 'p3-torsion',
        page: '/learning/p3-torsion?page=2',
        learningTarget: 'Gleiche Masse, anders verteilt: der Ring (Masse außen) schwingt langsamer als die Scheibe. T hängt nicht von der Auslenkung ab. Stoppuhr wie im Labor.',
        preset: { ...BASE, body: 'disc', oscillating: true, amplitudeDeg: 60 },
        controls: [
            { kind: 'choice', key: 'body', label: 'Körper', options: ['disc', 'ring'] },
            { kind: 'slider', key: 'amplitudeDeg', label: 'Auslenkung', unit: '°', min: 30, max: 90, step: 15 },
            AUSLENKEN,
        ],
        readouts: ['stopwatch'],
        gate: (runs) => distinct(runs.filter(r => r.oscillating).map(r => r.body)) >= 2,
        gateHint: 'Weiter geht es, sobald Sie beide Körper haben schwingen lassen.',
    },
    'p4-steiner': {
        id: 'p4-steiner',
        page: '/learning/p4-steiner?page=2',
        learningTarget: 'Θ wächst mit d²; das kleinste Θ für die Achse durch den Schwerpunkt. Das Diagramm in der Szene sammelt Θ/Θ_S gegen d² (nur Punkte).',
        preset: { ...BASE, body: 'rod', oscillating: true, amplitudeDeg: 45, plot: 'steiner', show: { ...HIDE_ALL, axis: true } },
        controls: [
            { kind: 'slider', key: 'axisOffset', label: 'Achsabstand <i>d</i>', unit: 'cm', min: 0, max: 0.12, step: 0.02, display: 100 },
            ZEITLUPE,
        ],
        gate: (runs) => distinct(runs.map(r => r.axisOffset)) >= 3,
        gateHint: 'Weiter geht es, sobald Sie mindestens drei Achsabstände ausprobiert haben.',
    },
    'p5-ellipsoid': {
        id: 'p5-ellipsoid',
        page: '/learning/p5-ellipsoid?page=2',
        learningTarget: 'Der Radius des Ellipsoids längs der Achse ist 1/√Θ: langer Körper, langes Ellipsoid; drei Hauptachsen. Kein Seitenverhältnis-Regler: bei 1 (Würfel) zeigte er die Kugel vor der Würfel-Erwartung auf der nächsten Seite.',
        preset: {
            ...BASE, body: 'cuboid', aspect: 4,
            show: { ...HIDE_ALL, stand: false, axis: true, ellipsoid: true, radiusMarker: true },
        },
        controls: [
            { kind: 'slider', key: 'tiltDeg', label: 'Neigung', unit: '°', min: 0, max: 90, step: 15 },
            { kind: 'slider', key: 'yawDeg', label: 'Drehung', unit: '°', min: 0, max: 90, step: 15 },
            { kind: 'switch', show: ['principalAxes'], label: 'Hauptachsen' },
        ],
        gate: (runs) => runs.some(r => r.tiltDeg === 0) && runs.some(r => r.tiltDeg === 90),
        gateHint: 'Weiter geht es, sobald Sie die Achse mit dem Regler „Neigung“ einmal von 0° bis 90° gedreht haben.',
    },
    'p5-cube': {
        id: 'p5-cube',
        page: '/learning/p5-ellipsoid?page=3',
        learningTarget: 'Das Ellipsoid des Würfels ist eine Kugel: Θ um die Flächenachse und um die Raumdiagonale (Eckenachse) sind gleich. Keine Zahl.',
        preset: {
            ...BASE, body: 'cube', yawDeg: 45,
            show: { ...HIDE_ALL, stand: false, axis: true, ellipsoid: true, radiusMarker: true },
        },
        controls: [
            { kind: 'slider', key: 'tiltDeg', label: 'Neigung', unit: '°', min: 0, max: 90, step: 1,
              stops: [0, 15, 30, 45, CORNER_TILT, 70, 90] },
        ],
        gate: (runs) => runs.some(r => Math.abs(r.tiltDeg - CORNER_TILT) < 0.05),
        gateHint: 'Weiter geht es, sobald Sie die Achse bis zur Raumdiagonale (54,7°) geneigt haben.',
    },
    'p5-polar': {
        id: 'p5-polar',
        page: '/learning/p5-ellipsoid?page=4',
        learningTarget: 'Das Polardiagramm von 1/√Θ füllt sich Punkt für Punkt, wenn der Übungskörper in 15°-Schritten gedreht wird (nicht das Tischchen). Die Hauptachsen liest man an der Ellipse ab.',
        preset: { ...BASE, body: 'cross', plot: 'polar', show: { ...HIDE_ALL, axis: true } },
        controls: [
            { kind: 'slider', key: 'tiltDeg', label: 'Drehwinkel', unit: '°', min: 0, max: 180, step: 15 },
            { kind: 'switch', show: ['ellipsoid'], label: 'Trägheitsellipsoid' },
        ],
        gate: (runs) => distinct(runs.map(r => r.tiltDeg)) >= 7,
        gateHint: 'Weiter geht es, sobald Sie mindestens sieben Drehwinkel eingestellt haben.',
    },
    'p6-strip': {
        id: 'p6-strip',
        page: '/learning/p6-acceleration?page=2',
        learningTarget: 'Teil B wie im Labor: die Masse fällt, alle 0,1 s eine Zeitmarke; nach einem Umlauf liegt der Streifen flach. Die Abstände wachsen linear mit der Zeit; a aus der Steigung (nur Punkte, kein a).',
        preset: { ...BASE, setup: 'wheel', fallingMassKg: 0.2, show: { ...HIDE_ALL } },
        controls: [
            { kind: 'slider', key: 'fallingMassKg', label: 'Masse', unit: 'kg', min: 0.1, max: 1, step: 1, stops: [0.1, 0.2, 0.5, 1] },
            { kind: 'button', label: 'Loslassen', action: 'release' },
            { kind: 'button', label: 'Auswahl löschen', action: 'clearPicks' },
        ],
        readouts: ['picks'],
        gate: (_runs, state) => !!state?.wheelDone && (state?.picks?.length ?? 0) >= 6,
        gateHint: 'Weiter geht es, sobald Sie einen Streifen aufgenommen und darauf mindestens sechs Zeitmarken angeklickt haben.',
    },
    // Messstrategie 2/2: every lab body, offset and turning, the stopwatch; helpers as switches, no gate
    'free-lab': {
        id: 'free-lab',
        page: '/learning/p7-measurement?page=2',
        learningTarget: 'Freies Experimentieren am Drehgestell mit allen Körpern, Achsabstand, Neigung und Stoppuhr.',
        preset: { ...BASE, body: 'rod', oscillating: true, amplitudeDeg: 45 },
        controls: [
            { kind: 'choice', key: 'body', label: 'Körper', options: LAB_BODIES },
            { kind: 'slider', key: 'amplitudeDeg', label: 'Auslenkung', unit: '°', min: 15, max: 90, step: 15 },
            { kind: 'slider', key: 'axisOffset', label: 'Achsabstand <i>d</i>', unit: 'cm', min: 0, max: 0.12, step: 0.02, display: 100 },
            { kind: 'slider', key: 'tiltDeg', label: 'Neigung', unit: '°', min: 0, max: 90, step: 15 },
            { kind: 'slider', key: 'yawDeg', label: 'Drehung', unit: '°', min: 0, max: 90, step: 15 },
            ZEITLUPE,
            AUSLENKEN,
            { kind: 'switch', show: ['axis'], label: 'Drehachse' },
            { kind: 'switch', show: ['ellipsoid'], label: 'Trägheitsellipsoid' },
            { kind: 'switch', show: ['principalAxes'], label: 'Hauptachsen' },
        ],
        readouts: ['stopwatch'],
        free: true,
    },
    'p8-l-omega': {
        id: 'p8-l-omega',
        page: '/learning/p8-outlook?page=1',
        learningTarget: 'Fest vorgegebene Achse, die keine Hauptachse ist: L nicht parallel zu ω, L senkrecht auf der Tangentialebene des Ellipsoids; das Lager muss ein Drehmoment aufbringen.',
        preset: {
            ...BASE, body: 'cuboid', aspect: 4, tiltDeg: 30, spinning: true, spinRpm: 20,
            show: { ...HIDE_ALL, stand: false, axis: true, ellipsoid: true, L: true, omega: true, labels: true },
        },
        controls: [
            { kind: 'slider', key: 'tiltDeg', label: 'Neigung', unit: '°', min: 0, max: 90, step: 15 },
            { kind: 'slider', key: 'spinRpm', label: 'Drehzahl', unit: 'U/min', min: 10, max: 60, step: 10 },
            { kind: 'switch', show: ['tangentPlane'], label: 'Tangentialebene' },
            { kind: 'switch', show: ['D'], label: 'Drehmoment des Lagers' },
        ],
        gate: (runs) => distinct(runs.map(r => r.tiltDeg)) >= 2,
        gateHint: 'Weiter geht es, sobald Sie mindestens zwei Neigungen ausprobiert haben.',
    },
};
