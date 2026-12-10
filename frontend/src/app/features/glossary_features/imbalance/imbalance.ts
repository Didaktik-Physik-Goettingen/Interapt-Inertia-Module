import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-imbalance',
    standalone: true,
    templateUrl: './imbalance.html',
    styleUrl: './imbalance.css',
})
export class Imbalance extends GlossaryBase {
    imbalanceText!: SafeHtml;
    imbalanceFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.imbalanceText = this.sanitizer.bypassSecurityTrustHtml(`
Eine ungleiche Massenverteilung um die Drehachse.
        `);

        this.imbalanceFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
<strong>Statische Unwucht:</strong> Der Schwerpunkt liegt nicht auf der Achse. Das Rad bleibt dann nicht in jeder
Stellung stehen, sondern dreht sich, bis der Schwerpunkt unten liegt; beim Schwingen als Pendel verstärkt oder schwächt
sie das rücktreibende Drehmoment, je nach Stellung.<br><br>
<strong>Dynamische Unwucht:</strong> Die Drehachse ist keine
<a data-glossary="principal-axis" class="glossary-link">Hauptträgheitsachse</a>. Dann sind Drehimpuls und
Winkelgeschwindigkeit nicht parallel, und die Lager müssen ein umlaufendes Drehmoment aufnehmen. Beim Auswuchten
werden kleine Gewichte so gesetzt, dass beides verschwindet.
        `);
    }
}
