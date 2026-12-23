/// <reference types="node" />
// Generic port of the Pohl module's question checks: templates, report registry
// and question files must agree, and feedback must follow the module's conventions.
// Add each new learning page to PAGES.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as p1Questions from './p1-setup/p1-setup-questions';
import * as p2Questions from './p2-inertia/p2-inertia-questions';
import * as p3Questions from './p3-torsion/p3-torsion-questions';
import * as p4Questions from './p4-steiner/p4-steiner-questions';
import * as p5Questions from './p5-ellipsoid/p5-ellipsoid-questions';
import * as p6Questions from './p6-acceleration/p6-acceleration-questions';
import * as p7Questions from './p7-measurement/p7-measurement-questions';
import * as p8Questions from './p8-outlook/p8-outlook-questions';
import * as p1Content from './p1-setup/p1-setup-content';
import * as p2Content from './p2-inertia/p2-inertia-content';
import * as p3Content from './p3-torsion/p3-torsion-content';
import * as p4Content from './p4-steiner/p4-steiner-content';
import * as p5Content from './p5-ellipsoid/p5-ellipsoid-content';
import * as p6Content from './p6-acceleration/p6-acceleration-content';
import * as p7Content from './p7-measurement/p7-measurement-content';
import * as p8Content from './p8-outlook/p8-outlook-content';
import { PAGE_REGISTRY } from '../../core/services/learning-report-registry';
import { AdaptiveAnswerHint, AnyQuestion, LabelingQuestion, NumericQuestion, SingleChoiceQuestion } from '../../shared/evaluation/question.types';
import { GLOSSARY_TERMS } from '../glossary/glossary-terms';
import { SingleChoice } from '../../shared/evaluation/single-choice/single-choice';
import { ResultsTracking } from '../../core/services/results-tracking';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import katex from 'katex';
import { buildSelectionErrorMessage } from '../../shared/evaluation/multiple-choice-feedback';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASTWithSource, parseTemplate, TmplAstElement, TmplAstIfBlock, TmplAstNode } from '@angular/compiler';

type FeedbackQuestion = Extract<AnyQuestion, { correctAnswers: string[] }>;

type ChoiceQuestion = Exclude<AnyQuestion, LabelingQuestion | NumericQuestion>;

function isFeedbackQuestion(question: AnyQuestion): question is FeedbackQuestion {
    return 'correctAnswers' in question;
}

function isLabelingQuestion(question: AnyQuestion): question is LabelingQuestion {
    return 'correctLabels' in question;
}

function isNumericQuestion(question: AnyQuestion): question is NumericQuestion {
    return 'tolerance' in question;
}

const PAGES: { directory: string; prefix: string; questions: Record<string, AnyQuestion> }[] = [
    { directory: 'p1-setup', prefix: 'p1-setup-', questions: p1Questions },
    { directory: 'p2-inertia', prefix: 'p2-inertia-', questions: p2Questions },
    { directory: 'p3-torsion', prefix: 'p3-torsion-', questions: p3Questions },
    { directory: 'p4-steiner', prefix: 'p4-steiner-', questions: p4Questions },
    { directory: 'p5-ellipsoid', prefix: 'p5-ellipsoid-', questions: p5Questions },
    { directory: 'p6-acceleration', prefix: 'p6-acceleration-', questions: p6Questions },
    { directory: 'p7-measurement', prefix: 'p7-measurement-', questions: p7Questions },
    { directory: 'p8-outlook', prefix: 'p8-outlook-', questions: p8Questions },
];

const CONTENT: Record<string, string>[] = [p1Content, p2Content, p3Content, p4Content, p5Content, p6Content, p7Content, p8Content];

const definitions = PAGES.flatMap(page => Object.values(page.questions));
const registryIds = PAGE_REGISTRY.flatMap(page => page.blocks)
    .filter(block => block.type === 'question').map(block => block.questionId);
const multipleChoiceQuestions = definitions.filter(isFeedbackQuestion);
const choiceQuestions = definitions.filter((q): q is ChoiceQuestion => !isLabelingQuestion(q) && !isNumericQuestion(q));
const numericQuestions = definitions.filter(isNumericQuestion);
const labelingQuestions = definitions.filter(isLabelingQuestion);

