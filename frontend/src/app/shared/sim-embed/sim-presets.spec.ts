/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BODY_LABELS, CORNER_TILT, LAB_BODIES, SIM_PRESETS, SIM_SHOW_FLAGS, SimRunRecord, SimState } from './sim-presets';

const run = (r: Partial<SimRunRecord>): SimRunRecord => ({
    body: 'rod', tiltDeg: 0, yawDeg: 0, axisOffset: 0, aspect: 4, amplitudeDeg: 45, oscillating: true, spinRpm: 30,
    fallingMassKg: 0.2, ...r,
});

const template = (name: string) =>
    readFileSync(join(process.cwd(), 'src/app/features/learning_features', name, `${name}.html`), 'utf8');

describe('SIM_PRESETS', () => {
    const entries = Object.entries(SIM_PRESETS);

    it('has one entry per embed, keyed by its id', () => {
        expect(entries.map(([key]) => key)).toEqual(
            ['p2-axes', 'p3-torsion', 'p4-steiner', 'p5-ellipsoid', 'p5-cube', 'p5-polar', 'p6-strip', 'free-lab', 'p8-l-omega']);
        for (const [key, config] of entries) expect(config.id).toBe(key);
    });

    // missing keys would take the sim's defaults
    it('sets all show flags in every preset', () => {
        for (const [, config] of entries) {
            expect(Object.keys(config.preset.show).sort()).toEqual([...SIM_SHOW_FLAGS].sort());
        }
    });

    it('sits in the sub-page it names', () => {
        for (const [id, config] of entries) {
            const [route, query] = config.page.split('?');
            const html = template(route.split('/').pop()!);
            const page = new URLSearchParams(query).get('page');
            const start = html.indexOf(`@if (page() === ${page})`);
            expect(start).toBeGreaterThan(-1);
            const next = html.indexOf('@if (page() ===', start + 1);
            const block = html.slice(start, next < 0 ? undefined : next);
            expect(block).toContain(`presetId="${id}"`);
        }
    });

    it('starts every slider within its range, on a step or on one of its stops', () => {
        for (const [, config] of entries) {
            for (const c of config.controls) {
                if (c.kind !== 'slider') continue;
                const value = config.preset[c.key];
                if (c.stops) {
                    expect(c.stops).toContain(value);
                    continue;
                }
                expect(value).toBeGreaterThanOrEqual(c.min);
                expect(value).toBeLessThanOrEqual(c.max);
                const steps = (value - c.min) / c.step;
                expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-9);
            }
        }
    });

    it('offers only bodies the sim knows, with their names', () => {
        for (const [, config] of entries) {
            expect(Object.keys(BODY_LABELS)).toContain(config.preset.body);
            for (const c of config.controls) {
                if (c.kind === 'choice') for (const id of c.options) expect(BODY_LABELS[id]).toBeTruthy();
            }
        }
        expect(LAB_BODIES).toHaveLength(7);
    });

    // switches only show or hide helpers and don't count; the free simulation offers everything on purpose
    it('offers at most three controls that change the experiment per learning page', () => {
        for (const [, config] of entries.filter(([, c]) => !c.free)) {
            expect(config.controls.filter(c => c.kind !== 'switch').length).toBeLessThanOrEqual(3);
        }
    });

    it('gates every learning page, and only those', () => {
        for (const [, config] of entries) {
            expect(!!config.gate).toBe(!config.free);
            expect(!!config.gateHint).toBe(!config.free);
        }
    });

    // spoiler rules (design_notes.md, section 4)
    describe('never spoils the Auswertung', () => {
        it('has no Tischchen: the polar diagram is practised on the Übungskörper', () => {
            for (const [, config] of entries) expect(config.preset.body).not.toMatch(/tisch|table/i);
            expect(SIM_PRESETS['p5-polar'].preset.body).toBe('cross');
        });

        it('lets the cube page reach the corner axis, and page 2 can\'t turn the cuboid into a cube before the prediction', () => {
            const cube = SIM_PRESETS['p5-cube'];
            const tilt = cube.controls.find(c => c.kind === 'slider' && c.key === 'tiltDeg');
            expect(tilt && tilt.kind === 'slider' && tilt.stops).toContain(CORNER_TILT);
            expect(cube.preset.yawDeg).toBe(45);
            expect(SIM_PRESETS['p5-ellipsoid'].controls.some(c => c.kind === 'slider' && c.key === 'aspect')).toBe(false);
        });

        it('keeps the default torsion constant (the sim never reports it)', () => {
            for (const [, config] of entries) expect(config.preset.torsionConstant).toBe(0);
        });

        it('asks for the predictions before the simulations that answer them', () => {
            const p2 = template('p2-inertia'), p3 = template('p3-torsion'), p5 = template('p5-ellipsoid');
            expect(p2.indexOf('q.question3.questionId')).toBeLessThan(p2.indexOf('presetId="p2-axes"'));
            expect(p3.indexOf('q.question4.questionId')).toBeLessThan(p3.indexOf('presetId="p3-torsion"'));
            expect(p5.indexOf('q.question5.questionId')).toBeLessThan(p5.indexOf('presetId="p5-cube"'));
        });
    });

    describe('gates', () => {
        const state = (s: Partial<SimState>) => ({ wheelDone: false, picks: [], ...s }) as SimState;

        it('p2-axes: two tilts', () => {
            const gate = SIM_PRESETS['p2-axes'].gate!;
            expect(gate([run({ tiltDeg: 0 }), run({ tiltDeg: 0, body: 'dumbbell' })], null)).toBe(false);
            expect(gate([run({ tiltDeg: 0 }), run({ tiltDeg: 45 })], null)).toBe(true);
        });

        it('p3-torsion: both bodies oscillated', () => {
            const gate = SIM_PRESETS['p3-torsion'].gate!;
            expect(gate([run({ body: 'disc' }), run({ body: 'ring', oscillating: false })], null)).toBe(false);
            expect(gate([run({ body: 'disc' }), run({ body: 'ring' })], null)).toBe(true);
        });

        it('p4-steiner: three offsets', () => {
            const gate = SIM_PRESETS['p4-steiner'].gate!;
            expect(gate([run({ axisOffset: 0 }), run({ axisOffset: 0.04 })], null)).toBe(false);
            expect(gate([run({ axisOffset: 0 }), run({ axisOffset: 0.04 }), run({ axisOffset: 0.12 })], null)).toBe(true);
        });

        it('p5-ellipsoid: the tilt from 0° to 90°', () => {
            const gate = SIM_PRESETS['p5-ellipsoid'].gate!;
            expect(gate([run({ tiltDeg: 0 }), run({ tiltDeg: 60 })], null)).toBe(false);
            expect(gate([run({ tiltDeg: 0 }), run({ tiltDeg: 60 }), run({ tiltDeg: 90 })], null)).toBe(true);
        });

        it('p5-cube: the corner axis reached', () => {
            const gate = SIM_PRESETS['p5-cube'].gate!;
            expect(gate([run({ tiltDeg: 0 }), run({ tiltDeg: 45 })], null)).toBe(false);
            expect(gate([run({ tiltDeg: 0 }), run({ tiltDeg: CORNER_TILT })], null)).toBe(true);
        });

        it('p5-polar: seven angles', () => {
            const gate = SIM_PRESETS['p5-polar'].gate!;
            const angles = (n: number) => Array.from({ length: n }, (_, i) => run({ tiltDeg: 15 * i }));
            expect(gate(angles(6), null)).toBe(false);
            expect(gate(angles(7), null)).toBe(true);
        });

        it('p6-strip: a finished strip with six picks', () => {
            const gate = SIM_PRESETS['p6-strip'].gate!;
            const picks = (n: number) => Array.from({ length: n }, (_, i) => ({ index: i, positionMm: i }));
            expect(gate([], state({ wheelDone: false, picks: picks(8) }))).toBe(false);
            expect(gate([], state({ wheelDone: true, picks: picks(5) }))).toBe(false);
            expect(gate([], state({ wheelDone: true, picks: picks(6) }))).toBe(true);
        });

        it('p8-l-omega: two tilts', () => {
            const gate = SIM_PRESETS['p8-l-omega'].gate!;
            expect(gate([run({ tiltDeg: 30 })], null)).toBe(false);
            expect(gate([run({ tiltDeg: 30 }), run({ tiltDeg: 60 })], null)).toBe(true);
        });
    });
});
