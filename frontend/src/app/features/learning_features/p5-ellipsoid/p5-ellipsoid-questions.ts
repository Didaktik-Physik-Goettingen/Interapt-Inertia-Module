import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-1-hauptachsen-quader',
    question: 'Ein homogener Quader hat drei verschiedene Kantenlängen. Wo liegen seine Hauptträgheitsachsen durch den Schwerpunkt?',
    options: [
        { value: 'answer1', label: 'Parallel zu den drei Kanten, also senkrecht zu je zwei gegenüberliegenden Flächen.' },
        { value: 'answer2', label: 'Längs der vier Raumdiagonalen.' },
        { value: 'answer3', label: 'Ein Quader hat nur eine Hauptachse, die längste Kante.' },
        { value: 'answer4', label: 'In jeder beliebigen Richtung, weil der Quader homogen ist.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Der Quader ist zu drei Ebenen symmetrisch; die Hauptachsen stehen senkrecht auf diesen Symmetrieebenen und laufen damit parallel zu den Kanten.',
    incorrectMessage: 'Hauptachsen liegen bei symmetrischen Körpern auf den Symmetrieachsen. Welche Symmetrieachsen hat ein Quader?',
    answerFeedback: {
        answer2: 'Es gibt immer genau drei aufeinander senkrechte Hauptachsen. Stehen die Raumdiagonalen eines Quaders senkrecht aufeinander?',
        answer3: 'Jeder starre Körper hat drei aufeinander senkrechte Hauptachsen.',
        answer4: 'Das gilt nur, wenn alle drei Hauptträgheitsmomente gleich sind. Sind sie das bei drei verschiedenen Kanten?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-2-formel-ebene',
    question: 'Eine Achse liegt in der Ebene der Hauptachsen $A$ und $B$ und bildet mit $A$ den Winkel $\\alpha$. Wie groß ist das Trägheitsmoment um diese Achse?',
    options: [
        { value: 'answer1', label: '$\\Theta = \\Theta_A\\cos^2\\alpha + \\Theta_B\\sin^2\\alpha$' },
        { value: 'answer2', label: '$\\Theta = \\Theta_A\\cos\\alpha + \\Theta_B\\sin\\alpha$' },
        { value: 'answer3', label: '$\\Theta = \\tfrac12(\\Theta_A + \\Theta_B)$' },
        { value: 'answer4', label: '$\\Theta = \\Theta_A\\cos^2\\alpha + \\Theta_B\\cos^2\\alpha$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Mit $\\beta = 90° - \\alpha$ und $\\gamma = 90°$ ist $\\cos\\beta = \\sin\\alpha$ und $\\cos\\gamma = 0$. Für $\\alpha = 0$ ergibt sich $\\Theta_A$, für $\\alpha = 90°$ $\\Theta_B$.',
    incorrectMessage: 'Setzen Sie die Winkel zu den drei Hauptachsen in $\\Theta = \\Theta_A\\cos^2\\alpha + \\Theta_B\\cos^2\\beta + \\Theta_C\\cos^2\\gamma$ ein.',
    answerFeedback: {
        answer2: 'Die Kosinus stehen in der Formel im Quadrat. Prüfen Sie zum Beispiel $\\alpha = 45°$: Darf $\\Theta$ größer werden als das größere der beiden Hauptträgheitsmomente?',
        answer3: 'Das gilt nur bei $\\alpha = 45°$. Was muss bei $\\alpha = 0$ herauskommen?',
        answer4: 'Welchen Winkel bildet die Achse mit $B$, wenn sie mit $A$ den Winkel $\\alpha$ bildet?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-3-langer-koerper',
    question: 'In welcher Richtung ist das Ellipsoid des Quaders am längsten?',
    options: [
        { value: 'answer1', label: 'Längs der längsten Kante: Um diese Achse ist das Trägheitsmoment am kleinsten.' },
        { value: 'answer2', label: 'Längs der kürzesten Kante: Dort ist das Trägheitsmoment am größten.' },
        { value: 'answer3', label: 'Längs einer Raumdiagonale, weil der Körper dort am weitesten reicht.' },
        { value: 'answer4', label: 'In allen Richtungen gleich, das Ellipsoid eines Quaders ist eine Kugel.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Der Radius des Ellipsoids ist $1/\\sqrt{\\Theta}$. Längs der langen Kante liegt die Masse nahe an der Achse, $\\Theta$ ist klein und der Radius groß.',
    incorrectMessage: 'Der Radius in einer Richtung ist $1/\\sqrt{\\Theta}$ um die Achse in dieser Richtung. Wo ist $\\Theta$ am kleinsten?',
    answerFeedback: {
        answer2: 'Ein großes $\\Theta$ bedeutet einen kleinen Radius $1/\\sqrt{\\Theta}$.',
        answer3: 'Das Ellipsoid zeigt nicht die Ausdehnung des Körpers, sondern $1/\\sqrt{\\Theta}$. Seine längste Achse ist eine Hauptachse.',
        answer4: 'Das gilt nur, wenn alle Hauptträgheitsmomente gleich sind. Beim Quader 1 : 2 : 4 zeigt die Simulation etwas anderes.',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-4-radius',
    question: 'Für eine Achse A ist der Radius des Ellipsoids halb so lang wie für eine Achse B. Wie verhalten sich die Trägheitsmomente?',
    options: [
        { value: 'answer1', label: '$\\Theta$ um A ist viermal so groß wie um B.' },
        { value: 'answer2', label: '$\\Theta$ um A ist doppelt so groß wie um B.' },
        { value: 'answer3', label: '$\\Theta$ um A ist halb so groß wie um B.' },
        { value: 'answer4', label: '$\\Theta$ um A ist ein Viertel von dem um B.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Aus $r = 1/\\sqrt{\\Theta}$ folgt $\\Theta = 1/r^2$: Der halbe Radius bedeutet das vierfache Trägheitsmoment.',
    incorrectMessage: 'Lösen Sie $r = 1/\\sqrt{\\Theta}$ nach $\\Theta$ auf.',
    answerFeedback: {
        answer2: 'Der Radius ist $1/\\sqrt{\\Theta}$, nicht $1/\\Theta$. Welche Potenz von $r$ steckt in $\\Theta$?',
        answer3: 'Ein kürzerer Radius bedeutet ein größeres Trägheitsmoment, nicht ein kleineres.',
        answer4: 'Prüfen Sie die Richtung: Ein kurzer Radius gehört zu einem großen $\\Theta$.',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-5-erwartung-wuerfel',
    question: 'Erwartung: Wie verhalten sich die Trägheitsmomente eines homogenen Würfels um die Achse durch zwei Flächenmitten und um die Raumdiagonale?',
    options: [
        { value: 'answer1', label: 'Sie sind gleich.' },
        { value: 'answer2', label: 'Um die Raumdiagonale ist es größer, weil die Ecken weiter außen liegen.' },
        { value: 'answer3', label: 'Um die Flächenachse ist es größer.' },
        { value: 'answer4', label: 'Das hängt von der Masse des Würfels ab.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Die drei Hauptachsen des Würfels sind gleichwertig, also auch die drei Hauptträgheitsmomente. Was daraus für jede andere Achse folgt, zeigt die Simulation.',
    incorrectMessage: 'Überlegen Sie, welche Hauptachsen der Würfel hat und wie sich ihre Trägheitsmomente unterscheiden.',
    answerFeedback: {
        answer2: 'Die Ecken liegen weiter außen, aber andere Teile des Würfels liegen dafür näher an der Diagonale. Vergleichen Sie die drei Hauptträgheitsmomente und setzen Sie sie in die Formel für eine beliebige Achse ein.',
        answer3: 'Um die Flächenachse sind die Ecken zwar näher, aber vergleichen Sie lieber die drei Hauptträgheitsmomente des Würfels.',
        answer4: 'Die Masse steckt in beiden Trägheitsmomenten in gleicher Weise; das Verhältnis hängt nicht von ihr ab.',
    },
};

export const question6: MultipleChoiceQuestion = {
    questionId: 'p5-ellipsoid-6-kugelfoermig',
    question: 'Welche homogenen Körper haben um ihren Schwerpunkt eine Kugel als Trägheitsellipsoid?',
    options: [
        { value: 'answer1', label: 'Eine Kugel.' },
        { value: 'answer2', label: 'Ein Würfel.' },
        { value: 'answer3', label: 'Ein Zylinder, dessen Höhe gleich seinem Durchmesser ist.' },
        { value: 'answer4', label: 'Ein Quader mit den Kanten 1 : 2 : 4.' },
        { value: 'answer5', label: 'Eine dünne Scheibe.' },
    ],
    correctAnswers: ['answer1', 'answer2'],
    containerId: 'question6-container',
    successMessage: 'Kugel und Würfel haben drei gleichwertige Hauptachsen und damit drei gleiche Hauptträgheitsmomente. Ein Zylinder sieht von außen ebenmäßig aus, um seine Symmetrieachse ist $\\Theta$ aber ein anderes als quer dazu.',
    incorrectMessage: 'Prüfen Sie für jeden Körper, ob die drei Hauptträgheitsmomente gleich sind.',
    incompleteMessage: 'Prüfen Sie für jeden Körper, ob die drei Hauptträgheitsmomente gleich sind.',
    answerFeedback: {
        answer1: 'Bei der Kugel sieht jede Achse durch den Mittelpunkt gleich aus.',
        answer2: 'Der Würfel hat drei gleichwertige Hauptachsen; was folgt daraus für das Ellipsoid?',
        answer3: 'Ein Zylinder hat eine ausgezeichnete Achse, seine Symmetrieachse. Ist es selbstverständlich, dass das Trägheitsmoment um sie genauso groß ist wie quer dazu, nur weil Höhe und Durchmesser gleich sind?',
        answer4: 'Drei verschiedene Kanten ergeben drei verschiedene Hauptträgheitsmomente, wie die Simulation zeigt.',
        answer5: 'Um die Scheibenachse liegt jede Masse im Abstand ihres Radius; um einen Durchmesser liegt ein Teil der Masse nahe an der Achse. Sind die Trägheitsmomente gleich?',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-7-ablesen',
    question: 'Im Polardiagramm von $1/\\sqrt{\\Theta}$ hat die Ellipse die große Halbachse $a$ und die kleine $b$. Wie erhalten Sie daraus die beiden Hauptträgheitsmomente in dieser Ebene?',
    options: [
        { value: 'answer1', label: '$\\Theta_A = 1/a^2$ und $\\Theta_B = 1/b^2$; das kleinere gehört zur großen Halbachse.' },
        { value: 'answer2', label: '$\\Theta_A = a^2$ und $\\Theta_B = b^2$.' },
        { value: 'answer3', label: '$\\Theta_A = 1/a$ und $\\Theta_B = 1/b$.' },
        { value: 'answer4', label: 'Aus dem ersten und dem letzten Messpunkt, bei 0° und bei 180°.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Aufgetragen ist $1/\\sqrt{\\Theta}$; also ist $\\Theta = 1/r^2$ für jeden Radius, auch für die Halbachsen. Das kleinere Hauptträgheitsmoment liegt in Richtung der großen Halbachse.',
    incorrectMessage: 'Aufgetragen ist $r = 1/\\sqrt{\\Theta}$. Lösen Sie nach $\\Theta$ auf und wenden Sie das auf die Halbachsen an.',
    answerFeedback: {
        answer2: 'Der Abstand vom Mittelpunkt ist nicht $\\sqrt{\\Theta}$, sondern $1/\\sqrt{\\Theta}$.',
        answer3: 'Die Wurzel fehlt: Aus $r = 1/\\sqrt{\\Theta}$ folgt $\\Theta = 1/r^2$.',
        answer4: '0° und 180° sind dieselbe Achse, und die Skala der Vorrichtung ist willkürlich. Die Hauptachsen liegen dort, wo die Ellipse am längsten und am kürzesten ist.',
    },
};

export const question8: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-8-180-grad',
    question: 'Warum genügt es, die Achse von 0° bis 180° zu drehen, um die ganze Ellipse zu erhalten?',
    options: [
        { value: 'answer1', label: 'Die Achse unter $\\alpha$ und die unter $\\alpha + 180°$ sind dieselbe Achse, mit demselben Trägheitsmoment.' },
        { value: 'answer2', label: 'Weil das Tischchen nur einen halben Kreis als Skala hat.' },
        { value: 'answer3', label: 'Von 180° bis 360° wiederholen sich die Werte in umgekehrter Reihenfolge, das reicht nicht für eine Ellipse.' },
        { value: 'answer4', label: 'Die zweite Hälfte der Ellipse ist eine andere Hauptachse und wird nicht gebraucht.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question8-container',
    successMessage: 'Eine Achse hat keine Pfeilspitze: Um 180° gedreht ist sie dieselbe Gerade. Jeder Messpunkt liefert daher zwei Punkte der Ellipse, gegenüberliegend.',
    incorrectMessage: 'Was ändert sich an einer Drehachse, wenn man sie um 180° dreht?',
    answerFeedback: {
        answer2: 'Die Skala ist nicht der Grund. Was ist eine Achse, die um 180° gedreht wurde?',
        answer3: 'Die Werte wiederholen sich in derselben Reihenfolge, weil es dieselben Achsen sind.',
        answer4: 'Die zweite Hälfte ist die Spiegelung der ersten am Mittelpunkt; sie ergänzt die Ellipse, ohne neue Messungen zu brauchen.',
    },
};

export const question9: SingleChoiceQuestion = {
    questionId: 'p5-ellipsoid-9-uebungskoerper',
    question: 'Bei welchem Drehwinkel liegt beim Übungskörper die längste Ausdehnung der Ellipse, also die Hauptachse mit dem kleinsten Trägheitsmoment?',
    options: [
        { value: 'answer1', label: 'Bei etwa 160°.' },
        { value: 'answer2', label: 'Bei etwa 70°.' },
        { value: 'answer3', label: 'Bei 0°, beim ersten Messpunkt.' },
        { value: 'answer4', label: 'Bei 90°.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question9-container',
    successMessage: 'Die Punkte bei 150° und 165° liegen am weitesten außen; die Hauptachse liegt dazwischen. Senkrecht dazu, bei etwa 70°, ist die Ellipse am kürzesten: dort liegt das größere Hauptträgheitsmoment dieser Ebene.',
    incorrectMessage: 'Stellen Sie alle Winkel von 0° bis 180° ein und suchen Sie die Punkte mit dem größten Abstand vom Mittelpunkt.',
    answerFeedback: {
        answer2: 'Dort liegen die Punkte am nächsten am Mittelpunkt. Ein kleiner Abstand bedeutet ein großes $\\Theta$.',
        answer3: 'Der Nullpunkt der Skala ist willkürlich. Vergleichen Sie die Abstände aller Punkte vom Mittelpunkt.',
        answer4: 'Die Hauptachsen müssen nicht bei 0° und 90° liegen. Wo liegen die Punkte am weitesten außen?',
    },
};
