// ── Page 1: Trägheitsmoment und Richtung ───────────────────────────────────

export const ellipsoidText1a = `
    Bisher drehte sich der Körper um eine feste Achse, und $L = \\Theta\\,\\omega$ war eine Gleichung zwischen Zahlen. Allgemein
    sind Drehimpuls $\\vec L = \\sum_i \\vec r_i \\times \\vec p_i$ und Winkelgeschwindigkeit $\\vec\\omega$ Vektoren, und mit
    $\\vec v_i = \\vec\\omega\\times\\vec r_i$ (Gl. 2.3 der Anleitung) folgt für jede Komponente von $\\vec L$ ein linearer
    Ausdruck in allen drei Komponenten von $\\vec\\omega$. Die neun Koeffizienten bilden den
    <a data-glossary="inertia-tensor" class="glossary-link">Trägheitstensor</a>. $\\vec L$ und $\\vec\\omega$ zeigen deshalb im
    Allgemeinen nicht in dieselbe Richtung.
`;

export const ellipsoidText1b = `
    Jeder starre Körper hat aber drei aufeinander senkrechte Richtungen, die
    <a data-glossary="principal-axis" class="glossary-link">Hauptträgheitsachsen</a> $A$, $B$, $C$. Dreht er sich um eine
    von ihnen, sind $\\vec L$ und $\\vec\\omega$ parallel. In Komponenten längs dieser Achsen (Gl. 2.4):
    $$L_A = \\Theta_A\\,\\omega_A ,\\qquad L_B = \\Theta_B\\,\\omega_B ,\\qquad L_C = \\Theta_C\\,\\omega_C .$$
    $\\Theta_A$, $\\Theta_B$, $\\Theta_C$ sind die <a data-glossary="principal-moment" class="glossary-link">Hauptträgheitsmomente</a>.
    Sie legen das Trägheitsmoment um <em>jede</em> Achse durch den Schwerpunkt fest: Bildet die Achse die Winkel
    $\\alpha$, $\\beta$, $\\gamma$ mit den Hauptachsen, dann ist
`;

export const ellipsoidText1c = `
    $$\\Theta = \\Theta_A\\cos^2\\alpha + \\Theta_B\\cos^2\\beta + \\Theta_C\\cos^2\\gamma .$$
    Drei Zahlen und drei Richtungen beschreiben also, wie sich der Körper um jede Achse durch den Schwerpunkt dreht.
    Bei symmetrischen Körpern liegen die Hauptachsen auf den Symmetrieachsen.
`;


// ── Page 2: Das Ellipsoid ──────────────────────────────────────────────────

export const ellipsoidText2a = `
    Die Formel lässt sich anschaulich machen. Tragen Sie vom Schwerpunkt aus in jede Achsrichtung eine Strecke der Länge
    $1/\\sqrt{\\Theta}$ ab, wobei $\\Theta$ das Trägheitsmoment um diese Achse ist. Die Endpunkte liegen auf einer
    geschlossenen Fläche, dem <a data-glossary="inertia-ellipsoid" class="glossary-link">Trägheitsellipsoid</a>: Mit
    $x = \\cos\\alpha/\\sqrt\\Theta$ usw. wird aus der Formel oben
    $$\\Theta_A\\,x^2 + \\Theta_B\\,y^2 + \\Theta_C\\,z^2 = 1 ,$$
    die Gleichung eines Ellipsoids mit den Halbachsen $1/\\sqrt{\\Theta_A}$, $1/\\sqrt{\\Theta_B}$, $1/\\sqrt{\\Theta_C}$
    längs der Hauptachsen. Die Anleitung schreibt dasselbe in Gl. 2.5–2.6 für den ebenen Fall auf.
`;

export const ellipsoidText2b = `
    In der Simulation steckt ein Quader mit den Kantenverhältnissen 1 : 2 : 4 auf der senkrechten Drehachse, umgeben von
    seinem Ellipsoid (grün). Der grüne Strich zeigt den Radius des Ellipsoids längs der Drehachse, also $1/\\sqrt{\\Theta}$
    um diese Achse. Neigen und drehen Sie den Quader auf seiner Halterung, sodass die Achse durch verschiedene Richtungen
    des Körpers läuft, und vergleichen Sie die Länge des Radius mit der Form des Körpers. Der Schalter „Hauptachsen“ zeigt
    die drei Hauptachsen.
`;

