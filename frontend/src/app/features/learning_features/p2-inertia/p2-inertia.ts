import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { LearningPage } from '../learning-page';
import * as content from './p2-inertia-content';
import * as questions from './p2-inertia-questions';

@Component({
    selector: 'app-p2-inertia',
    imports: [QuestionBlock, SimEmbed],
    templateUrl: './p2-inertia.html',
    styleUrl: '../learning-page.css',
})
export class P2Inertia extends LearningPage {
    readonly moduleId = 'p2-inertia-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/p1-setup', page: '3', label: 'Zurück zum Versuchsaufbau' };
    readonly forward = { route: '/learning/p3-torsion', label: 'Weiter zu den Drehschwingungen' };
    override readonly effortUnit = 'p2-inertia';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
