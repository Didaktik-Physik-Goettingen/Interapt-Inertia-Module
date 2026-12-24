import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { openErrorUnit } from '../../../core/services/error-unit';
import { LearningPage } from '../learning-page';
import * as content from './p7-measurement-content';
import * as questions from './p7-measurement-questions';

// Messstrategie: a guide to the experiment, not rated (the rule of the other modules); page 2 is the free simulation.
@Component({
    selector: 'app-p7-measurement',
    imports: [QuestionBlock, SimEmbed],
    templateUrl: './p7-measurement.html',
    styleUrl: '../learning-page.css',
})
export class P7Measurement extends LearningPage {
    readonly moduleId = 'p7-measurement-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/p6-acceleration', page: '3', label: 'Zurück zur Winkelbeschleunigung' };
    readonly forward = { route: '/learning/p8-outlook', label: 'Weiter zur Vertiefung' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
    readonly openErrorUnit = openErrorUnit;
}