function templateQuestionIds(page: typeof PAGES[number]): string[] {
    const filename = join(process.cwd(), 'src/app/features/learning_features', page.directory, `${page.directory}.html`);
    const parsed = parseTemplate(readFileSync(filename, 'utf8'), filename);
    expect(parsed.errors).toBeNull();
    const ids: string[] = [];
    function visit(nodes: TmplAstNode[]) {
        for (const node of nodes) {
            if (node instanceof TmplAstIfBlock) {
                for (const branch of node.branches) {
                    const expression = branch.expression instanceof ASTWithSource ? branch.expression.source : '';
                    if (expression !== 'false') visit(branch.children);
                }
            } else if (node instanceof TmplAstElement) {
                const binding = node.inputs.find(input => input.name === 'questionId');
                if (binding) {
                    // 'q.question1.questionId' (or 'question1.questionId'): the question's export name
                    const parts = binding.value instanceof ASTWithSource ? binding.value.source?.split('.') ?? [] : [];
                    const name = parts[parts.length - 2] ?? '';
                    ids.push(page.questions[name].questionId);
                }
                visit(node.children);
            }
        }
    }
    visit(parsed.nodes);
    return ids;
}

describe('learning-question data', () => {
    it('uses unique, prefixed question IDs', () => {
        const ids = definitions.map(q => q.questionId);
        expect(new Set(ids).size).toBe(ids.length);
        for (const page of PAGES) {
            for (const q of Object.values(page.questions)) expect(q.questionId.startsWith(page.prefix)).toBe(true);
        }
    });

    it('shows every defined question exactly once in a template and in the report registry', () => {
        const templateIds = PAGES.flatMap(templateQuestionIds);
        expect(new Set(templateIds).size).toBe(templateIds.length);
        expect([...templateIds].sort()).toEqual(definitions.map(q => q.questionId).sort());
        expect([...registryIds].sort()).toEqual([...templateIds].sort());
    });

    it.each(labelingQuestions)('$questionId labels every marker, with a distractor and a hint per marker', question => {
        expect(question.correctLabels.length).toBeGreaterThan(1);
        expect(question.options.length).toBeGreaterThan(question.correctLabels.length);
        expect(new Set(question.options.map(o => o.value)).size).toBe(question.options.length);
        expect(question.correctLabels.every(v => question.options.some(o => o.value === v))).toBe(true);
        expect(question.markerFeedback.length).toBe(question.correctLabels.length);
        for (const hint of question.markerFeedback) {
            expect(hint.trim()).not.toBe('');
            expect(hint).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
        }
        // plain text in <option>: no TeX, no HTML, no combining arrows or Unicode sub-/superscripts (they render unreliably)
        for (const option of question.options) expect(option.label).not.toMatch(/[$<>\\⃐-⃿⁰-₟]/);
        expect(question.successMessage).not.toMatch(/Falsche Wahl|Versuchen Sie es nochmals|Völlig richtig|\b(?:du|dein|dich|dir)\b/i);
    });

    it.each(choiceQuestions)('$questionId has a nontrivial, valid answer set and formal feedback', question => {
        const correct = 'correctAnswers' in question ? question.correctAnswers : [question.correctAnswer];
        expect(correct.length).toBeGreaterThan(0);
        expect(correct.length).toBeLessThan(question.options.length);
        expect(new Set(correct).size).toBe(correct.length);
        expect(correct.every(value => question.options.some(option => option.value === value))).toBe(true);
        expect(question.successMessage).not.toMatch(/Falsche Wahl|Versuchen Sie es nochmals|Völlig richtig|\b(?:du|dein|dich|dir)\b/i);
        if ('correctAnswers' in question) {
            expect(question.incompleteMessage).toBe(question.incorrectMessage);
            expect(question.incorrectMessage).not.toMatch(/fehlt|falsch|richtige Antwort|noch nicht|Mindestens/i);
        } else {
            // single choice: one hint per wrong option
            expect(Object.keys(question.answerFeedback ?? {}).sort()).toEqual(
                question.options.map(o => o.value).filter(v => v !== question.correctAnswer).sort()
            );
        }
    });

    it.each(multipleChoiceQuestions)('$questionId has a short hint for every answer option', question => {
        expect(Object.keys(question.answerFeedback ?? {}).sort()).toEqual(
            question.options.map(option => option.value).sort()
        );
        for (const hint of Object.values(question.answerFeedback ?? {})) {
            for (const block of Array.isArray(hint) ? hint : [hint]) {
                const message = typeof block === 'string' ? block : block.message;
                expect(message.trim()).not.toBe('');
                expect(message.length).toBeLessThan(650);
                expect(message).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
                expect(message).not.toMatch(/\bAntwort(?:möglichkeit)?\s*\d+/i);
            }
        }
    });

    it.each(multipleChoiceQuestions)(
        '$questionId composes every possible selection without repetition, omissions or untriggered concepts',
        question => {
            const concepts = new Map<string, AdaptiveAnswerHint>();
            const byAnswer = new Map<string, AdaptiveAnswerHint[]>();
            for (const [answer, feedback] of Object.entries(question.answerFeedback!)) {
                const hints = (Array.isArray(feedback) ? feedback : [feedback]).map(h =>
                    typeof h === 'string' ? { message: h } : h);
                byAnswer.set(answer, hints);
                for (const hint of hints) {
                    const id = hint.conceptId ?? hint.message;
                    if (concepts.has(id)) expect(hint).toEqual(concepts.get(id));
                    concepts.set(id, hint);
                }
            }
            for (let mask = 0; mask < 2 ** question.options.length; mask++) {
                const selected = question.options.filter((_, i) => mask & (1 << i)).map(o => o.value);
                const mismatches = question.options.filter(o =>
                    selected.includes(o.value) !== question.correctAnswers.includes(o.value));
                const correct = mismatches.length === 0;
                const message = buildSelectionErrorMessage(selected, question.correctAnswers,
                    correct ? question.successMessage! : question.incorrectMessage!, question.answerFeedback);
                if (!selected.length) {
                    expect(message).toBe('Bitte wählen Sie mindestens eine Antwort aus.');
                    continue;
                }
                if (correct) {
                    expect(message).toBe(`Anzahl der Fehler: 0.<br><br>${question.successMessage}`);
                    continue;
                }
                const triggered = new Set(mismatches.flatMap(o => byAnswer.get(o.value)!)
                    .map(h => h.conceptId ?? h.message));
                const ordered = [...triggered].map(id => concepts.get(id)!)
                    .sort((left, right) => (left.order ?? 0) - (right.order ?? 0));
                let lastPosition = -1;
                for (const hint of ordered) {
                    const position = message.indexOf(hint.message);
                    expect(position).toBeGreaterThan(lastPosition);
                    lastPosition = position;
                }
                expect(message.split('<br><br>').length - 1).toBeLessThanOrEqual(3);
                expect(message).not.toMatch(/answer\d|Antwort(?:möglichkeit)?\s*\d+/i);
                for (const [id, hint] of concepts) {
                    if (triggered.has(id)) expect(message.split(hint.message)).toHaveLength(2);
                    else expect(message).not.toContain(hint.message);
                }
                expect(message).toContain(`Anzahl der Fehler: ${mismatches.length}.`);
            }
        }
    );

    it.skipIf(numericQuestions.length === 0).each(numericQuestions.length ? numericQuestions : [null as unknown as NumericQuestion])('$questionId names its tolerance, its unit and the slips it explains', question => {
        expect(question.tolerance).toBeGreaterThan(0);
        expect(question.tolerance).toBeLessThan(0.15);       // the run's D is never within 15 % of the script's value
        expect(question.unitText).not.toMatch(/[<>$]/);
        expect(question.correctAnswerText).not.toMatch(/\d,\d|\de-?\d/);     // no number: it would be a readout of D
        for (const slip of question.slipHints ?? []) {
            expect(Math.abs(slip.factor - 1)).toBeGreaterThan(0.3);
            expect(slip.message).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
        }
    });

    // Spoiler rules (design_notes.md, section 4; the plan's section 7): no Θ formula for a lab body beyond the thin rod's
    // worked example, no ratio of the gyroscope's moments of inertia, Gl. 2.7 and 2.8 left to the protocol, footnote 2
    // unanswered, the predictions before the simulations that answer them.
    describe('never spoils the Auswertung', () => {
        const strings: string[] = [];
        const collect = (v: unknown): void => {
            if (typeof v === 'string') strings.push(v);
            else if (Array.isArray(v)) v.forEach(collect);
            else if (v && typeof v === 'object') Object.values(v).forEach(collect);
        };
        collect(definitions);
        CONTENT.forEach(collect);
        collect(GLOSSARY_TERMS.map(t => t.definition));
        const glossaryDir = join(process.cwd(), 'src/app/features/glossary_features');
        for (const t of GLOSSARY_TERMS) strings.push(readFileSync(join(glossaryDir, t.slug, `${t.slug}.ts`), 'utf8'));
        const all = strings.join('\n');

        it('gives no Θ formula of the lab bodies but the thin rod\'s (D3)', () => {
            // ½ m R² (disc, cylinder), ⅖ m R² (sphere), m a²/6 (cube), ½ m (r₁² + r₂²) (hollow cylinder), 2 m d² (dumbbell)
            const forbidden = /\\t?frac\{1\}\{2\}[\s\\,]*m[\s\\,]*R\^2|\\tfrac12[\s\\,]*m[\s\\,]*R\^2|\\t?frac\{2\}\{5\}|\\tfrac25|\\t?frac\{1\}\{6\}|\\tfrac16|r_1\^2\s*\+\s*r_2\^2|r_i\^2\s*\+\s*r_a\^2|2\s*m\s*d\^2/;
            for (const s of strings) expect(s).not.toMatch(forbidden);
            expect(all).toContain('\\tfrac{1}{12}');                       // the worked example is there
        });

        it('states no ratio of the gyroscope\'s moments of inertia, only their ordering', () => {
            for (const s of strings) expect(s).not.toMatch(/\\Theta_3\s*\/\s*\\Theta_1|\\Theta_1\s*\/\s*\\Theta_3|I_3\s*\/\s*I_1/);
            expect(all).toMatch(/\\Theta_1\$ quer zur\s+Figurenachse ist größer als \$\\Theta_3\$/);
        });

        it('leaves Gl. 2.7 and 2.8 to the protocol', () => {
            // Θ = r R m g / a − m r² and Θ = T² g z m / (4π²) − m z²
            for (const s of strings) {
                expect(s).not.toMatch(/\\frac\{r\s*R\s*m\s*g\}\{a\}|R\s*m\s*g\s*\/\s*a|-\s*m\s*r\^2/);
                expect(s).not.toMatch(/T\^2\s*g\s*z\s*m|-\s*m\s*z\^2/);
            }
            // p6 names both as the protocol's task, without showing them
            expect(all).toMatch(/Formel der Anleitung für \$\\\\?Theta\$ zusammenzusetzen, ist Ihre Aufgabe im Protokoll/);
            expect(all).toMatch(/Formel der Anleitung für \$\\\\?Theta\$ leiten Sie im Protokoll her/);
        });

        it('does not answer footnote 2 (D* to the right and to the left)', () => {
            for (const s of strings) expect(s).not.toMatch(/(rechts|links)[^.]*(verschieden|unterschiedlich)[^.]*(weil|da|denn)/i);
        });

        it('shows the labelled Part B only once the labelling task is solved', () => {
            const template = readFileSync(join(process.cwd(), 'src/app/features/learning_features/p1-setup/p1-setup.html'), 'utf8');
            const guard = template.indexOf("@if (solved['question2'])");
            expect(guard).toBeGreaterThan(template.indexOf('q.question2.questionId'));
            expect(template.indexOf('p1_setup/rad.svg')).toBeGreaterThan(guard);
        });
    });

    it.each(definitions)('$questionId contains valid mathematical expressions', question => {
        function check(value: unknown): void {
            if (typeof value === 'string') {
                for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g)) {
                    expect(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true })).not.toThrow();
                }
            } else if (Array.isArray(value)) value.forEach(check);
            else if (value && typeof value === 'object') Object.values(value).forEach(check);
        }
        check(question);
    });
});

