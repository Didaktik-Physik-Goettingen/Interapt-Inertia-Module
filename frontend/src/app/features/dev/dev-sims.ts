import { Component } from '@angular/core';
import { DevModeService } from '../../core/services/dev-mode';
import { SimEmbed } from '../../shared/sim-embed/sim-embed';
import { SIM_PRESETS } from '../../shared/sim-embed/sim-presets';

// Every simulation embed on one page, with its target and page, for reviewing them side by side (dev mode only).
// Each embed loads its own copy of the Unity build: expect a few seconds per embed and a lot of memory.
@Component({
    selector: 'app-dev-sims',
    imports: [SimEmbed],
    template: `
        <div class="container">
            <div class="card">
                <h1>Simulationen</h1>
                @if (devMode.isEnabled) {
                    @for (p of presets; track p.id) {
                        <h2>{{ p.id }}</h2>
                        <p><code>{{ p.page }}</code>: {{ p.learningTarget }}</p>
                        <app-sim-embed [presetId]="p.id" />
                    }
                } @else {
                    <p>Diese Seite gibt es nur im Entwicklermodus.</p>
                }
            </div>
        </div>`,
})
export class DevSims {
    readonly presets = Object.values(SIM_PRESETS);
    constructor(public devMode: DevModeService) {}
}
