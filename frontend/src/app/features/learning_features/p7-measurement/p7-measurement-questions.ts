import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: MultipleChoiceQuestion = {
    questionId: 'p7-measurement-1-sorgfalt',
    question: 'Was gehört zu einer sorgfältigen Messung in diesem Versuch?',
    options: [
        { value: 'answer1', label: 'Vor dem Schwingen prüfen, dass die Spiralfeder das Gestell nicht berührt.' },
        { value: 'answer2', label: 'Den Zeitmarkengeber nach jeder Masse etwas verschieben.' },
        { value: 'answer3', label: 'Die Uhr beim Durchgang durch die Ruhelage starten und stoppen.' },
        { value: 'answer4', label: 'Den Träger möglichst weit auslenken, damit die Schwingung lange dauert.' },
        { value: 'answer5', label: 'Das Rad mehrere Umläufe laufen lassen, um mehr Marken zu bekommen.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question1-container',
    successMessage: 'Eine freie Feder, getrennte Spuren auf dem Papier und scharfe Zeitpunkte: Jede dieser Regeln schützt eine der Größen, aus denen das Trägheitsmoment folgt.',
    incorrectMessage: 'Fragen Sie bei jeder Regel, welche Messgröße sie schützt oder verdirbt.',
    incompleteMessage: 'Fragen Sie bei jeder Regel, welche Messgröße sie schützt oder verdirbt.',
    answerFeedback: {
        answer1: 'Eine anstoßende Feder macht das rücktreibende Drehmoment nichtlinear.',
        answer2: 'Sonst liegen die Marken verschiedener Massen in derselben Spur.',
        answer3: 'In der Ruhelage ist der Träger am schnellsten und der Zeitpunkt am schärfsten.',
        answer4: 'Die Schwingungsdauer hängt nicht von der Auslenkung ab, und bei großen Ausschlägen kann die Feder anschlagen.',
        answer5: 'Beim zweiten Umlauf fallen die Marken auf die des ersten.',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p7-measurement-2-tischchen',
    question: 'Für wie viele Stellungen des Tischchens messen Sie eine Schwingungsdauer, wenn Sie von 0° bis 180° in 15°-Schritten gehen?',
    options: [
        { value: 'answer1', label: '13' },
        { value: 'answer2', label: '12' },
        { value: 'answer3', label: '24' },
        { value: 'answer4', label: '7' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: '180° / 15° = 12 Schritte, also 13 Stellungen einschließlich 0° und 180°. Da 0° und 180° dieselbe Achse sind, ist die letzte zugleich eine Kontrolle der ersten.',
    incorrectMessage: 'Zählen Sie die Stellungen ab: 0°, 15°, 30° … bis 180°.',
    answerFeedback: {
        answer2: 'Das ist die Zahl der Schritte. Wie viele Stellungen gehören zu zwölf Schritten?',
        answer3: 'Das wären 15°-Schritte über den vollen Kreis. Gemessen wird nur bis 180°.',
        answer4: 'Das wären 30°-Schritte. Die Anleitung verlangt 15°.',
    },
};
