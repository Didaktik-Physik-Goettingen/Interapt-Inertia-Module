import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-torque',
    standalone: true,
    templateUrl: './torque.html',
    styleUrl: './torque.css',
})
export class Torque extends GlossaryBase {
    torqueText!: SafeHtml;
    torqueFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.torqueText = this.sanitizer.bypassSecurityTrustHtml(`
$\\vec D = \\vec r\\times\\vec F$, Betrag $D = F\\,r_\\perp$ (Kraft mal Hebelarm).
        `);

        this.torqueFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
Das Drehmoment ist für die Drehung, was die Kraft für die Verschiebung ist: $\\mathrm{d}\\vec L/\\mathrm{d}t = \\vec D$,
bei fester Achse $D = \\Theta\\,\\alpha$. Wichtig ist der senkrechte Abstand der Wirkungslinie von der Achse, der
Hebelarm: Ein Gewicht $m\\,g$ an einem Faden im Abstand $r$ von der Achse übt $D = m\\,g\\,r$ aus.<br><br>
Die Anleitung schreibt im Kapitel zum Trägheitsmoment auch die
<a data-glossary="torsion-constant" class="glossary-link">Winkelrichtgröße</a> mit $D$; dieses Lernmodul schreibt
dafür $D^*$.
        `);
    }
}
