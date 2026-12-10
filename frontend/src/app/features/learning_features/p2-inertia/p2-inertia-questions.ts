import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p2-inertia-1-abstand',
    question: 'Zwei gleiche Massenpunkte sitzen im Abstand $r$ links und rechts einer Drehachse. Sie werden auf den Abstand $2r$ nach außen geschoben. Wie ändert sich $\\Theta$?',
    options: [
        { value: 'answer1', label: 'Es wird viermal so groß.' },
        { value: 'answer2', label: 'Es wird doppelt so groß.' },
        { value: 'answer3', label: 'Es bleibt gleich, weil sich die Masse nicht ändert.' },
        { value: 'answer4', label: 'Es wird halb so groß.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Der Abstand von der Achse geht quadratisch ein: $\\Theta = 2\\,m\\,(2r)^2 = 4\\cdot 2\\,m\\,r^2$.',
    incorrectMessage: 'Setzen Sie beide Abstände in $\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$ ein.',
    answerFeedback: {
        answer2: 'In $\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$ steht der Abstand nicht einfach, sondern im Quadrat.',
        answer3: 'Die Masse allein bestimmt das Trägheitsmoment nicht. Was ändert sich in $\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$, wenn die Massen nach außen wandern?',
        answer4: 'Weiter außen laufen die Massen bei gleichem $\\omega$ schneller und tragen mehr Rotationsenergie. Wird der Körper dadurch leichter oder schwerer in Drehung zu versetzen?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p2-inertia-2-abhaengigkeit',
    question: 'Wovon hängt das Trägheitsmoment eines starren Körpers ab?',
    options: [
        { value: 'answer1', label: 'Von seiner Masse, von der Verteilung der Masse und von der Lage der Drehachse.' },
        { value: 'answer2', label: 'Nur von seiner Masse und seiner äußeren Form.' },
        { value: 'answer3', label: 'Von seiner Masse und davon, wie schnell er sich dreht.' },
        { value: 'answer4', label: 'Von dem Drehmoment, das auf ihn wirkt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'In $\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$ stehen die Massen und ihre Abstände von der Achse. Eine andere Achse bedeutet andere Abstände und damit ein anderes $\\Theta$.',
    incorrectMessage: 'Schauen Sie, welche Größen in $\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$ vorkommen.',
    answerFeedback: {
        answer2: 'Zwei Körper gleicher Form und Masse können verschiedene $\\Theta$ haben, etwa ein voller und ein hohler Zylinder. Und was ist mit der Achse?',
        answer3: 'Die Winkelgeschwindigkeit $\\omega$ steht nicht in $\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$. Wie die Masse in $p = m\\,v$ ist $\\Theta$ eine Eigenschaft des Körpers und seiner Achse, nicht der Bewegung.',
        answer4: 'Das Drehmoment bestimmt die Winkelbeschleunigung, $D = \\Theta\\,\\alpha$. $\\Theta$ selbst hängt davon nicht ab, so wenig wie die Masse von der Kraft.',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p2-inertia-3-erwartung-hantel',
    question: 'Erwartung: Eine Hantel besteht aus zwei schweren Gewichten an den Enden einer leichten Stange. Um welche Achse lässt sie sich am leichtesten in Drehung versetzen?',
    options: [
        { value: 'answer1', label: 'Um eine Achse längs der Stange.' },
        { value: 'answer2', label: 'Um eine Achse senkrecht zur Stange durch ihre Mitte.' },
        { value: 'answer3', label: 'Um eine Achse senkrecht zur Stange durch eines der Gewichte.' },
        { value: 'answer4', label: 'Um alle Achsen gleich leicht, denn die Masse ist dieselbe.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Längs der Stange liegen die Gewichte praktisch auf der Achse: Ihr Abstand $r_\\perp$ ist so klein wie ihr eigener Radius. Quer zur Stange laufen sie dagegen auf großen Kreisen. Prüfen Sie es in der Simulation.',
    incorrectMessage: 'Überlegen Sie für jede Achse, wie weit die beiden Gewichte von ihr entfernt sind.',
    answerFeedback: {
        answer2: 'Quer zur Stange durch die Mitte laufen beide Gewichte auf Kreisen mit dem halben Hantelabstand. Gibt es eine Achse, von der sie weniger weit entfernt sind?',
        answer3: 'Durch ein Gewicht hindurch sitzt dieses eine Gewicht auf der Achse, das andere aber läuft auf einem doppelt so großen Kreis. Gibt es eine Achse, die beiden nahe ist?',
        answer4: 'Nicht die Masse allein, sondern ihr Abstand von der Achse bestimmt $\\Theta$. Bei welcher Achse liegen beide Gewichte am nächsten?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p2-inertia-4-stab',
    question: 'Ein langer, dünner Stab: Um welche Achse durch seinen Schwerpunkt ist sein Trägheitsmoment am kleinsten?',
    options: [
        { value: 'answer1', label: 'Um seine Längsachse.' },
        { value: 'answer2', label: 'Um eine Achse quer zum Stab, weil er in dieser Richtung schmal ist.' },
        { value: 'answer3', label: 'Um alle Achsen durch den Schwerpunkt gleich.' },
        { value: 'answer4', label: 'Das hängt nur von seiner Länge ab, nicht von der Achse.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Um die Längsachse sind alle Massenelemente höchstens um den kleinen Radius des Stabs von der Achse entfernt. Ein langer Körper hat sein kleinstes Trägheitsmoment um seine lange Achse, nicht um die kurze.',
    incorrectMessage: 'Fragen Sie nicht, wie lang der Körper in einer Richtung ist, sondern wie weit seine Masse von der jeweiligen Achse entfernt liegt.',
    answerFeedback: {
        answer2: 'Dreht sich der Stab um eine Querachse, laufen seine Enden auf großen Kreisen. Wo liegt die Masse dagegen nahe an der Achse?',
        answer3: 'Das gilt nur für sehr symmetrische Körper. Beim Stab: Wie weit sind die Enden von einer Querachse entfernt und wie weit von der Längsachse?',
        answer4: 'Die Länge spielt eine Rolle, aber nur bei Achsen quer zum Stab. Um welche Achse fällt die Länge gar nicht ins Gewicht?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p2-inertia-5-hohlzylinder',
    question: 'Ein Vollzylinder und ein dünnwandiger Hohlzylinder haben dieselbe Masse und denselben Außenradius. Welcher hat um seine Symmetrieachse das größere Trägheitsmoment?',
    options: [
        { value: 'answer1', label: 'Der Hohlzylinder.' },
        { value: 'answer2', label: 'Der Vollzylinder.' },
        { value: 'answer3', label: 'Beide gleich, weil Masse und Außenradius gleich sind.' },
        { value: 'answer4', label: 'Das hängt von der Höhe der Zylinder ab.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Beim Hohlzylinder sitzt die ganze Masse außen, beim Vollzylinder ist sie bis zur Achse verteilt. Bei gleicher Masse ist $\\Theta$ des Hohlzylinders deshalb größer.',
    incorrectMessage: 'Vergleichen Sie, wie weit die Masse im Mittel von der Achse entfernt ist.',
    answerFeedback: {
        answer2: 'Der Vollzylinder hat Masse auch nahe der Achse, wo sie wenig beiträgt. Wo sitzt die Masse des Hohlzylinders?',
        answer3: 'Masse und Außenradius allein legen $\\Theta$ nicht fest. Entscheidend ist, wie weit die Masse von der Achse entfernt ist.',
        answer4: 'Um die Symmetrieachse spielt die Höhe keine Rolle: Jedes Massenelement behält seinen Abstand zur Achse, wenn man den Zylinder streckt.',
    },
};

export const question6: MultipleChoiceQuestion = {
    questionId: 'p2-inertia-6-stab-formel',
    question: 'Ein dünner Stab hat um eine Querachse durch seine Mitte $\\Theta = \\tfrac{1}{12}\\,m\\,l^2$. Welche Aussagen folgen daraus?',
    options: [
        { value: 'answer1', label: 'Bei doppelter Masse und gleicher Länge verdoppelt sich $\\Theta$.' },
        { value: 'answer2', label: 'Bei doppelter Länge und gleicher Masse vervierfacht sich $\\Theta$.' },
        { value: 'answer3', label: 'Um eine Querachse durch ein Ende ist $\\Theta$ größer als um die Querachse durch die Mitte.' },
        { value: 'answer4', label: 'Bei doppelter Länge und gleicher Masse verdoppelt sich $\\Theta$.' },
        { value: 'answer5', label: 'Die Formel gilt für jede Achse durch die Mitte des Stabs.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question6-container',
    successMessage: '$\\Theta$ ist proportional zur Masse und zum Quadrat der Länge. Und es hängt von der Achse ab: Durch ein Ende läuft das andere Ende auf einem doppelt so großen Kreis, $\\Theta$ wird größer. Wie viel größer, zeigt der Satz von Steiner im nächsten Kapitel.',
    incorrectMessage: 'Lesen Sie ab, wie $m$ und $l$ in $\\Theta = \\tfrac{1}{12}\\,m\\,l^2$ eingehen, und denken Sie an die Achse.',
    incompleteMessage: 'Lesen Sie ab, wie $m$ und $l$ in $\\Theta = \\tfrac{1}{12}\\,m\\,l^2$ eingehen, und denken Sie an die Achse.',
    answerFeedback: {
        answer1: 'Die Masse steht in $\\tfrac{1}{12}\\,m\\,l^2$ in der ersten Potenz.',
        answer2: 'Die Länge steht im Quadrat; jedes Massenelement ist doppelt so weit von der Achse entfernt.',
        answer3: 'Liegt die Achse am Ende, sind die meisten Massenelemente weiter von ihr entfernt als bei der Achse in der Mitte.',
        answer4: 'In $\\tfrac{1}{12}\\,m\\,l^2$ steht die Länge nicht in der ersten Potenz.',
        answer5: 'Um die Längsachse sind alle Massenelemente sehr nahe an der Achse; dort gilt die Formel nicht.',
    },
};
