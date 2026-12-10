import { LabelingQuestion, MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p1-setup-1-messgroesse',
    question: 'Welche Größe messen Sie in Teil A mit der Stoppuhr, um das Trägheitsmoment eines Probekörpers zu bestimmen?',
    options: [
        { value: 'answer1', label: 'Die Schwingungsdauer der Drehschwingung von Träger und Körper.' },
        { value: 'answer2', label: 'Die Zeit, bis der Körper nach einem Anstoß zur Ruhe kommt.' },
        { value: 'answer3', label: 'Die Zeit, die eine fallende Masse für einen Umlauf des Trägers braucht.' },
        { value: 'answer4', label: 'Die Zeit, bis die Spiralfeder nach dem Auslenken wieder entspannt ist.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Die Spiralfeder zieht den Träger mit dem Körper in die Ruhelage zurück; es entsteht eine Drehschwingung. Je größer das Trägheitsmoment, desto länger dauert eine Schwingung.',
    incorrectMessage: 'Überlegen Sie, welche Bewegung die Spiralfeder hervorruft, wenn Sie den Träger auslenken und loslassen.',
    answerFeedback: {
        answer2: 'Die Dämpfung ist im Drehgestell gering und wird nicht ausgewertet. Was wiederholt sich nach dem Loslassen in gleichen Zeitabständen?',
        answer3: 'Eine fallende Masse gehört zu Teil B und treibt dort das große Rad an, nicht den Träger.',
        answer4: 'Die Feder entspannt sich nicht und bleibt dann stehen: Sie schwingt mit dem Träger durch die Ruhelage hindurch hin und her.',
    },
};

export const question2: LabelingQuestion = {
    questionId: 'p1-setup-2-rad-beschriften',
    question: 'Beschriften Sie die nummerierten Teile des Aufbaus für Teil B.',
    imageSrc: 'assets/images/p1_setup/rad_beschriften.svg',
    imageAlt: 'Schema des Aufbaus für Teil B in der Seitenansicht mit fünf nummerierten Teilen: ein großes Speichenrad, ein kleines Rad auf seiner Achse, ein senkrecht hängender Faden, ein Gewicht am Fadenende und ein Gerät links neben der Felge',
    options: [
        { value: 'rim', label: 'Felge mit Registrierpapier' },
        { value: 'small', label: 'Kleines Rad für den Faden' },
        { value: 'thread', label: 'Faden' },
        { value: 'mass', label: 'Fallende Masse' },
        { value: 'marker', label: 'Zeitmarkengeber' },
        { value: 'spring', label: 'Spiralfeder' },
        { value: 'weight', label: 'Zusatzgewicht für das Pendel' },
    ],
    correctLabels: ['rim', 'small', 'thread', 'mass', 'marker'],
    markerFeedback: [
        'Teil 1 ist der äußere Ring des großen Rades. Worauf zeichnet der Zeitmarkengeber?',
        'Teil 2 sitzt auf derselben Achse wie das große Rad, hat aber einen viel kleineren Radius.',
        'Teil 3 verbindet das kleine Rad mit dem Gewicht darunter.',
        'Teil 4 hängt am Ende des Fadens und setzt alles in Bewegung, wenn Sie es loslassen.',
        'Teil 5 steht neben der Felge und berührt das Papier mit einem Draht.',
    ],
    containerId: 'question2-container',
    successMessage: 'Die fallende Masse zieht den Faden vom kleinen Rad ab und beschleunigt so das große Rad. Der Zeitmarkengeber zeichnet in festen Zeitabständen Marken auf das Papier der Felge.',
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p1-setup-3-scheibe',
    question: 'Wozu dienen die Scheibe mit Gradeinteilung und der Gewichtssatz in Teil A?',
    options: [
        { value: 'answer1', label: 'Mit bekannten Drehmomenten und den abgelesenen Ausschlägen bestimmen Sie die Winkelrichtgröße der Spiralfeder.' },
        { value: 'answer2', label: 'Die Scheibe ist ein weiterer Probekörper, dessen Trägheitsmoment Sie aus Schwingungen bestimmen.' },
        { value: 'answer3', label: 'Mit ihnen messen Sie die Masse der Probekörper.' },
        { value: 'answer4', label: 'Mit ihnen stellen Sie beim Tischchen die 15°-Schritte ein.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Ein angehängtes Gewicht übt über die Scheibe ein bekanntes Drehmoment aus, die Gradeinteilung zeigt den Ausschlag. Daraus folgt die Winkelrichtgröße, die Sie für alle Trägheitsmomente aus Teil A brauchen.',
    incorrectMessage: 'Überlegen Sie, was ein angehängtes Gewicht an der Spiralfeder bewirkt und was die Gradeinteilung dann anzeigt.',
    answerFeedback: {
        answer2: 'Zu den Probekörpern gehört zwar auch eine Scheibe, die Scheibe mit Gradeinteilung wird aber bei waagerechter Drillachse aufgesetzt, und Gewichte werden angehängt. Was messen Sie dabei?',
        answer3: 'Die Massen bestimmen Sie mit einer Waage. Die Gewichte hängen an der Scheibe und üben ein Drehmoment aus.',
        answer4: 'Das Tischchen hat seine eigene drehbare Vorrichtung. Die Scheibe mit Gradeinteilung zeigt einen Ausschlag unter einem angehängten Gewicht.',
    },
};

export const question4: MultipleChoiceQuestion = {
    questionId: 'p1-setup-4-teil-a',
    question: 'Welche Messungen brauchen Sie, um in Teil A das Trägheitsmoment eines Probekörpers aus seiner Schwingung zu bestimmen?',
    options: [
        { value: 'answer1', label: 'Die Schwingungsdauer mit dem Körper auf dem Träger.' },
        { value: 'answer2', label: 'Die Winkelrichtgröße der Spiralfeder aus der Messung mit der Scheibe.' },
        { value: 'answer3', label: 'Die Abstände der Zeitmarken auf dem Registrierpapier.' },
        { value: 'answer4', label: 'Den Radius des kleinen Rades für den Faden.' },
        { value: 'answer5', label: 'Die Schwingungsdauer des Rades mit dem Zusatzgewicht.' },
    ],
    correctAnswers: ['answer1', 'answer2'],
    containerId: 'question4-container',
    successMessage: 'Aus der Schwingungsdauer allein folgt noch kein Trägheitsmoment: Wie schnell der Körper schwingt, hängt auch davon ab, wie stark die Feder zurückzieht. Deshalb wird die Winkelrichtgröße vorab einmal bestimmt.',
    incorrectMessage: 'Ordnen Sie jede Messung einem Teil des Versuchs zu. Was braucht die Drehschwingung in Teil A?',
    incompleteMessage: 'Ordnen Sie jede Messung einem Teil des Versuchs zu. Was braucht die Drehschwingung in Teil A?',
    answerFeedback: {
        answer1: 'Was messen Sie mit der Stoppuhr, während der Körper auf dem Träger hin und her schwingt?',
        answer2: 'Die Schwingungsdauer hängt vom Trägheitsmoment und davon ab, wie stark die Feder zurückzieht. Woher kennen Sie die Federstärke?',
        answer3: 'Zeitmarken auf Papier gibt es nur am großen Rad in Teil B.',
        answer4: 'Das kleine Rad mit dem Faden gehört zum Rad in Teil B.',
        answer5: 'Das Zusatzgewicht macht das große Rad aus Teil B zum Pendel; mit dem Drehgestell hat es nichts zu tun.',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p1-setup-5-teil-b',
    question: 'Wodurch unterscheidet sich Teil B grundsätzlich von Teil A?',
    options: [
        { value: 'answer1', label: 'Das Rad dreht sich unter einem bekannten Drehmoment beschleunigt in eine Richtung, statt um eine Ruhelage zu schwingen.' },
        { value: 'answer2', label: 'In Teil B wird nicht das Trägheitsmoment bestimmt, sondern die Masse des Rades.' },
        { value: 'answer3', label: 'In Teil B dreht sich das Rad mit konstanter Winkelgeschwindigkeit.' },
        { value: 'answer4', label: 'In Teil B treibt eine Spiralfeder das Rad an.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'In Teil B wirkt über den Faden ein Drehmoment, und das Rad wird gleichmäßig schneller. Die Zeitmarken auf dem Papier zeigen, wie schnell: daraus folgt die Winkelbeschleunigung und daraus das Trägheitsmoment.',
    incorrectMessage: 'Vergleichen Sie, was in beiden Teilen das Drehmoment liefert und wie sich der Körper daraufhin bewegt.',
    answerFeedback: {
        answer2: 'Gesucht ist auch in Teil B das Trägheitsmoment, hier das des großen Rades.',
        answer3: 'Wenn die fallende Masse zieht, bleibt das Rad nicht gleich schnell. Was zeigen die Zeitmarken, wenn ihr Abstand wächst?',
        answer4: 'Eine Spiralfeder hat nur das Drehgestell in Teil A. Was zieht in Teil B am Rad?',
    },
};
