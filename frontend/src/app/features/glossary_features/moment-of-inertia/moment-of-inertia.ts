import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-moment-of-inertia',
    standalone: true,
    templateUrl: './moment-of-inertia.html',
    styleUrl: './moment-of-inertia.css',
})
export class MomentOfInertia extends GlossaryBase {
    momentOfInertiaText!: SafeHtml;
    momentOfInertiaFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.momentOfInertiaText = this.sanitizer.bypassSecurityTrustHtml(`
$\\Theta = \\sum_i m_i\\,r_{\\perp i}^2 = \\int r_\\perp^2\\,\\mathrm{d}m$, mit $r_\\perp$ dem Abstand von der Drehachse.
        `);

        this.momentOfInertiaFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Das Trägheitsmoment gibt an, wie schwer sich ein Körper um eine Achse in Drehung versetzen lässt:
$D = \\Theta\\,\\alpha$, $L = \\Theta\\,\\omega$, $E_\\text{rot} = \\tfrac12\\,\\Theta\\,\\omega^2$. Es ist keine Eigenschaft des Körpers
allein, sondern des Körpers <em>und seiner Achse</em>. Masse weit von der Achse zählt quadratisch.<br><br>
Für parallele Achsen gilt der <a data-glossary="parallel-axis" class="glossary-link">Satz von Steiner</a>, für Achsen in
verschiedenen Richtungen durch denselben Punkt das
<a data-glossary="inertia-ellipsoid" class="glossary-link">Trägheitsellipsoid</a>. Formeln für einfache Körper stehen in
der Literatur (Demtröder 1, Kap. 5.5; Gerthsen, Kap. 2.4); ein Beispiel: ein dünner Stab um seine Mitte,
$\\Theta = \\tfrac{1}{12}\\,m\\,l^2$.
        `);
    }
}
