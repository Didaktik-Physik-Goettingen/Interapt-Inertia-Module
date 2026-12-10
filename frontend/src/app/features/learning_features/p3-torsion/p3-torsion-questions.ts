import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p3-torsion-1-drehmoment',
    question: 'An einem Faden im Abstand $r = 5\\,\\mathrm{cm}$ von der Achse hängt ein Gewicht mit $m = 20\\,\\mathrm{g}$. Welches Drehmoment übt es aus ($g = 9{,}81\\,\\mathrm{m/s^2}$)?',
    options: [
        { value: 'answer1', label: '$9{,}8\\cdot 10^{-3}\\,\\mathrm{N\\,m}$' },
        { value: 'answer2', label: '$9{,}8\\,\\mathrm{N\\,m}$' },
        { value: 'answer3', label: '$1{,}0\\cdot 10^{-3}\\,\\mathrm{N\\,m}$' },
        { value: 'answer4', label: '$0{,}98\\,\\mathrm{N\\,m}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: '$D = m\\,g\\,r = 0{,}020\\,\\mathrm{kg}\\cdot 9{,}81\\,\\mathrm{m/s^2}\\cdot 0{,}05\\,\\mathrm{m} \\approx 9{,}8\\cdot 10^{-3}\\,\\mathrm{N\\,m}$.',
    incorrectMessage: 'Rechnen Sie $D = m\\,g\\,r$ in SI-Einheiten: Masse in kg, Abstand in m.',
    answerFeedback: {
        answer2: 'Prüfen Sie die Einheiten: 20 g sind 0,020 kg und 5 cm sind 0,05 m.',
        answer3: 'Das Drehmoment ist Gewichtskraft mal Hebelarm. Haben Sie die Fallbeschleunigung $g$ berücksichtigt?',
        answer4: 'Ein Faktor 100 fehlt: Rechnen Sie den Abstand von Zentimeter in Meter um.',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p3-torsion-2-steigung',
    question: 'Sie tragen das Drehmoment $D = m\\,g\\,r$ gegen den Ausschlag $\\varphi$ (in rad) auf. Wie erhalten Sie die Winkelrichtgröße $D^*$?',
    options: [
        { value: 'answer1', label: 'Als Steigung der Ausgleichsgeraden durch die Messpunkte.' },
        { value: 'answer2', label: 'Als Achsenabschnitt der Ausgleichsgeraden.' },
        { value: 'answer3', label: 'Aus dem Messpunkt mit dem größten Gewicht allein.' },
        { value: 'answer4', label: 'Als Mittelwert der Ausschläge.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Mit $D = D^*\\,\\varphi$ ist $D^*$ die Steigung. Die Ausgleichsgerade über alle sechs Punkte mittelt die Ablesefehler und zeigt, ob der Zusammenhang wirklich linear ist.',
    incorrectMessage: 'Vergleichen Sie $D = D^*\\,\\varphi$ mit einer Geradengleichung $y = a\\,x + b$.',
    answerFeedback: {
        answer2: 'Ohne Drehmoment hat die Feder keinen Ausschlag. Welcher Teil der Geradengleichung entspricht dann $D^*$?',
        answer3: 'Ein einzelner Punkt hängt an einem einzigen Ablesefehler und zeigt nicht, ob die Feder linear arbeitet. Wozu dienen dann die sechs Gewichte?',
        answer4: 'Der Mittelwert der Ausschläge hängt davon ab, welche Gewichte Sie gewählt haben, und hat die falsche Einheit für $D^*$.',
    },
};

export const question3: MultipleChoiceQuestion = {
    questionId: 'p3-torsion-3-statisch',
    question: 'Worauf achten Sie bei der statischen Messung der Winkelrichtgröße?',
    options: [
        { value: 'answer1', label: 'Die Spiralfeder darf das Gestell nicht berühren.' },
        { value: 'answer2', label: 'Sie messen für ein Drehmoment nach rechts und eines nach links.' },
        { value: 'answer3', label: 'Für $D^*$ in $\\mathrm{N\\,m/rad}$ rechnen Sie den Ausschlag ins Bogenmaß um.' },
        { value: 'answer4', label: 'Die Drillachse steht dabei senkrecht, wie beim Schwingen.' },
        { value: 'answer5', label: 'Je schwerer die Gewichte, desto besser, auch wenn die Feder dabei anschlägt.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question3-container',
    successMessage: 'Die Feder muss frei arbeiten, damit das Drehmoment proportional zum Winkel bleibt. Beide Drehrichtungen werden gemessen, wie es die Anleitung verlangt, und der Winkel geht im Bogenmaß ein.',
    incorrectMessage: 'Gehen Sie die Schritte der Messung durch: Aufbau, Gewichte, Ablesen und Umrechnen.',
    incompleteMessage: 'Gehen Sie die Schritte der Messung durch: Aufbau, Gewichte, Ablesen und Umrechnen.',
    answerFeedback: {
        answer1: 'Was passiert mit dem rücktreibenden Drehmoment, wenn die Feder irgendwo anstößt?',
        answer2: 'Die Anleitung lässt beide Richtungen messen, rechts und diametral links.',
        answer3: 'Die Gradeinteilung zeigt Grad; die Einheit $\\mathrm{N\\,m/rad}$ verlangt Bogenmaß.',
        answer4: 'Damit ein Gewicht über den Faden ein Drehmoment ausübt, muss die Scheibe senkrecht stehen. Wie liegt dann die Achse?',
        answer5: 'Schlägt die Feder an, ist der Zusammenhang nicht mehr linear. Wählen Sie die Gewichte so, dass das nicht geschieht.',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p3-torsion-4-erwartung-ring',
    question: 'Erwartung: Eine Scheibe und ein Ring haben dieselbe Masse und denselben Außenradius. Beide schwingen nacheinander auf dem Träger. Welcher Körper schwingt langsamer?',
    options: [
        { value: 'answer1', label: 'Der Ring.' },
        { value: 'answer2', label: 'Die Scheibe.' },
        { value: 'answer3', label: 'Beide gleich schnell, weil Masse und Außenradius gleich sind.' },
        { value: 'answer4', label: 'Das hängt davon ab, wie weit man sie auslenkt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Beim Ring sitzt die Masse außen; sein Trägheitsmoment ist größer, und mit $T = 2\\pi\\sqrt{\\Theta/D^*}$ dauert eine Schwingung länger. Prüfen Sie es in der Simulation.',
    incorrectMessage: 'Vergleichen Sie zuerst die Trägheitsmomente, dann setzen Sie sie in $T = 2\\pi\\sqrt{\\Theta/D^*}$ ein.',
    answerFeedback: {
        answer2: 'Bei der Scheibe ist die Masse bis zur Mitte verteilt. Welcher der beiden Körper hat das größere Trägheitsmoment?',
        answer3: 'Masse und Außenradius allein legen das Trägheitsmoment nicht fest. Wo sitzt die Masse jeweils?',
        answer4: 'In $T = 2\\pi\\sqrt{\\Theta/D^*}$ kommt die Auslenkung nicht vor. Was unterscheidet die beiden Körper?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p3-torsion-5-amplitude',
    question: 'Hängt die Schwingungsdauer von der Auslenkung ab?',
    options: [
        { value: 'answer1', label: 'Nein, solange die Feder linear arbeitet: Das rücktreibende Drehmoment wächst proportional zum Winkel.' },
        { value: 'answer2', label: 'Ja, bei größerer Auslenkung dauert die Schwingung länger, weil der Weg länger ist.' },
        { value: 'answer3', label: 'Ja, bei größerer Auslenkung ist die Schwingung schneller vorbei.' },
        { value: 'answer4', label: 'Nur bei leichten Körpern.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Bei doppelter Auslenkung ist auch das Drehmoment doppelt so groß, der Körper wird doppelt so stark beschleunigt und legt den doppelten Weg in derselben Zeit zurück. Das gilt nur, solange die Feder nicht anschlägt.',
    incorrectMessage: 'Vergleichen Sie, wie sich bei größerer Auslenkung der Weg und das rücktreibende Drehmoment ändern.',
    answerFeedback: {
        answer2: 'Der Weg wird länger, aber das Drehmoment der Feder wächst im selben Verhältnis. Was folgt daraus für die Zeit?',
        answer3: 'Mit dem stärkeren Drehmoment wird der Körper schneller, er hat aber auch einen längeren Weg. Was gleicht sich aus?',
        answer4: 'In $T = 2\\pi\\sqrt{\\Theta/D^*}$ steht keine Auslenkung, für keinen Körper.',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'p3-torsion-6-zehn-perioden',
    question: 'Warum messen Sie die Dauer von 10 bis 20 Schwingungen statt einer einzigen?',
    options: [
        { value: 'answer1', label: 'Die Reaktionszeit beim Starten und Stoppen fällt nur einmal an; auf eine Schwingung umgerechnet wird ihr Einfluss viel kleiner.' },
        { value: 'answer2', label: 'Die Schwingung wird mit der Zeit gleichmäßiger.' },
        { value: 'answer3', label: 'Eine einzelne Schwingung ist für eine Stoppuhr zu lang.' },
        { value: 'answer4', label: 'So mittelt sich die Abhängigkeit von der Auslenkung heraus.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Eine Unsicherheit von etwa 0,2 s beim Drücken der Uhr ist bei einer Schwingung von 2 s groß, bei 20 Schwingungen in 40 s aber nur ein halbes Prozent.',
    incorrectMessage: 'Überlegen Sie, wie oft die Unsicherheit beim Drücken der Uhr in eine Messung über viele Schwingungen eingeht.',
    answerFeedback: {
        answer2: 'Die Schwingung ist von Anfang an harmonisch. Was wird bei einer längeren Messung kleiner?',
        answer3: 'Eine Schwingung dauert hier etwa eine bis drei Sekunden; das lässt sich messen. Aber wie genau?',
        answer4: 'Die Schwingungsdauer hängt bei freier Feder nicht von der Auslenkung ab. Welcher Fehler steckt in jeder Zeitmessung?',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 'p3-torsion-7-ruhelage',
    question: 'In welchem Moment starten und stoppen Sie die Uhr am besten?',
    options: [
        { value: 'answer1', label: 'Beim Durchgang durch die Ruhelage, wenn der Träger am schnellsten ist.' },
        { value: 'answer2', label: 'Am Umkehrpunkt, wenn der Träger kurz stillsteht.' },
        { value: 'answer3', label: 'Beim Loslassen, und gestoppt wird nach Gefühl.' },
        { value: 'answer4', label: 'Der Zeitpunkt spielt keine Rolle.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'In der Ruhelage bewegt sich die Marke am Träger am schnellsten an der Zeigermarke vorbei; der Moment ist scharf. Eine Markierung am Gestell hilft, ihn zu erkennen.',
    incorrectMessage: 'An welcher Stelle der Schwingung lässt sich der Zeitpunkt am schärfsten erkennen?',
    answerFeedback: {
        answer2: 'Am Umkehrpunkt ändert sich die Lage kaum; wann genau er erreicht ist, lässt sich schlecht erkennen.',
        answer3: 'Beim Loslassen ist die Hand noch im Spiel, und ein Stopp nach Gefühl macht die Zeit unbestimmt.',
        answer4: 'Er spielt eine Rolle: Je schärfer der Moment, desto kleiner die Unsicherheit. Wo ist der Träger am schnellsten?',
    },
};
