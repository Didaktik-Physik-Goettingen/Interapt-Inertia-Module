import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-inertia-ellipsoid',
    standalone: true,
    templateUrl: './inertia-ellipsoid.html',
    styleUrl: './inertia-ellipsoid.css',
})
export class InertiaEllipsoid extends GlossaryBase {
    inertiaEllipsoidText!: SafeHtml;
    inertiaEllipsoidFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.inertiaEllipsoidText = this.sanitizer.bypassSecurityTrustHtml(`
Die Fläche $\\Theta_A\\,x^2 + \\Theta_B\\,y^2 + \\Theta_C\\,z^2 = 1$: in jeder Richtung im Abstand $1/\\sqrt{\\Theta}$ vom Mittelpunkt.
        `);

        this.inertiaEllipsoidFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Für eine Achse in Richtung $\\hat n$ ist der Radius des Ellipsoids $1/\\sqrt{\\Theta_n}$, wobei $\\Theta_n$ das
Trägheitsmoment um diese Achse ist. Ein großes Trägheitsmoment bedeutet einen kurzen Radius. Die Halbachsen
$1/\\sqrt{\\Theta_A}$, $1/\\sqrt{\\Theta_B}$, $1/\\sqrt{\\Theta_C}$ liegen längs der
<a data-glossary="principal-axis" class="glossary-link">Hauptachsen</a>.<br><br>
Ein langer Körper hat ein langes Ellipsoid, weil sein Trägheitsmoment um die lange Achse klein ist; ein flacher Körper
ein abgeplattetes. Sind alle drei Hauptträgheitsmomente gleich, ist das Ellipsoid eine Kugel. Der Drehimpuls steht
senkrecht auf der Tangentialebene in dem Punkt, in dem die Drehachse das Ellipsoid durchstößt.
        `);
    }
}
