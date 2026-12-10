import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { LearningPage } from '../learning-page';
import * as content from './p4-steiner-content';
import * as questions from './p4-steiner-questions';

// Sub-chapter of Drehschwingungen; its last "Weiter" asks the effort rating for p3 + p4 together.
@Component({
    selector: 'app-p4-steiner',
    imports: [QuestionBlock, SimEmbed],
    templateUrl: './p4-steiner.html',
    styleUrl: '../learning-page.css',
})
export class P4Steiner extends LearningPage {
    readonly moduleId = 'p4-steiner-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/p3-torsion', page: '3', label: 'Zurück zu den Drehschwingungen' };
    readonly forward = { route: '/learning/p5-ellipsoid', label: 'Weiter zum Trägheitsellipsoid' };
    override readonly effortUnit = 'p4-steiner';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
