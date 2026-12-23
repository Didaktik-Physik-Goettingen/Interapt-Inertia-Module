import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-1-fadenkraft',
    question: 'Die Masse fällt beschleunigt nach unten. Wie groß ist die Kraft $F$ im Faden?',
    options: [
        { value: 'answer1', label: 'Kleiner als die Gewichtskraft $m\\,g$.' },
        { value: 'answer2', label: 'Genau gleich der Gewichtskraft $m\\,g$.' },
        { value: 'answer3', label: 'Größer als die Gewichtskraft $m\\,g$, weil sie das schwere Rad antreibt.' },
        { value: 'answer4', label: 'Null, denn die Masse fällt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Aus $m\\,g - F = m\\,a_m$ folgt $F = m\\,(g - a_m) < m\\,g$. Nur wenn die Masse ruht oder gleichförmig fällt, ist $F = m\\,g$.',
    incorrectMessage: 'Stellen Sie die Bewegungsgleichung für die Masse auf: Welche Kräfte wirken, und in welche Richtung wird sie beschleunigt?',
    answerFeedback: {
        answer2: 'Wären Gewichtskraft und Fadenkraft gleich, wäre die Gesamtkraft auf die Masse null. Könnte sie dann beschleunigt fallen?',
        answer3: 'Wäre die Fadenkraft größer als die Gewichtskraft, würde die Masse nach oben beschleunigt.',
        answer4: 'Dann fiele die Masse frei mit $g$, und das Rad würde nicht angetrieben. Was zieht am Rad?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-2-radien',
    question: 'Das Papier auf der Felge (Radius $R$) bewegt sich mit der Beschleunigung $a$. Wie groß ist die Beschleunigung $a_m$ der fallenden Masse am kleinen Rad (Radius $r$)?',
    options: [
        { value: 'answer1', label: '$a_m = a\\,r/R$' },
        { value: 'answer2', label: '$a_m = a$' },
        { value: 'answer3', label: '$a_m = a\\,R/r$' },
        { value: 'answer4', label: '$a_m = g$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Beide Räder sitzen auf derselben Achse und haben dieselbe Winkelbeschleunigung $\\alpha$. Also $a = \\alpha\\,R$ und $a_m = \\alpha\\,r$.',
    incorrectMessage: 'Beide Räder drehen sich gemeinsam. Was haben sie gemeinsam, und wie hängt eine Bahnbeschleunigung vom Radius ab?',
    answerFeedback: {
        answer2: 'Gleich ist die Winkelbeschleunigung beider Räder, nicht die Bahnbeschleunigung. Welcher Radius ist größer?',
        answer3: 'Das kleine Rad hat den kleineren Radius; sein Umfang bewegt sich langsamer als die Felge.',
        answer4: 'Die Masse fällt nicht frei, der Faden bremst sie.',
    },
};

export const question3: MultipleChoiceQuestion = {
    questionId: 'p6-acceleration-3-gleichungen',
    question: 'Welche Gleichungen gelten für den Versuch, wenn die Lagerreibung vernachlässigt wird?',
    options: [
        { value: 'answer1', label: '$F\\,r = \\Theta\\,\\alpha$ für das Rad.' },
        { value: 'answer2', label: '$m\\,g - F = m\\,a_m$ für die Masse.' },
        { value: 'answer3', label: '$a = \\alpha\\,R$ für das Papier auf der Felge.' },
        { value: 'answer4', label: '$F = m\\,g$ für den Faden.' },
        { value: 'answer5', label: '$m\\,g\\,R = \\Theta\\,\\alpha$ für das Rad.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question3-container',
    successMessage: 'Drei Gleichungen für drei Unbekannte: $F$, $\\alpha$ und $a_m$, dazu $a_m = \\alpha\\,r$. Zusammengesetzt ergeben sie die Formel der Anleitung für $\\Theta$; das ist Ihre Aufgabe im Protokoll.',
    incorrectMessage: 'Prüfen Sie jede Gleichung: Welche Kraft wirkt an welchem Hebelarm, und welche Beschleunigung gehört zu welchem Radius?',
    incompleteMessage: 'Prüfen Sie jede Gleichung: Welche Kraft wirkt an welchem Hebelarm, und welche Beschleunigung gehört zu welchem Radius?',
    answerFeedback: {
        answer1: 'Am Rad greift nur der Faden an, mit der Kraft $F$ am Hebelarm $r$.',
        answer2: 'Auf die Masse wirken Gewichtskraft nach unten und Fadenkraft nach oben.',
        answer3: 'Das Papier sitzt auf der Felge im Abstand $R$ von der Achse.',
        answer4: 'Die Masse fällt beschleunigt; die Fadenkraft ist kleiner als ihr Gewicht.',
        answer5: 'Der Faden greift am kleinen Rad an, nicht an der Felge, und er zieht mit $F$, nicht mit $m\\,g$.',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-4-abstaende',
    question: 'Wie ändern sich die Abstände aufeinanderfolgender Zeitmarken auf Ihrem Streifen?',
    options: [
        { value: 'answer1', label: 'Sie wachsen von Marke zu Marke um denselben Betrag.' },
        { value: 'answer2', label: 'Sie sind alle gleich groß.' },
        { value: 'answer3', label: 'Sie wachsen quadratisch mit der Zeit.' },
        { value: 'answer4', label: 'Sie werden kleiner, weil das Rad gebremst wird.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Mit $\\Delta s_n = a\\,\\Delta t\\,(t_n - \\Delta t/2)$ wächst jeder Abstand gegenüber dem vorigen um $a\\,\\Delta t^2$. Über der Zeit aufgetragen liegen die Abstände auf einer Geraden.',
    incorrectMessage: 'Vergleichen Sie die Abstände in Ihrer Tabelle und das Diagramm darunter.',
    answerFeedback: {
        answer2: 'Gleiche Abstände bedeuten eine konstante Geschwindigkeit. Das Rad wird aber schneller.',
        answer3: 'Quadratisch wächst der Weg $s(t)$ seit dem Loslassen. Der Abstand zweier Marken ist die Differenz zweier solcher Wege.',
        answer4: 'Die fallende Masse treibt das Rad die ganze Zeit an; die Reibung ist klein dagegen.',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-5-steigung',
    question: 'Sie tragen die Abstände $\\Delta s_n$ über der Zeit auf. Wie erhalten Sie die Beschleunigung $a$ des Papiers?',
    options: [
        { value: 'answer1', label: 'Aus der Steigung der Ausgleichsgeraden, geteilt durch $\\Delta t = 0{,}1\\,\\mathrm{s}$.' },
        { value: 'answer2', label: 'Die Steigung ist $a$ selbst.' },
        { value: 'answer3', label: 'Aus einer einzigen Marke mit $a = 2s/t^2$, wobei $t$ die Zeit seit dem Loslassen ist.' },
        { value: 'answer4', label: 'Aus dem Achsenabschnitt der Ausgleichsgeraden.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Die Steigung von $\\Delta s_n$ über $t_n$ ist $a\\,\\Delta t$. Die lineare Regression über viele Marken mittelt die Ablesefehler.',
    incorrectMessage: 'Lesen Sie in $\\Delta s_n = a\\,\\Delta t\\,(t_n - \\Delta t/2)$ ab, was vor $t_n$ steht.',
    answerFeedback: {
        answer2: 'Prüfen Sie die Einheiten: $\\Delta s$ in m über $t$ in s hat die Steigung in m/s. Was fehlt zu m/s²?',
        answer3: 'Sie wissen nicht, wie lange nach dem Loslassen die erste Marke kam; $t$ seit dem Loslassen ist unbekannt. Die Abstände über der Zeit brauchen das nicht.',
        answer4: 'Der Achsenabschnitt hängt davon ab, wann die erste Marke nach dem Loslassen kam. Welche Größe der Geraden hängt nur von $a$ ab?',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-6-ein-umlauf',
    question: 'Warum zeichnen Sie pro Masse nur einen Umlauf des Rades auf?',
    options: [
        { value: 'answer1', label: 'Beim zweiten Umlauf fielen die Marken auf die des ersten; man könnte sie nicht mehr auseinanderhalten.' },
        { value: 'answer2', label: 'Nach einem Umlauf ist der Faden ganz abgewickelt.' },
        { value: 'answer3', label: 'Nach einem Umlauf wird die Beschleunigung null.' },
        { value: 'answer4', label: 'Der Zeitmarkengeber zeichnet nur eine Sekunde lang.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Der Draht sitzt an einer festen Stelle und zeichnet auf jeden Umlauf neue Marken an dieselbe Spur. Für die nächste Masse wird er etwas verschoben.',
    incorrectMessage: 'Überlegen Sie, wohin der Draht beim zweiten Umlauf zeichnet.',
    answerFeedback: {
        answer2: 'Die Fadenlänge ist nicht der Grund; die Anleitung begründet es mit den Marken. Wohin fallen die Marken beim zweiten Umlauf?',
        answer3: 'Solange die Masse fällt, bleibt das Drehmoment und damit die Beschleunigung gleich.',
        answer4: 'Der Zeitmarkengeber zeichnet, solange er eingeschaltet ist. Was geschieht auf dem Papier, wenn das Rad weiterläuft?',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-7-gegenueber',
    question: 'Warum messen Sie die Pendelschwingung mit dem Zusatzgewicht an zwei gegenüberliegenden Speichen?',
    options: [
        { value: 'answer1', label: 'Eine kleine Unwucht des Rades wirkt in den beiden Stellungen entgegengesetzt; ihr Einfluss hebt sich im Mittel heraus.' },
        { value: 'answer2', label: 'Um die Zahl der Messwerte zu verdoppeln, ohne Grund in der Physik.' },
        { value: 'answer3', label: 'Weil das Rad in einer Stellung schneller schwingt, wenn das Gewicht oben sitzt.' },
        { value: 'answer4', label: 'Um das Trägheitsmoment des Zusatzgewichts herauszumitteln.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Liegt der Schwerpunkt des Rades selbst ein wenig neben der Achse, verstärkt er das rücktreibende Drehmoment in der einen Stellung und schwächt es in der anderen.',
    incorrectMessage: 'Denken Sie an ein Rad, das selbst nicht perfekt ausgewuchtet ist.',
    answerFeedback: {
        answer2: 'Eine zweite Messung an derselben Speiche hätte das auch getan. Was ist an der gegenüberliegenden Speiche anders?',
        answer3: 'Das Rad schwingt immer um die Stellung, in der das Gewicht unten hängt. Was unterscheidet die beiden Speichen sonst?',
        answer4: 'Das Trägheitsmoment des Zusatzgewichts ist an beiden Speichen gleich; es mittelt sich nicht heraus, sondern muss abgezogen werden.',
    },
};

export const question8: SingleChoiceQuestion = {
    questionId: 'p6-acceleration-8-was-schwingt',
    question: 'Welches Trägheitsmoment bestimmt die Schwingungsdauer des Rades mit Zusatzgewicht?',
    options: [
        { value: 'answer1', label: 'Das des Rades plus das des Zusatzgewichts, beide um die Radachse.' },
        { value: 'answer2', label: 'Nur das des Rades.' },
        { value: 'answer3', label: 'Nur das des Zusatzgewichts um die Radachse.' },
        { value: 'answer4', label: 'Das des Zusatzgewichts um seinen eigenen Schwerpunkt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question8-container',
    successMessage: 'Rad und Zusatzgewicht schwingen gemeinsam um die Radachse. Für das Rad allein ziehen Sie den Beitrag des Zusatzgewichts ab, den der Satz von Steiner liefert.',
    incorrectMessage: 'Welche Körper bewegen sich bei der Schwingung, und um welche Achse?',
    answerFeedback: {
        answer2: 'Das Zusatzgewicht schwingt mit, im Abstand $z$ von der Achse. Trägt es nichts bei?',
        answer3: 'Das Rad schwingt mit; es ist der größte Teil der Masse, die sich dreht.',
        answer4: 'Das Zusatzgewicht dreht sich nicht um seinen eigenen Schwerpunkt, sondern läuft mit dem Rad auf einem Kreis um die Radachse.',
    },
};
