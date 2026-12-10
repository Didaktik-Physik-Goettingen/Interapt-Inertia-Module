import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-principal-axis',
    standalone: true,
    templateUrl: './principal-axis.html',
    styleUrl: './principal-axis.css',
})
export class PrincipalAxis extends GlossaryBase {
    principalAxisText!: SafeHtml;
    principalAxisFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.principalAxisText = this.sanitizer.bypassSecurityTrustHtml(`
Eine Achse, um die sich ein Körper so dreht, dass $\\vec L \\parallel \\vec\\omega$.
        `);

        this.principalAxisFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Jeder starre Körper hat durch jeden Punkt drei aufeinander senkrechte Hauptachsen, oft $A$, $B$, $C$ oder 1, 2, 3
genannt. Die Trägheitsmomente um sie heißen
<a data-glossary="principal-moment" class="glossary-link">Hauptträgheitsmomente</a>; das kleinste und das größte
Trägheitsmoment aller Achsen durch diesen Punkt gehören zu Hauptachsen.<br><br>
Symmetrieachsen eines Körpers sind Hauptachsen. Sind zwei oder drei Hauptträgheitsmomente gleich, ist die Wahl der
Hauptachsen in der entsprechenden Ebene oder ganz frei.
        `);
    }
}
