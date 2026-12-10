import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-torsional-oscillation',
    standalone: true,
    templateUrl: './torsional-oscillation.html',
    styleUrl: './torsional-oscillation.css',
})
export class TorsionalOscillation extends GlossaryBase {
    torsionalOscillationText!: SafeHtml;
    torsionalOscillationFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.torsionalOscillationText = this.sanitizer.bypassSecurityTrustHtml(`
Die harmonische Schwingung eines drehbar gelagerten Körpers, den eine Drillfeder zurückzieht: $\\Theta\\,\\ddot\\varphi = -D^*\\,\\varphi$.
        `);

        this.torsionalOscillationFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Die Lösung ist eine harmonische Schwingung mit der Schwingungsdauer
$$T = 2\\pi\\sqrt{\\frac{\\Theta}{D^*}} ,$$
unabhängig von der Auslenkung, solange die Feder linear arbeitet. Bei bekannter
<a data-glossary="torsion-constant" class="glossary-link">Winkelrichtgröße</a> $D^*$ liefert eine Zeitmessung das
<a data-glossary="moment-of-inertia" class="glossary-link">Trägheitsmoment</a>. Es ist immer das Trägheitsmoment von allem,
was mitschwingt, beim Drehgestell also von Körper und Träger zusammen.
        `);
    }
}
