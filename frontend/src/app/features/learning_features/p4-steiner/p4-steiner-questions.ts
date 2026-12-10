import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p4-steiner-1-formel',
    question: 'Ein Körper der Masse $m$ hat um eine Achse durch seinen Schwerpunkt das Trägheitsmoment $\\Theta_S$. Wie groß ist es um eine dazu parallele Achse im Abstand $d$?',
    options: [
        { value: 'answer1', label: '$\\Theta_S + m\\,d^2$' },
        { value: 'answer2', label: '$\\Theta_S - m\\,d^2$' },
        { value: 'answer3', label: '$\\Theta_S + m\\,d$' },
        { value: 'answer4', label: '$m\\,d^2$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Zum Trägheitsmoment um den Schwerpunkt kommt der Beitrag der ganzen Masse im Abstand $d$ hinzu, als ob sie dort als Massenpunkt säße.',
    incorrectMessage: 'Gehen Sie die Herleitung durch: Welche drei Terme entstehen, und welcher fällt weg?',
    answerFeedback: {
        answer2: 'Kann das Trägheitsmoment kleiner werden, wenn die Achse vom Schwerpunkt wegrückt und die Masse im Mittel weiter von ihr entfernt ist?',
        answer3: 'Prüfen Sie die Einheiten: Ein Trägheitsmoment hat $\\mathrm{kg\\,m^2}$.',
        answer4: 'Das wäre der Beitrag eines Massenpunkts. Der Körper hat aber auch eine Ausdehnung um seinen Schwerpunkt.',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p4-steiner-2-minimum',
    question: 'Von allen Achsen, die zu einer gegebenen Richtung parallel sind: Um welche ist das Trägheitsmoment am kleinsten?',
    options: [
        { value: 'answer1', label: 'Um die Achse durch den Schwerpunkt.' },
        { value: 'answer2', label: 'Um die Achse durch den Rand des Körpers.' },
        { value: 'answer3', label: 'Um alle gleich, weil die Richtung dieselbe ist.' },
        { value: 'answer4', label: 'Um die Achse durch den schwersten Teil des Körpers.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Für jede andere Achse kommt $m\\,d^2 > 0$ hinzu. Darum ist die Achse durch den Schwerpunkt der Bezug, von dem aus $d$ gemessen wird.',
    incorrectMessage: 'Schauen Sie in $\\Theta = \\Theta_S + m\\,d^2$, wann der zweite Term am kleinsten ist.',
    answerFeedback: {
        answer2: 'Am Rand ist $d$ groß. Wo ist $d = 0$?',
        answer3: 'Die Richtung allein legt das Trägheitsmoment nicht fest; der Abstand vom Schwerpunkt kommt hinzu.',
        answer4: 'Nicht der schwerste Teil, sondern der Schwerpunkt des ganzen Körpers ist der Bezug. Ist $d = 0$ dort?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p4-steiner-3-zwei-achsen',
    question: 'Ein Stab der Masse $m$ dreht sich um zwei parallele Achsen auf derselben Seite seines Schwerpunkts, im Abstand $d_1$ und $d_2 > d_1$ davon. Um wie viel ist $\\Theta_2$ größer als $\\Theta_1$?',
    options: [
        { value: 'answer1', label: '$m\\,(d_2^2 - d_1^2)$' },
        { value: 'answer2', label: '$m\\,(d_2 - d_1)^2$' },
        { value: 'answer3', label: '$m\\,d_2^2$' },
        { value: 'answer4', label: 'Gar nicht, denn keine der beiden Achsen geht durch den Schwerpunkt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Beide Trägheitsmomente bezieht man auf den Schwerpunkt: $\\Theta_1 = \\Theta_S + m\\,d_1^2$ und $\\Theta_2 = \\Theta_S + m\\,d_2^2$. Der Abstand der beiden Achsen voneinander ist dabei nicht der Steiner-Abstand.',
    incorrectMessage: 'Schreiben Sie $\\Theta_1$ und $\\Theta_2$ einzeln mit dem Satz von Steiner hin und bilden Sie die Differenz.',
    answerFeedback: {
        answer2: 'Der Satz von Steiner gilt zwischen einer Achse durch den Schwerpunkt und einer parallelen. Ist eine der beiden Achsen eine Schwerpunktachse?',
        answer3: 'Das wäre der Unterschied zwischen der Achse durch den Schwerpunkt und der zweiten Achse. Die erste Achse liegt aber auch schon außerhalb.',
        answer4: 'Der Satz von Steiner verbindet jede Achse mit der parallelen Schwerpunktachse. Wenden Sie ihn auf beide Achsen an.',
    },
};

export const question4: MultipleChoiceQuestion = {
    questionId: 'p4-steiner-4-diagramm',
    question: 'Was zeigt das Diagramm $\\Theta/\\Theta_S$ über $d^2$ in der Simulation?',
    options: [
        { value: 'answer1', label: 'Die Punkte liegen auf einer Geraden.' },
        { value: 'answer2', label: 'Der kleinste Wert liegt bei $d = 0$ und ist 1.' },
        { value: 'answer3', label: 'Je größer der Achsabstand, desto länger die Schwingungsdauer.' },
        { value: 'answer4', label: 'Die Gerade geht durch den Ursprung.' },
        { value: 'answer5', label: '$\\Theta$ wächst proportional zum Achsabstand $d$.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question4-container',
    successMessage: '$\\Theta/\\Theta_S = 1 + (m/\\Theta_S)\\,d^2$ ist über $d^2$ eine Gerade mit dem Wert 1 bei $d = 0$. Mit wachsendem $\\Theta$ wird die Schwingung langsamer.',
    incorrectMessage: 'Vergleichen Sie die Punkte mit $\\Theta/\\Theta_S = 1 + (m/\\Theta_S)\\,d^2$ und achten Sie auf die Achse des Diagramms.',
    incompleteMessage: 'Vergleichen Sie die Punkte mit $\\Theta/\\Theta_S = 1 + (m/\\Theta_S)\\,d^2$ und achten Sie auf die Achse des Diagramms.',
    answerFeedback: {
        answer1: 'Aufgetragen ist über $d^2$, nicht über $d$. Wie sieht $1 + (m/\\Theta_S)\\,d^2$ über $d^2$ aus?',
        answer2: 'Bei $d = 0$ dreht sich der Stab um seinen Schwerpunkt.',
        answer3: 'Ein größeres Trägheitsmoment bei gleicher Feder bedeutet nach $T = 2\\pi\\sqrt{\\Theta/D^*}$ eine längere Schwingungsdauer.',
        answer4: 'Auch um den Schwerpunkt hat der Stab ein Trägheitsmoment. Welchen Wert hat $\\Theta/\\Theta_S$ bei $d = 0$?',
        answer5: '$d$ geht im Quadrat ein. Deshalb ist über $d^2$ aufgetragen.',
    },
};
