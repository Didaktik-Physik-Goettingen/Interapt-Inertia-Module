import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { LearningPage } from '../learning-page';
import * as content from './p8-outlook-content';
import * as questions from './p8-outlook-questions';

// Vertiefung: L and ω off the principal axes, and the gyroscope's wheel. The Kreiselversuch's moments of inertia only as
// an ordering, never as a ratio (its Auswertung 5).
@Component({
    selector: 'app-p8-outlook',
    imports: [QuestionBlock, SimEmbed],
    templateUrl: './p8-outlook.html',
    styleUrl: '../learning-page.css',
})
export class P8Outlook extends LearningPage {
    readonly moduleId = 'p8-outlook-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/p7-measurement', page: '2', label: 'Zurück zur Messstrategie' };
    readonly forward = { route: '/target/tar-inertia', page: '1', label: 'Weiter zum Abschluss' };
    override readonly effortUnit = 'p8-outlook';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