describe('all single-choice learning questions in the rendered component', () => {
    let fixture: ComponentFixture<SingleChoice> | undefined;
    const tracking = { getQuestionResult: vi.fn(), trackQuestionResult: vi.fn() };
    beforeEach(async () => {
        tracking.getQuestionResult.mockReturnValue(undefined);
        tracking.trackQuestionResult.mockClear();
        await TestBed.configureTestingModule({
            imports: [SingleChoice], providers: [{ provide: ResultsTracking, useValue: tracking }]
        }).compileComponents();
        vi.useFakeTimers();
    });
    afterEach(() => {
        fixture?.destroy();
        vi.clearAllTimers();
        vi.useRealTimers();
    });
    it.each(definitions.filter((q): q is SingleChoiceQuestion => 'correctAnswer' in q))(
        '$questionId handles empty, every wrong option, success and success locking', question => {
            fixture = TestBed.createComponent(SingleChoice);
            for (const [name, value] of Object.entries(question)) fixture.componentRef.setInput(name, value);
            fixture.detectChanges();
            const component = fixture.componentInstance;
            const displayed = () => {
                fixture!.changeDetectorRef.markForCheck();
                fixture!.detectChanges();
                return fixture!.nativeElement.querySelector('.evaluation-result').textContent.trim();
            };
            component.evaluateAnswer();
            expect(component.resultMessage.toString()).toContain('Bitte wählen Sie eine Antwort aus.');
            for (const option of question.options.filter(o => o.value !== question.correctAnswer)) {
                const radio = [...fixture.nativeElement.querySelectorAll('input')].find(input => input.value === option.value)!;
                radio.click();
                component.evaluateAnswer();
                expect(component.isCorrect).toBe(false);
                expect(displayed()).toBe(question.answerFeedback![option.value]);
            }
            const correct = [...fixture.nativeElement.querySelectorAll('input')].find(input => input.value === question.correctAnswer)!;
            correct.click();
            component.evaluateAnswer();
            expect(component.isCorrect).toBe(true);
            expect(displayed()).toBe(question.successMessage);
            const count = tracking.trackQuestionResult.mock.calls.length;
            component.evaluateAnswer();
            expect(tracking.trackQuestionResult).toHaveBeenCalledTimes(count);
        }
    );
});
