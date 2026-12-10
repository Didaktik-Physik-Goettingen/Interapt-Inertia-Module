import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-centre-of-mass',
    standalone: true,
    templateUrl: './centre-of-mass.html',
    styleUrl: './centre-of-mass.css',
})
export class CentreOfMass extends GlossaryBase {
    centreOfMassText!: SafeHtml;
    centreOfMassFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.centreOfMassText = this.sanitizer.bypassSecurityTrustHtml(`
Der Punkt $\\vec r_S = \\frac{1}{m}\\sum_i m_i\\,\\vec r_i$, der mit den Massen gewichtete Mittelpunkt eines Körpers.
        `);

        this.centreOfMassFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Bei homogenen, symmetrischen Körpern liegt er im Symmetriezentrum. Für Drehungen ist er der Bezugspunkt: Von allen
parallelen Achsen hat die durch den Schwerpunkt das kleinste Trägheitsmoment, und der
<a data-glossary="parallel-axis" class="glossary-link">Satz von Steiner</a> misst den Abstand $d$ von ihr aus.
Liegt der Schwerpunkt eines Rades nicht auf seiner Achse, hat es eine
<a data-glossary="imbalance" class="glossary-link">Unwucht</a>.
        `);
    }
}
