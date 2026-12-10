// ── Page 1: Die Winkelrichtgröße ───────────────────────────────────────────

export const torsionText1a = `
    Lenken Sie den Träger um den Winkel $\\varphi$ aus, spannt sich die Spiralfeder und zieht mit einem Drehmoment zurück.
    Solange die Feder frei arbeitet, ist dieses Drehmoment proportional zum Winkel:
    $$D = -D^*\\,\\varphi .$$
    Die Konstante $D^*$ heißt <a data-glossary="torsion-constant" class="glossary-link">Winkelrichtgröße</a>, Einheit
    $\\mathrm{N\\,m/rad}$; sie ist für die Drehung, was die Federkonstante für eine Schraubenfeder ist. Die Anleitung schreibt
    im Kapitel zum Trägheitsmoment für Drehmoment und Winkelrichtgröße beide Male $D$; dieses Lernmodul schreibt für die
    Winkelrichtgröße $D^*$, wie die Anleitung im Kapitel zum Pohlschen Resonator.
`;

export const torsionText1b = `
    Statische Messung der Winkelrichtgröße bei waagerechter Drillachse: Ein Faden ist am Rand der Scheibe befestigt,
    ein angehängtes Gewicht der Masse $m$ übt im Abstand $r$ von der Achse das Drehmoment $D = m\\,g\\,r$ aus.
    Die Scheibe dreht sich, bis die Feder es ausgleicht.
`;

export const torsionText1c = `
    Im Gleichgewicht ist das Drehmoment der Feder genauso groß wie das des Gewichts. Sie messen also für sechs bekannte
    Drehmomente den Ausschlag $\\varphi$ und tragen beide gegeneinander auf. Die Messpunkte liegen auf einer Geraden durch
    den Ursprung; aus ihrer Steigung folgt $D^*$ (Auswertung A1). Die Anleitung verlangt die Messung für ein Drehmoment nach
    rechts und, diametral, nach links; was ein Unterschied der beiden Richtungen bedeutet, fragt sie in einer Fußnote, die Sie
    im Protokoll beantworten.
`;

export const torsionText1d = `
    <strong>Die Feder darf das Gestell nicht berühren</strong>, weder bei der statischen Messung noch beim Schwingen.
    Stößt sie an, ist das rücktreibende Drehmoment nicht mehr proportional zum Winkel, und alle Werte, die auf $D^*$ aufbauen,
    werden falsch.
`;


// ── Page 2: Schwingungsdauer und Trägheitsmoment ───────────────────────────

export const torsionText2a = `
    Lassen Sie den ausgelenkten Träger los, beschleunigt ihn das Drehmoment der Feder zurück. Mit $D = \\Theta\\,\\alpha$ und
    $\\alpha = \\ddot\\varphi$ gilt
    $$\\Theta\\,\\ddot\\varphi = -D^*\\,\\varphi .$$
    Das ist die Gleichung einer harmonischen Schwingung, einer
    <a data-glossary="torsional-oscillation" class="glossary-link">Drehschwingung</a>, mit der Schwingungsdauer
`;

export const torsionText2b = `
    $$T = 2\\pi\\sqrt{\\frac{\\Theta}{D^*}}$$
    Bei bekannter Winkelrichtgröße liefert eine Zeitmessung das Trägheitsmoment. Ein größeres $\\Theta$ bedeutet eine längere
    Schwingungsdauer.
`;

export const torsionText2c = `
    <p class="link-box-title">Zum Versuch Pohlscher Resonator</p>
    Dort schwingt ein Drehpendel aus Kupferrad und Spiralfeder ebenso; ohne Dämpfung und Antrieb ist es dieselbe freie
    Drehschwingung mit $T = 2\\pi\\sqrt{\\Theta/D^*}$.
`;

export const torsionText2d = `
    Schwingen tut immer der Träger mitsamt dem Körper. Das Trägheitsmoment in der Formel ist deshalb das gesamte,
    $\\Theta_\\text{ges} = \\Theta_\\text{Körper} + \\Theta_\\text{Träger}$. Wie der Beitrag des Trägers im Versuch
    berücksichtigt wird, erfahren Sie am Versuchsplatz.<br><br>
    In der Simulation liegen eine Scheibe und ein Ring gleicher Masse und gleichen Außenradius bereit. Vorher eine
    Erwartung:
`;

export const torsionText2e = `
    Lassen Sie beide Körper schwingen und messen Sie mit der Stoppuhr unter der Simulation die Dauer einiger Schwingungen.
    Die Stoppuhr läuft mit der Zeit der Simulation. Ändern Sie dann die Auslenkung: Ändert sich die Schwingungsdauer?
`;


// ── Page 3: Messen mit dem Drehgestell ─────────────────────────────────────

export const torsionText3a = `
    Im Versuch messen Sie für jeden Körper die Dauer von 10 bis 20 Schwingungen, und das dreimal. Daraus folgt die
    Schwingungsdauer $T$ und daraus
    $$\\Theta_\\text{ges} = \\frac{D^*\\,T^2}{4\\pi^2} .$$
    Einige Regeln machen die Messung genauer:
    <ul>
        <li><strong>Viele Schwingungen auf einmal:</strong> Die Unsicherheit beim Starten und Stoppen der Uhr fällt nur
            einmal an, egal wie viele Schwingungen Sie messen. Auf eine Schwingung umgerechnet wird sie entsprechend kleiner.</li>
        <li><strong>Start und Stopp beim Durchgang durch die Ruhelage:</strong> Dort ist der Träger am schnellsten, der
            Zeitpunkt lässt sich am genauesten erkennen. An den Umkehrpunkten bewegt er sich langsam, und der Moment ist
            unscharf.</li>
        <li><strong>Dreimal wiederholen:</strong> aus der Streuung schätzen Sie die Unsicherheit ab.</li>
        <li><strong>Nicht zu weit auslenken:</strong> Bei großen Ausschlägen kann die Feder an das Gestell schlagen.</li>
    </ul>
`;

export const torsionText3b = `
    <p class="link-box-title">Zum Kreiselversuch</p>
    Auch dort wird eine Schwingungsdauer mit der Stoppuhr über viele Perioden gemessen, beim Rad als Pendel. Die Gründe
    sind dieselben.
`;

export const torsionText3c = `
    Diese Schritte sind nicht an das Drehgestell gebunden: Wo immer ein Trägheitsmoment aus einer Drehschwingung folgt, wird
    die Winkelrichtgröße statisch bestimmt und die Schwingungsdauer über viele Perioden gemessen.
`;
