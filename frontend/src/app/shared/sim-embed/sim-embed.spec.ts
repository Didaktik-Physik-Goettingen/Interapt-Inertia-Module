import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SimEmbed } from './sim-embed';
import { SIM_PRESETS, SimPick } from './sim-presets';
import { SimGateService } from '../../core/services/sim-gate';

async function create(presetId: string): Promise<ComponentFixture<SimEmbed>> {
    await TestBed.configureTestingModule({ imports: [SimEmbed] }).compileComponents();
    const fixture = TestBed.createComponent(SimEmbed);
    fixture.componentRef.setInput('presetId', presetId);
    await fixture.whenStable();
    return fixture;
}

afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
});

describe('SimEmbed without WebGL', () => {
    it('shows the notice and releases the gate', async () => {
        const fixture = await create('p2-axes');
        expect(fixture.componentInstance.status()).toBe('failed');
        expect(TestBed.inject(SimGateService).isReached('p2-axes')).toBe(true);
        expect(fixture.nativeElement.querySelector('iframe')).toBeNull();
        expect(fixture.nativeElement.textContent).toContain('nicht geladen werden');
    });
});

describe('SimEmbed with the sim', () => {
    let fixture: ComponentFixture<SimEmbed>;
    let embed: SimEmbed;
    let sim: Window;
    let sent: { cmd: string; value: unknown }[];

    // plays the sim's part: messages from the iframe's window
    const fromSim = (data: object) => window.dispatchEvent(new MessageEvent('message',
        { origin: window.location.origin, source: sim, data: { source: 'inertia-sim', ...data } }));
    const state = (run: number, segment: number, extra: object = {}) => fromSim({
        type: 'state', run, segment, time: 0, setup: 'torsion', body: 'dumbbell', tiltDeg: 0, yawDeg: 0, axisOffset: 0,
        aspect: 4, phiDeg: 0, oscillating: true, spinning: false, axisRadius: 0.1, stopwatch: 0, stopwatchRunning: false,
        polarPoints: 0, steinerPoints: 0, fallingMassKg: 0.2, released: false, wheelDone: false, marks: 0, picks: [],
        paused: false, ...extra,
    });

    async function open(presetId: string) {
        vi.spyOn(SimEmbed.prototype as any, 'hasWebGL2').mockReturnValue(true);
        fixture = await create(presetId);
        embed = fixture.componentInstance;
        sim = fixture.nativeElement.querySelector('iframe').contentWindow;
        sent = [];
        vi.spyOn(sim, 'postMessage').mockImplementation((msg: any) => sent.push({ cmd: msg.cmd, value: msg.value }));
    }

    afterEach(() => fixture.destroy());

    describe('p2-axes', () => {
        beforeEach(() => open('p2-axes'));

        it('sends the preset after ready and the first state, and runs once the new run starts', () => {
            fromSim({ type: 'ready' });
            expect(sent).toEqual([]);                           // waits for the run number
            state(1, 1);
            expect(sent.map(m => m.cmd)).toEqual(['ApplyPreset']);
            expect((sent[0].value as any).show.ellipsoid).toBe(false);
            state(1, 1);
            expect(embed.status()).toBe('loading');             // still the sim's own start scene
            state(2, 2);
            expect(embed.status()).toBe('running');
            expect(embed.runs()).toHaveLength(1);
        });

        it('ignores messages from other windows and other sources', () => {
            window.dispatchEvent(new MessageEvent('message',
                { origin: window.location.origin, source: window, data: { source: 'inertia-sim', type: 'ready' } }));
            window.dispatchEvent(new MessageEvent('message',
                { origin: window.location.origin, source: sim, data: { source: 'precession-sim', type: 'ready' } }));
            state(1, 1);
            expect(sent).toEqual([]);
        });

        it('records a segment per change and releases the gate after two tilts', () => {
            const gate = TestBed.inject(SimGateService);
            fromSim({ type: 'ready' });
            state(1, 1);
            state(2, 2);
            expect(gate.isReached('p2-axes')).toBe(false);

            embed.setValue('tiltDeg', 90);
            expect(sent.at(-1)).toEqual({ cmd: 'SetTiltDeg', value: 90 });
            state(2, 3, { tiltDeg: 90 });
            expect(embed.runs().map(r => r.tiltDeg)).toEqual([0, 90]);
            expect(gate.isReached('p2-axes')).toBe(true);
        });

        it('changes the body with a restart command and records it', () => {
            fromSim({ type: 'ready' });
            state(1, 1);
            state(2, 2);
            embed.setBody('rod');
            expect(sent.at(-1)).toEqual({ cmd: 'SetBody', value: 'rod' });
            embed.setBody('rod');                               // the same body again: nothing sent
            expect(sent.filter(m => m.cmd === 'SetBody')).toHaveLength(1);
            state(3, 3, { body: 'rod' });
            expect(embed.runs().map(r => r.body)).toEqual(['dumbbell', 'rod']);
        });

        it('pauses; a slider keeps it paused, Auslenken runs again', () => {
            fromSim({ type: 'ready' });
            state(1, 1);
            state(2, 2);
            embed.togglePause();
            expect(sent.at(-1)).toEqual({ cmd: 'SetPaused', value: true });
            embed.setValue('tiltDeg', 45);
            expect(embed.current()!.paused).toBe(true);
            embed.startOscillation();
            expect(sent.slice(-2)).toEqual([{ cmd: 'StartOscillation', value: undefined }, { cmd: 'SetPaused', value: false }]);
            expect(embed.current()!.paused).toBe(false);
        });

        it('resets to the page preset', () => {
            fromSim({ type: 'ready' });
            state(1, 1);
            state(2, 2);
            embed.setValue('tiltDeg', 45);
            embed.setBody('rod');
            embed.reset();
            expect(sent.at(-1)!.cmd).toBe('ApplyPreset');
            expect(sent.at(-1)!.value).toEqual(SIM_PRESETS['p2-axes'].preset);
        });
    });

    describe('p3-torsion', () => {
        beforeEach(() => open('p3-torsion'));

        it('counts a body only while it oscillates, and a new amplitude starts the oscillation', () => {
            const gate = TestBed.inject(SimGateService);
            fromSim({ type: 'ready' });
            state(1, 1);
            state(2, 2, { body: 'disc' });
            embed.setValue('amplitudeDeg', 75);
            expect(sent.at(-1)).toEqual({ cmd: 'SetAmplitudeDeg', value: 75 });
            expect(embed.current()!.oscillating).toBe(true);
            embed.setBody('ring');
            state(3, 3, { body: 'ring' });
            expect(gate.isReached('p3-torsion')).toBe(true);
        });

        it('sends the stopwatch commands as strings', () => {
            fromSim({ type: 'ready' });
            state(1, 1);
            embed.stopwatch('toggle');
            embed.stopwatch('reset');
            expect(sent.slice(-2)).toEqual([{ cmd: 'Stopwatch', value: 'toggle' }, { cmd: 'Stopwatch', value: 'reset' }]);
        });
    });

    describe('p6-strip', () => {
        beforeEach(() => open('p6-strip'));
        const picks = (n: number): SimPick[] => Array.from({ length: n }, (_, i) => ({ index: i + 3, positionMm: 10 + 5 * i }));

        it('opens the gate only with a finished strip and six picked marks, from the sim\'s state', () => {
            const gate = TestBed.inject(SimGateService);
            fromSim({ type: 'ready' });
            state(1, 1, { setup: 'wheel' });
            state(2, 2, { setup: 'wheel' });
            embed.release();
            expect(sent.at(-1)).toEqual({ cmd: 'Release', value: undefined });
            state(2, 3, { setup: 'wheel', released: true, marks: 12 });
            state(2, 3, { setup: 'wheel', released: true, wheelDone: true, picks: picks(5) });
            expect(gate.isReached('p6-strip')).toBe(false);
            state(2, 3, { setup: 'wheel', released: true, wheelDone: true, picks: picks(6) });
            expect(gate.isReached('p6-strip')).toBe(true);
        });

        it('sends the falling mass from the slider\'s stops and clears picks', () => {
            fromSim({ type: 'ready' });
            state(1, 1);
            embed.setValue('fallingMassKg', 0.5);
            expect(sent.at(-1)).toEqual({ cmd: 'SetFallingMassKg', value: 0.5 });
            embed.clearPicks();
            expect(sent.at(-1)).toEqual({ cmd: 'ClearPicks', value: undefined });
        });
    });

    describe('p5-polar', () => {
        beforeEach(() => open('p5-polar'));

        it('shows the ellipsoid with its switch, as a partial SetHelpers', () => {
            fromSim({ type: 'ready' });
            state(1, 1);
            embed.setShow(['ellipsoid'], true);
            expect(sent.at(-1)).toEqual({ cmd: 'SetHelpers', value: { ellipsoid: true } });
            expect(embed.current()!.show.ellipsoid).toBe(true);
        });
    });
});
