import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-torsion-constant',
    standalone: true,
    templateUrl: './torsion-constant.html',
    styleUrl: './torsion-constant.css',
})
export class TorsionConstant extends GlossaryBase {
    torsionConstantText!: SafeHtml;
    torsionConstantFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.torsionConstantText = this.sanitizer.bypassSecurityTrustHtml(`
Die Konstante $D^*$ im rücktreibenden Drehmoment einer Drillfeder, $D = -D^*\\,\\varphi$.
        `);

        this.torsionConstantFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
$D^*$ ist für die Drehung, was die Federkonstante für die Dehnung ist. Statisch bestimmt man sie, indem man bekannte
Drehmomente anlegt und den Ausschlag misst: Im Gleichgewicht ist $D^* = D/\\varphi$, mit $\\varphi$ im Bogenmaß.
Mit ihr folgt aus der Schwingungsdauer einer
<a data-glossary="torsional-oscillation" class="glossary-link">Drehschwingung</a> das Trägheitsmoment.<br><br>
Die Proportionalität gilt nur, solange die Feder frei arbeitet. Die Anleitung schreibt im Kapitel zum Trägheitsmoment $D$,
im Kapitel zum Pohlschen Resonator $D^*$.
        `);
    }
}
