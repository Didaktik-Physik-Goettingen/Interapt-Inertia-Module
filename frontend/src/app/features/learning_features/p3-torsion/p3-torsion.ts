import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { LearningPage } from '../learning-page';
import * as content from './p3-torsion-content';
import * as questions from './p3-torsion-questions';

// Drehschwingungen. Written so it can become the shared entry if Versuch 1 (Gravitationswaage) joins as a strand
// (D10): nothing here is specific to Versuch 2's apparatus except the carrier and the static measurement's disc.
// Rated together with its sub-chapter p4-steiner, at the end of p4.
@Component({
    selector: 'app-p3-torsion',
    imports: [QuestionBlock, SimEmbed],
    templateUrl: './p3-torsion.html',
    styleUrl: '../learning-page.css',
})
export class P3Torsion extends LearningPage {
    readonly moduleId = 'p3-torsion-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/p2-inertia', page: '3', label: 'Zurück zum Trägheitsmoment' };
    readonly forward = { route: '/learning/p4-steiner', label: 'Weiter zum Satz von Steiner' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