export const ellipsoidText2c = `
    <strong>Langer Körper, langes Ellipsoid.</strong> Längs der langen Kante liegt die Masse nahe an der Achse, $\\Theta$ ist
    klein und $1/\\sqrt{\\Theta}$ groß. Das Ellipsoid ähnelt deshalb grob der Form des Körpers, ist aber runder. Ein großes
    Trägheitsmoment bedeutet einen kurzen Radius.
`;


// ── Page 3: Erwartung: der Würfel ──────────────────────────────────────────

export const ellipsoidText3a = `
    Im Versuch messen Sie den Würfel zweimal: um eine Achse durch die Mitten zweier gegenüberliegender Flächen und um eine
    Achse durch zwei gegenüberliegende Ecken, die Raumdiagonale. Bevor Sie die Simulation ansehen, eine Erwartung:
`;

export const ellipsoidText3b = `
    In der Simulation steckt ein homogener Würfel auf der Drehachse. Neigen Sie ihn von der Flächenachse (0°) bis zur
    Raumdiagonale (54,7°) und darüber hinaus, und beobachten Sie den Radius des Ellipsoids längs der Achse.
`;

export const ellipsoidText3c = `
    Beim Würfel sind wegen seiner Symmetrie alle drei Hauptträgheitsmomente gleich. Sein Ellipsoid ist deshalb eine Kugel,
    und mit $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ ist $\\Theta$ für jede Achse durch den Schwerpunkt gleich groß.
    Dass Ecken weiter vom Schwerpunkt entfernt sind, wird durch andere Teile des Würfels ausgeglichen, die näher an der
    Raumdiagonale liegen. Ob Ihre Messung das bestätigt, zeigt Ihr Protokoll.
`;


// ── Page 4: Das Polardiagramm ──────────────────────────────────────────────

export const ellipsoidText4a = `
    Beim Tischchen dreht eine Vorrichtung den Körper so, dass alle Drehachsen in einer Ebene liegen; eine Hauptachse ($C$)
    steht senkrecht auf all diesen Achsen. Sie messen die Schwingungsdauer für Achsen, die in 15°-Schritten von 0° bis 180°
    gegeneinander verdreht sind, und berechnen daraus jeweils $\\Theta$. Für die Auswertung (A3) tragen Sie $1/\\sqrt{\\Theta}$
    in einem <a data-glossary="polar-diagram" class="glossary-link">Polardiagramm</a> auf: den Winkel als Richtung,
    $1/\\sqrt{\\Theta}$ als Abstand vom Mittelpunkt.
`;

export const ellipsoidText4b = `
    Ein Polardiagramm von $1/\\sqrt{\\Theta}$ für einen erfundenen Körper. Gefüllte Punkte: gemessen von 0° bis 180°; hohle
    Punkte: dieselben Werte um 180° gedreht. Die Punkte liegen auf einer Ellipse; ihre längste und ihre kürzeste
    Ausdehnung zeigen die Hauptachsen.
`;

export const ellipsoidText4c = `
    Die Punkte liegen auf dem Schnitt des Ellipsoids mit der Ebene der Achsen, einer Ellipse
    $\\xi^2/a^2 + \\eta^2/b^2 = 1$ (Gl. 2.6). Ihre Halbachsen $a$ und $b$ liegen in Richtung der Hauptachsen $A$ und $B$, und
    es gilt $\\Theta_A = 1/a^2$, $\\Theta_B = 1/b^2$. Da eine Achse unter $\\alpha$ und unter $\\alpha + 180°$ dieselbe ist,
    ergänzen die um 180° gedrehten Punkte die zweite Hälfte der Ellipse.
`;

export const ellipsoidText4d = `
    Üben Sie das Verfahren in der Simulation, an einem Übungskörper aus zwei verschiedenen gekreuzten Hanteln (nicht am
    Tischchen). Stellen Sie mit dem Regler „Drehwinkel“ nacheinander die 15°-Schritte ein: Zu jedem Winkel erscheint im
    Diagramm ein Punkt. Wo liegen die Hauptachsen?
`;

export const ellipsoidText4e = `
    Die Hauptachsen müssen nicht bei 0° und 90° liegen: Die Skala der Vorrichtung ist willkürlich. Lesen Sie die Richtung
    der längsten Ausdehnung der Ellipse ab, nicht die des ersten Messpunkts.
`;
