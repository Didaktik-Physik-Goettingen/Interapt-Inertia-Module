import { Component, computed, viewChild } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { PlotSeries, PointsPlot } from '../../../shared/points-plot/points-plot';
import { LearningPage } from '../learning-page';
import * as content from './p6-acceleration-content';
import * as questions from './p6-acceleration-questions';

// Teil B. The strip's picked marks (from the sim's state) are plotted as Δs over t, points only: no fit and no a
// (design_notes.md, section 3): finding a from the slope is the student's step, and Θ from a is Gl. 2.7, the protocol's.
@Component({
    selector: 'app-p6-acceleration',
    imports: [QuestionBlock, SimEmbed, PointsPlot],
    templateUrl: './p6-acceleration.html',
    styleUrl: '../learning-page.css',
})
export class P6Acceleration extends LearningPage {
    readonly moduleId = 'p6-acceleration-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/p5-ellipsoid', page: '4', label: 'Zurück zum Trägheitsellipsoid' };
    readonly forward = { route: '/learning/p7-measurement', label: 'Weiter zur Messstrategie' };
    override readonly effortUnit = 'p6-acceleration';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    readonly strip = viewChild(SimEmbed);

    // the distance of each picked mark to the picked mark before it, when that one is its predecessor, over its time
    readonly spacings = computed<PlotSeries[]>(() => {
        const picks = [...(this.strip()?.state()?.picks ?? [])].sort((a, b) => a.index - b.index);
        const points: [number, number][] = [];
        for (let i = 1; i < picks.length; i++) {
            if (picks[i].index !== picks[i - 1].index + 1) continue;
            points.push([picks[i].index * 0.1, picks[i].positionMm - picks[i - 1].positionMm]);
        }
        return [{ points, marker: 'circle', label: 'Abstand zur vorigen Marke' }];
    });

    readonly hasSpacings = computed(() => this.spacings()[0].points.length > 0);
}
