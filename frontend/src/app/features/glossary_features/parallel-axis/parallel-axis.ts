import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-parallel-axis',
    standalone: true,
    templateUrl: './parallel-axis.html',
    styleUrl: './parallel-axis.css',
})
export class ParallelAxis extends GlossaryBase {
    parallelAxisText!: SafeHtml;
    parallelAxisFormulaText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.parallelAxisText = this.sanitizer.bypassSecurityTrustHtml(`
$\\Theta = \\Theta_S + m\\,d^2$
        `);

        this.parallelAxisFormulaText = this.sanitizer.bypassSecurityTrustHtml(`
$\\Theta_S$ ist das Trägheitsmoment um eine Achse durch den
<a data-glossary="centre-of-mass" class="glossary-link">Schwerpunkt</a>, $d$ der Abstand der parallelen Achse von ihr und
$m$ die Masse des Körpers. Der Abstand wird immer vom Schwerpunkt aus gemessen: Zwischen zwei Achsen, die beide nicht
durch den Schwerpunkt gehen, gilt $\\Theta_2 - \\Theta_1 = m\\,(d_2^2 - d_1^2)$.<br><br>
Weil $m\\,d^2 \\ge 0$ ist, hat die Achse durch den Schwerpunkt unter allen parallelen Achsen das kleinste
Trägheitsmoment.
        `);
    }
}
