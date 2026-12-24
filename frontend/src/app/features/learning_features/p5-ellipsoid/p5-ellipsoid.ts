import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { LearningPage } from '../learning-page';
import * as content from './p5-ellipsoid-content';
import * as questions from './p5-ellipsoid-questions';

@Component({
    selector: 'app-p5-ellipsoid',
    imports: [QuestionBlock, SimEmbed],
    templateUrl: './p5-ellipsoid.html',
    styleUrl: '../learning-page.css',
})
export class P5Ellipsoid extends LearningPage {
    readonly moduleId = 'p5-ellipsoid-module';
    readonly pageCount = 4;
    readonly back = { route: '/learning/p4-steiner', page: '2', label: 'Zurück zum Satz von Steiner' };
    readonly forward = { route: '/learning/p6-acceleration', label: 'Weiter zur Winkelbeschleunigung' };
    override readonly effortUnit = 'p5-ellipsoid';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    // each sub-page with a simulation waits for its gate
    readonly gates: Record<number, string> = { 2: 'p5-ellipsoid', 3: 'p5-cube', 4: 'p5-polar' };

    get forwardLocked(): boolean {
        const preset = this.gates[this.page()];
        return !!preset && !this.gate(preset);
    }
}
