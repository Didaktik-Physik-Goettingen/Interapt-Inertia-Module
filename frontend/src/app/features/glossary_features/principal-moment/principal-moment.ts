import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-principal-moment',
    standalone: true,
    templateUrl: './principal-moment.html',
    styleUrl: './principal-moment.css',
})
export class PrincipalMoment extends GlossaryBase {
    principalMomentText!: SafeHtml;
    principalMomentFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.principalMomentText = this.sanitizer.bypassSecurityTrustHtml(`
Das Trägheitsmoment $\\Theta_A$, $\\Theta_B$ oder $\\Theta_C$ um eine der drei Hauptachsen.
        `);

        this.principalMomentFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Bildet eine Achse die Winkel $\\alpha$, $\\beta$, $\\gamma$ mit den Hauptachsen, so ist ihr Trägheitsmoment
$$\\Theta = \\Theta_A\\cos^2\\alpha + \\Theta_B\\cos^2\\beta + \\Theta_C\\cos^2\\gamma .$$
Es liegt immer zwischen dem kleinsten und dem größten Hauptträgheitsmoment. Sind alle drei gleich, hat jede Achse durch
den Punkt dasselbe Trägheitsmoment.
        `);
    }
}
