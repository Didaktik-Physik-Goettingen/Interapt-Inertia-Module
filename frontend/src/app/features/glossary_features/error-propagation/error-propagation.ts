import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';
import { errorUnitUrl } from '../../../core/services/error-unit';



@Component({
    selector: 'app-error-propagation',
    standalone: true,
    templateUrl: './error-propagation.html',
    styleUrl: './error-propagation.css',
})
export class ErrorPropagation extends GlossaryBase {
    leadText!: SafeHtml;
    bodyText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.leadText = this.sanitizer.bypassSecurityTrustHtml(`
Steigung mal Fehler, für jede Messgröße, quadratisch addiert.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Wird $f$ aus den Messgrößen $x$ und $y$ mit den Fehlern $\\sigma_x$ und $\\sigma_y$ berechnet, hat es den Fehler
$$\\sigma_f = \\sqrt{\\left(\\frac{\\partial f}{\\partial x}\\,\\sigma_x\\right)^2 + \\left(\\frac{\\partial f}{\\partial y}\\,\\sigma_y\\right)^2}.$$
Für ein Produkt aus Potenzen, $f = C\\,x^a\\,y^b$, wird daraus die Potenzregel: Der Exponent multipliziert den relativen Fehler,
$$\\left(\\frac{\\sigma_f}{f}\\right)^2 = \\left(a\\,\\frac{\\sigma_x}{x}\\right)^2 + \\left(b\\,\\frac{\\sigma_y}{y}\\right)^2.$$
Beides gilt für kleine Fehler und für Messgrößen, die unabhängig voneinander sind.<br><br>
Mehr dazu, mit Beispiel und typischen Fallen:
<a href="${errorUnitUrl()}" target="_blank" rel="noopener">Lerneinheit „Fehlerfortpflanzung“</a> (öffnet sich in einem neuen Tab).
        `);
    }
}
