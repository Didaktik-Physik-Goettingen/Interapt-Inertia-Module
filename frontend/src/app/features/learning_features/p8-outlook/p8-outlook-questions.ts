import { SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p8-outlook-1-parallel',
    question: 'Ein Körper dreht sich um eine feste Achse. Wann zeigen $\\vec L$ und $\\vec\\omega$ in dieselbe Richtung?',
    options: [
        { value: 'answer1', label: 'Wenn die Drehachse eine Hauptachse ist, oder bei einem Körper, dessen Ellipsoid eine Kugel ist.' },
        { value: 'answer2', label: 'Immer, denn $\\vec L = \\Theta\\,\\vec\\omega$.' },
        { value: 'answer3', label: 'Nur wenn sich der Körper schnell genug dreht.' },
        { value: 'answer4', label: 'Nur wenn die Achse senkrecht steht.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Nur dort steht die Tangentialebene des Ellipsoids senkrecht zur Achse. Bei einer Kugel ist das in jeder Richtung so.',
    incorrectMessage: 'Denken Sie an die Tangentialebene des Ellipsoids im Durchstoßpunkt der Achse und an die Simulation.',
    answerFeedback: {
        answer2: 'Mit dem Trägheitstensor ist $\\Theta\\,\\vec\\omega$ im Allgemeinen nicht parallel zu $\\vec\\omega$, wie die Simulation zeigt.',
        answer3: 'Die Richtung von $\\vec L$ hängt nicht von der Drehzahl ab, nur seine Länge. Was haben Sie in der Simulation verändert, damit die Pfeile zusammenfielen?',
        answer4: 'Die Achse stand in der Simulation immer senkrecht. Was mussten Sie am Körper ändern?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p8-outlook-2-lager',
    question: 'Warum muss das Lager ein Drehmoment aufbringen, wenn sich ein Körper gleichmäßig um eine Achse dreht, die keine Hauptachse ist?',
    options: [
        { value: 'answer1', label: '$\\vec L$ läuft mit dem Körper um die Achse und ändert dabei ständig seine Richtung.' },
        { value: 'answer2', label: 'Weil die Drehung gleichmäßig ist, ändert sich nichts; das Lager braucht kein Drehmoment.' },
        { value: 'answer3', label: 'Das Lager muss die Reibung ausgleichen.' },
        { value: 'answer4', label: 'Die Schwerkraft zieht den Körper aus der Achse.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Auch bei gleichbleibender Drehzahl ändert $\\vec L$ seine Richtung, und $\\mathrm{d}\\vec L/\\mathrm{d}t = \\vec D$ verlangt ein Drehmoment. Es steht senkrecht auf $\\vec L$ und auf der Achse.',
    incorrectMessage: 'Beobachten Sie in der Simulation den Pfeil $\\vec L$ während einer Umdrehung.',
    answerFeedback: {
        answer2: 'Der Betrag von $\\vec L$ bleibt gleich, aber auch eine Richtungsänderung ist eine Änderung.',
        answer3: 'Auch ohne Reibung bräuchte es dieses Drehmoment. Was geschieht mit $\\vec L$ während einer Umdrehung?',
        answer4: 'Die Drehachse geht durch den Schwerpunkt; die Schwerkraft erzeugt hier kein Drehmoment.',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p8-outlook-3-rad',
    question: 'Welche Form hat das Trägheitsellipsoid eines flachen Rades um seinen Mittelpunkt?',
    options: [
        { value: 'answer1', label: 'Längs der Radachse abgeplattet, weil das Trägheitsmoment um die Radachse am größten ist.' },
        { value: 'answer2', label: 'Längs der Radachse lang gestreckt, wie eine Zigarre.' },
        { value: 'answer3', label: 'Eine Kugel, weil das Rad rund ist.' },
        { value: 'answer4', label: 'Eine flache Scheibe in der Ebene des Rades, genau wie das Rad.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Großes Trägheitsmoment, kurzer Radius: Längs der Radachse ist das Ellipsoid am kürzesten. Quer dazu sind alle Richtungen gleichwertig.',
    incorrectMessage: 'Um welche Achse ist das Trägheitsmoment des Rades am größten, und wie lang ist dort der Radius $1/\\sqrt{\\Theta}$?',
    answerFeedback: {
        answer2: 'Lang gestreckt wäre es in Richtung des kleinsten Trägheitsmoments. Ist das beim Rad die Radachse?',
        answer3: 'Rund ist das Rad nur in seiner Ebene. Ist das Trägheitsmoment um die Radachse dasselbe wie um einen Durchmesser?',
        answer4: 'Das Ellipsoid ähnelt der Form des Körpers nur grob und ist viel runder als ein flaches Rad.',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p8-outlook-4-unterstuetzungspunkt',
    question: 'Der Kreisel im Labor dreht sich um seinen Unterstützungspunkt, weit vom Rad entfernt. Wie verhalten sich dort die Hauptträgheitsmomente $\\Theta_1$ (quer zur Figurenachse) und $\\Theta_3$ (um die Figurenachse)?',
    options: [
        { value: 'answer1', label: '$\\Theta_1 > \\Theta_3$: Der Satz von Steiner fügt quer zur Figurenachse viel hinzu.' },
        { value: 'answer2', label: '$\\Theta_3 > \\Theta_1$, wie beim Rad um seinen Mittelpunkt.' },
        { value: 'answer3', label: '$\\Theta_1 = \\Theta_3$, denn der Kreisel ist symmetrisch.' },
        { value: 'answer4', label: 'Um den Unterstützungspunkt gibt es keine Hauptachsen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Rad, Achse und Ausgleichsgewicht liegen weit vom Unterstützungspunkt entfernt auf der Figurenachse. Um eine Achse quer dazu tragen sie mit $m\\,d^2$ bei, um die Figurenachse nicht.',
    incorrectMessage: 'Wenden Sie den Satz von Steiner einmal für eine Achse quer zur Figurenachse und einmal für die Figurenachse selbst an.',
    answerFeedback: {
        answer2: 'Das gilt um den Mittelpunkt des Rades. Was ändert sich, wenn der Drehpunkt weit entfernt auf der Figurenachse liegt?',
        answer3: 'Symmetrisch heißt hier: $\\Theta_1 = \\Theta_2$ quer zur Figurenachse. Mit $\\Theta_3$ hat das nichts zu tun.',
        answer4: 'Um jeden Punkt eines starren Körpers gibt es drei Hauptachsen; beim Kreisel ist eine davon die Figurenachse.',
    },
};
