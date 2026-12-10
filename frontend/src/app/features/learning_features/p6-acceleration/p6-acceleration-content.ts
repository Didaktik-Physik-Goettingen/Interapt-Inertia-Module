// ── Page 1: Drehmoment und Winkelbeschleunigung ────────────────────────────

export const accelText1a = `
    In Teil B hängt eine Masse $m$ an einem Faden, der auf das kleine Rad (Radius $r$) gewickelt ist. Lassen Sie sie los,
    fällt sie und wickelt den Faden ab; das große Rad mit dem Registrierpapier auf der Felge (Radius $R$) dreht sich mit.
    Um das Trägheitsmoment $\\Theta$ des Rades zu bestimmen, brauchen Sie die Gleichungen für beide Körper.
`;

export const accelText1b = `
    Kräfte und Drehmoment in Teil B. Auf die Masse wirken ihre Gewichtskraft $m\\,g$ und die Fadenkraft $F$; auf das Rad
    wirkt die Fadenkraft am Hebelarm $r$.
`;

export const accelText1c = `
    <ul>
        <li><strong>Die Masse</strong> wird nach unten beschleunigt. Die Gewichtskraft zieht nach unten, der Faden hält sie mit
            der Kraft $F$ nach oben: $m\\,g - F = m\\,a_m$.</li>
        <li><strong>Das Rad</strong> wird durch das Drehmoment des Fadens beschleunigt, $D = F\\,r$. Mit
            $D = \\Theta\\,\\alpha$ gilt $F\\,r = \\Theta\\,\\alpha$, wenn die Lagerreibung klein ist.</li>
        <li><strong>Die Verbindung:</strong> Der Faden rollt ohne Schlupf ab. Die Masse fällt so schnell, wie sich der Umfang
            des kleinen Rades bewegt, $a_m = \\alpha\\,r$; das Papier auf der Felge bewegt sich mit $a = \\alpha\\,R$.</li>
    </ul>
`;

export const accelText1d = `
    <strong>Die Fadenkraft ist kleiner als die Gewichtskraft</strong>, solange die Masse beschleunigt fällt. Wäre $F = m\\,g$,
    hinge die Masse im Gleichgewicht und fiele gar nicht schneller. Diese drei Gleichungen zur Formel für $\\Theta$
    (Gl. 2.7 der Anleitung) zusammenzusetzen, ist Ihre Aufgabe im Protokoll.
`;


// ── Page 2: Der Papierstreifen ─────────────────────────────────────────────

export const accelText2a = `
    Der Zeitmarkengeber zeichnet alle $\\Delta t = 0{,}1\\,\\mathrm{s}$ eine Marke auf das Papier. Weil das Drehmoment konstant
    ist, ist es auch die Beschleunigung $a$ des Papiers, und sein Weg seit dem Loslassen ist $s(t) = \\tfrac12\\,a\\,t^2$.
    Der Abstand zweier aufeinanderfolgender Marken ist
    $$\\Delta s_n = s(t_n) - s(t_n - \\Delta t) = a\\,\\Delta t\\,\\Big(t_n - \\frac{\\Delta t}{2}\\Big) .$$
    Die Abstände wachsen also linear mit der Zeit, mit der Steigung $a\\,\\Delta t$. Über der Zeit aufgetragen liegen sie auf
    einer Geraden; aus ihrer Steigung folgt $a$ (Auswertung B1). Wann genau die erste Marke nach dem Loslassen kam, ist dafür
    gleichgültig: Es verschiebt die Gerade, ändert aber nicht ihre Steigung.
`;

export const accelText2b = `
    In der Simulation zeichnet der Zeitmarkengeber links am Rad die Marken auf. Wählen Sie eine Masse und lassen Sie sie
    los. Nach einem Umlauf wird das Rad angehalten, und der Papierstreifen liegt flach unter dem Rad, mit einem Maßstab.
    Klicken Sie mindestens sechs aufeinanderfolgende Marken an: Die Tabelle zeigt ihre Positionen, so genau, wie sich ein
    Maßstab ablesen lässt, und die Abstände; das Diagramm darunter trägt die Abstände über der Zeit auf. Jeder neue Durchgang
    verschiebt den Zeitmarkengeber ein Stück über das Papier, wie im Labor.
`;

export const accelText2c = `
    <strong>Ein Umlauf pro Masse.</strong> Dreht sich das Rad weiter, zeichnet der Draht über die Marken des ersten Umlaufs;
    welche Marke zu welchem Umlauf gehört, lässt sich dann kaum noch erkennen. Für die nächste Masse wird der Zeitmarkengeber
    etwas verschoben, damit die Spuren auf dem Papier getrennt bleiben.
`;


// ── Page 3: Das Rad als Pendel ─────────────────────────────────────────────

export const accelText3a = `
    Die zweite Methode in Teil B macht das Rad zum <a data-glossary="physical-pendulum" class="glossary-link">physikalischen
    Pendel</a>. Ein Zusatzgewicht der Masse $m$ wird im Abstand $z$ von der Achse am Rand einer Speiche befestigt. Das
    ausgewuchtete Rad allein bliebe in jeder Stellung stehen; erst das Zusatzgewicht verschiebt den Schwerpunkt aus der
    Achse, und seine Gewichtskraft zieht das Rad in die Stellung zurück, in der das Gewicht unten hängt. Für kleine
    Auslenkungen schwingt das Rad harmonisch.
`;

export const accelText3b = `
    <ul>
        <li><strong>Was schwingt:</strong> das Rad und das Zusatzgewicht gemeinsam. Das Trägheitsmoment in der Schwingungsdauer
            ist die Summe aus dem des Rades und dem des Zusatzgewichts um die Radachse, und für das Zusatzgewicht hilft der
            <a data-glossary="parallel-axis" class="glossary-link">Satz von Steiner</a>.</li>
        <li><strong>Was zurücktreibt:</strong> die Gewichtskraft des Zusatzgewichts am Hebelarm, der von der Auslenkung
            abhängt.</li>
        <li><strong>Zwei gegenüberliegende Speichen:</strong> Kein Rad ist perfekt ausgewuchtet. Eine kleine
            <a data-glossary="imbalance" class="glossary-link">Unwucht</a> verstärkt das rücktreibende Drehmoment in der einen
            Stellung und schwächt es in der gegenüberliegenden; aus beiden Messungen zusammen hebt sich ihr Einfluss in erster
            Näherung heraus.</li>
    </ul>
    Die Formel für $\\Theta$ (Gl. 2.8 der Anleitung) leiten Sie im Protokoll her und vergleichen das Ergebnis mit dem aus
    den Zeitmarken.
`;

export const accelText3c = `
    <p class="link-box-title">Zum Kreiselversuch</p>
    Dort wird das Trägheitsmoment des Kreiselrades mit derselben Methode bestimmt: Ein Pendelgewicht macht das Rad zum
    physikalischen Pendel, und gemessen wird an zwei gegenüberliegenden Stellen.
`;
