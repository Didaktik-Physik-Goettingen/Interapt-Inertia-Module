import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-inertia-tensor',
    standalone: true,
    templateUrl: './inertia-tensor.html',
    styleUrl: './inertia-tensor.css',
})
export class InertiaTensor extends GlossaryBase {
    inertiaTensorText!: SafeHtml;
    inertiaTensorFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.inertiaTensorText = this.sanitizer.bypassSecurityTrustHtml(`
Die lineare Abbildung $\\vec L = \\underline{\\Theta}\\,\\vec\\omega$ zwischen Winkelgeschwindigkeit und Drehimpuls, als $3\\times 3$-Matrix.
        `);

        this.inertiaTensorFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Mit $\\vec L = \\sum_i m_i\\,\\vec r_i\\times(\\vec\\omega\\times\\vec r_i)$ hängt jede Komponente von $\\vec L$ linear von allen
drei Komponenten von $\\vec\\omega$ ab. Die Koeffizienten bilden eine symmetrische Matrix. Für Achsen durch den
<a data-glossary="centre-of-mass" class="glossary-link">Schwerpunkt</a> beschreibt sie das Drehverhalten des Körpers
vollständig.<br><br>
Im Koordinatensystem der <a data-glossary="principal-axis" class="glossary-link">Hauptachsen</a> ist sie diagonal, mit den
<a data-glossary="principal-moment" class="glossary-link">Hauptträgheitsmomenten</a> auf der Diagonalen. Anschaulich wird
sie im <a data-glossary="inertia-ellipsoid" class="glossary-link">Trägheitsellipsoid</a>.
        `);
    }
}
