import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-angular-acceleration',
    standalone: true,
    templateUrl: './angular-acceleration.html',
    styleUrl: './angular-acceleration.css',
})
export class AngularAcceleration extends GlossaryBase {
    angularAccelerationText!: SafeHtml;
    angularAccelerationFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.angularAccelerationText = this.sanitizer.bypassSecurityTrustHtml(`
Die zeitliche Änderung der Winkelgeschwindigkeit, $\\alpha = \\mathrm{d}\\omega/\\mathrm{d}t$.
        `);

        this.angularAccelerationFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Bei einer Drehung um eine feste Achse ist $\\alpha$ das Gegenstück zur Beschleunigung $a$ der geradlinigen Bewegung.
Ein Drehmoment $D$ erzeugt sie nach $D = \\Theta\\,\\alpha$, so wie eine Kraft nach $F = m\\,a$ eine Beschleunigung.
Ein Punkt im Abstand $r$ von der Achse hat die Bahnbeschleunigung $a = \\alpha\\,r$: Alle Punkte eines starren Körpers
haben dieselbe Winkelbeschleunigung, aber außen eine größere Bahnbeschleunigung als innen.
        `);
    }
}
