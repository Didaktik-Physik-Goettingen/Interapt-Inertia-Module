import { Component, Input, signal, afterNextRender } from '@angular/core';
import type { SimEmbed } from '../sim-embed/sim-embed';
import { BODY_LABELS, SimBodyId, SimControl, SimNumberKey, SimPick, SimSlider } from '../sim-embed/sim-presets';



// Control panel below a SimEmbed: the page's sliders, body choice, switches and buttons from its SIM_PRESETS entry,
// Pause (and Zurücksetzen if there is something to reset), the stopwatch and Part B's picked marks, and the hints.
// Sliders send on release (change); Zeitlupe follows while dragging. A slider with stops moves over their indices.
// The precession module's SimPanel with this simulation's controls (design_notes.md section 5).
@Component({
    selector: 'app-sim-panel',
    imports: [],
    templateUrl: './sim-panel.html',
    styleUrl: './sim-panel.css',
})
export class SimPanel {
    @Input({ required: true }) embed!: SimEmbed;

    readonly draft = signal<Partial<Record<SimNumberKey, number>>>({});    // slider values while dragging
    readonly mouseHint = signal(false);                                     // no camera control on touch devices

    private static readonly LIVE_KEYS: SimNumberKey[] = ['timeScale'];

    readonly bodyLabels = BODY_LABELS;
    private readonly sliderFormat = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2, useGrouping: false });
    private readonly stopwatchFormat = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    private readonly mmFormat = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false });

    constructor() {
        afterNextRender(() => this.mouseHint.set(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false));
    }

    get disabled(): boolean {
        return this.embed.status() !== 'running';
    }

    get paused(): boolean {
        return this.embed.current()?.paused ?? false;
    }


    // +++ sliders +++

    // the value the slider sits at (an index for sliders with stops)
    sliderPosition(c: SimSlider): number {
        const v = this.value(c);
        return c.stops ? this.nearestStop(c, v) : v;
    }

    sliderMin(c: SimSlider): number { return c.stops ? 0 : c.min; }
    sliderMax(c: SimSlider): number { return c.stops ? c.stops.length - 1 : c.max; }
    sliderStep(c: SimSlider): number { return c.stops ? 1 : c.step; }

    sliderText(c: SimSlider): string {
        const shown = this.value(c) * (c.display ?? 1);
        return this.sliderFormat.format(shown) + (c.unit === '°' || c.unit === '' ? '' : ' ') + c.unit;
    }

    onSliderInput(c: SimSlider, event: Event) {
        const value = this.fromPosition(c, Number((event.target as HTMLInputElement).value));
        if (SimPanel.LIVE_KEYS.includes(c.key)) {
            this.embed.setValue(c.key, value);
            return;
        }
        this.draft.update(d => ({ ...d, [c.key]: value }));
    }

    onSliderChange(c: SimSlider, event: Event) {
        const value = this.fromPosition(c, Number((event.target as HTMLInputElement).value));
        this.draft.update(d => ({ ...d, [c.key]: undefined }));
        this.embed.setValue(c.key, value);
    }

    private value(c: SimSlider): number {
        return this.draft()[c.key] ?? this.embed.current()?.[c.key] ?? 0;
    }

    private fromPosition(c: SimSlider, position: number): number {
        return c.stops ? c.stops[Math.max(0, Math.min(c.stops.length - 1, Math.round(position)))] : position;
    }

    private nearestStop(c: SimSlider, v: number): number {
        let best = 0;
        c.stops!.forEach((s, i) => { if (Math.abs(s - v) < Math.abs(c.stops![best] - v)) best = i; });
        return best;
    }


    // +++ body choice, switches, buttons +++

    isBody(id: SimBodyId): boolean {
        return this.embed.current()?.body === id;
    }

    isOn(control: SimControl): boolean {
        const p = this.embed.current();
        if (!p || control.kind !== 'switch') return false;
        return control.show.every(f => p.show[f]);
    }

    onSwitch(control: SimControl, event: Event) {
        if (control.kind !== 'switch') return;
        this.embed.setShow(control.show, (event.target as HTMLInputElement).checked);
    }

    onButton(control: SimControl) {
        if (control.kind !== 'button') return;
        if (control.action === 'start') this.embed.startOscillation();
        else if (control.action === 'release') this.embed.release();
        else this.embed.clearPicks();
    }

    get resettable(): boolean {
        return this.sliders.length > 0 || this.switches.length > 0 || this.choices.length > 0;
    }

    onReset() {
        this.draft.set({});
        this.embed.reset();
    }


    // +++ readouts +++

    hasReadout(r: 'stopwatch' | 'picks'): boolean {
        return this.embed.config.readouts?.includes(r) ?? false;
    }

    get stopwatchText(): string {
        return this.stopwatchFormat.format(this.embed.state()?.stopwatch ?? 0) + ' s';
    }

    get stopwatchRunning(): boolean {
        return this.embed.state()?.stopwatchRunning ?? false;
    }

    // the picked marks in order, with the distance to the previous mark when that one is picked too
    get pickRows(): { index: number; time: string; position: string; spacing: string }[] {
        const picks: SimPick[] = [...(this.embed.state()?.picks ?? [])].sort((a, b) => a.index - b.index);
        return picks.map((p, i) => {
            const prev = i > 0 && picks[i - 1].index === p.index - 1 ? picks[i - 1] : null;
            return {
                index: p.index,
                time: this.sliderFormat.format(p.index / 10),
                position: this.mmFormat.format(p.positionMm),
                spacing: prev ? this.mmFormat.format(p.positionMm - prev.positionMm) : '–',
            };
        });
    }

    get stripState(): 'ready' | 'running' | 'done' {
        const s = this.embed.state();
        if (s?.wheelDone) return 'done';
        return s?.released ? 'running' : 'ready';
    }


    // controls by kind, for the panel's rows
    get switches() { return this.ofKind('switch'); }
    get buttons() { return this.ofKind('button'); }
    get sliders() { return this.ofKind('slider'); }
    get choices() { return this.ofKind('choice'); }

    private ofKind<K extends SimControl['kind']>(kind: K): Extract<SimControl, { kind: K }>[] {
        return this.embed.config.controls.filter((c): c is Extract<SimControl, { kind: K }> => c.kind === kind);
    }
}
