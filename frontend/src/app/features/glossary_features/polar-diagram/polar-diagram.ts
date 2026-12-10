import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-polar-diagram',
    standalone: true,
    templateUrl: './polar-diagram.html',
    styleUrl: './polar-diagram.css',
})
export class PolarDiagram extends GlossaryBase {
    polarDiagramText!: SafeHtml;
    polarDiagramFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.polarDiagramText = this.sanitizer.bypassSecurityTrustHtml(`
Ein Diagramm in Polarkoordinaten: zu jedem Winkel ein Punkt, dessen Abstand vom Mittelpunkt den Wert angibt.
        `);

        this.polarDiagramFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Trägt man $1/\\sqrt{\\Theta}$ für Achsen auf, die alle in einer Ebene liegen, ergibt sich der Schnitt des
<a data-glossary="inertia-ellipsoid" class="glossary-link">Trägheitsellipsoids</a> mit dieser Ebene, eine Ellipse.
Ihre längste und kürzeste Ausdehnung liegen in Richtung der
<a data-glossary="principal-axis" class="glossary-link">Hauptachsen</a> dieser Ebene, und aus den Halbachsen $a$, $b$
folgt $\\Theta_A = 1/a^2$, $\\Theta_B = 1/b^2$. Weil eine Achse unter $\\alpha$ und $\\alpha + 180°$ dieselbe ist,
liefert jeder Messwert zwei gegenüberliegende Punkte.
        `);
    }
}
