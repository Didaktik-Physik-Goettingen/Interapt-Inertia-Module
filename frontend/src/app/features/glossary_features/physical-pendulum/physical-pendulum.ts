import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-physical-pendulum',
    standalone: true,
    templateUrl: './physical-pendulum.html',
    styleUrl: './physical-pendulum.css',
})
export class PhysicalPendulum extends GlossaryBase {
    physicalPendulumText!: SafeHtml;
    physicalPendulumFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.physicalPendulumText = this.sanitizer.bypassSecurityTrustHtml(`
Ein ausgedehnter starrer Körper, der um eine waagerechte Achse schwingt, die nicht durch seinen Schwerpunkt geht.
        `);

        this.physicalPendulumFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Liegt der Schwerpunkt im Abstand $d$ von der Achse, zieht die Gewichtskraft mit dem Drehmoment
$m\\,g\\,d\\,\\sin\\varphi$ zurück. Für kleine Auslenkungen ($\\sin\\varphi\\approx\\varphi$) ist die Schwingung harmonisch,
mit der Schwingungsdauer
$$T = 2\\pi\\sqrt{\\frac{\\Theta}{m\\,g\\,d}} ,$$
wobei $\\Theta$ das Trägheitsmoment um die Schwingungsachse ist, nicht um den Schwerpunkt. Anders als beim
Fadenpendel kommt es also auf die Massenverteilung des ganzen Körpers an.
        `);
    }
}
