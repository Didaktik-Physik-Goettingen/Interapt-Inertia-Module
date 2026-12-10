// ── Page 1: Einführung ─────────────────────────────────────────────────────

export const setupText1a = `
    Beim Verschieben eines Körpers ist seine Masse das Maß dafür, wie schwer er sich beschleunigen lässt. Bei Drehungen
    übernimmt das <a data-glossary="moment-of-inertia" class="glossary-link">Trägheitsmoment</a> $\\Theta$ diese Rolle.
    Im Versuch bestimmen Sie Trägheitsmomente auf zwei Arten:
    <ul>
        <li><strong>Teil A, aus Drehschwingungen:</strong> Ein Körper sitzt auf einem drehbar gelagerten Träger, den eine
            Spiralfeder in die Ruhelage zurückzieht. Aus der Dauer einer
            <a data-glossary="torsional-oscillation" class="glossary-link">Drehschwingung</a> folgt $\\Theta$.</li>
        <li><strong>Teil B, aus der Winkelbeschleunigung:</strong> Eine fallende Masse zieht an einem Faden und versetzt ein
            großes Rad in beschleunigte Drehung. Aus der
            <a data-glossary="angular-acceleration" class="glossary-link">Winkelbeschleunigung</a> folgt $\\Theta$ des Rades.</li>
    </ul>
`;

export const setupText1b = `
    <strong>Was den Versuch anspruchsvoll macht:</strong> Ein Körper hat nicht <em>ein</em> Trägheitsmoment, sondern
    für jede Achse ein anderes. Wie diese Werte zusammenhängen, beschreibt das
    <a data-glossary="inertia-ellipsoid" class="glossary-link">Trägheitsellipsoid</a>, ein dreidimensionales Gebilde, das
    die Anleitung in zwei Gleichungen einführt. Das Lernmodul geht deshalb in Schritten vor: vom Trägheitsmoment um eine
    feste Achse über die Drehschwingung und den <a data-glossary="parallel-axis" class="glossary-link">Satz von Steiner</a>
    zum Ellipsoid, das Sie in einer 3D-Simulation drehen können. Danach folgen Teil B und die Messstrategie.
`;


// ── Page 2: Komponenten ────────────────────────────────────────────────────

export const setupText2a = `
    Für <strong>Teil A</strong> steht ein Drehgestell bereit: Auf einem Stativ sitzt ein Rahmen mit der Drillachse und einer
    Spiralfeder. Die Feder verbindet die feste Achse mit einem drehbar gelagerten flachen Hohlzylinder, dem
    <strong>Träger</strong>, auf den die Probekörper gesetzt werden. Dazu gehören eine Scheibe mit Gradeinteilung und ein
    Gewichtssatz, sieben Probekörper (Kugel, Zylinder, Hohlzylinder, Scheibe, Würfel, Stab und Hantel), ein
    „Tischchen“, dessen Trägheitsmoment sich mit einer drehbaren Vorrichtung verändern lässt, sowie Schieblehre, Maßstab
    und Stoppuhr.<br><br>
    Für <strong>Teil B</strong> gibt es ein großes Rad, auf dessen Felge Registrierpapier gespannt wird, ein kleines Rad für
    den Faden auf derselben Achse, einen Gewichtssatz, ein Zusatzgewicht und einen Zeitmarkengeber, der zehnmal pro Sekunde
    eine Marke auf das Papier zeichnet.
`;

export const setupText2b = `
    Der Versuch mit Zubehör: rechts das Drehgestell, davor die Probekörper für Teil A, links die Räder für Teil B.
`;

export const setupText2c = `
    Das Drehgestell für Teil A in der Seitenansicht. Die Spiralfeder liegt waagerecht im Rahmen um die Drillachse.
`;

export const setupText2d = `
    Teil B beschriftet: Die fallende Masse zieht den Faden vom kleinen Rad ab. Das große Rad dreht sich mit, und der
    Zeitmarkengeber zeichnet alle 0,1&nbsp;s eine Marke auf das Papier auf der Felge.
`;

export const setupText2e = `
    Die Scheibe mit Gradeinteilung wird nur für eine Vorabmessung gebraucht: Mit ihr bestimmen Sie, wie stark die
    Spiralfeder zurückzieht, die <a data-glossary="torsion-constant" class="glossary-link">Winkelrichtgröße</a>.
    Ohne diese Größe lässt sich aus einer Schwingungsdauer kein Trägheitsmoment berechnen.
`;


// ── Page 3: Messprogramm ───────────────────────────────────────────────────

export const setupText3a = `
    Das Messprogramm hat sieben Schritte:
    <ol>
        <li><strong>A1 Abmessungen und Massen</strong> der Probekörper: Radien, Kantenlänge, Länge des Stabs, Abstand der
            Hantelkörper, Abstand der zweiten Stabachse vom Schwerpunkt.</li>
        <li><strong>A2 Winkelrichtgröße:</strong> Drillachse waagerecht, Scheibe mit Gradeinteilung aufgesetzt. Sie hängen
            sechs verschiedene Gewichte an und lesen jeweils den Ausschlag ab, für ein Drehmoment nach rechts und eines
            nach links.</li>
        <li><strong>A3 Schwingungsdauern:</strong> Drillachse senkrecht. Für jeden Körper messen Sie die Dauer von 10 bis 20
            Schwingungen, je dreimal; den Würfel um eine Achse durch die Flächenmitten und um eine durch die Ecken, den Stab
            um zwei parallele Achsen.</li>
        <li><strong>A4 Tischchen:</strong> Schwingungsdauern für Achsen, die in 15°-Schritten von 0° bis 180° gegeneinander
            verdreht sind.</li>
        <li><strong>B1 Fallende Massen</strong> von 0,1, 0,2, 0,5 und 1&nbsp;kg beschleunigen das Rad; für jede Masse
            zeichnet der Zeitmarkengeber einen Umlauf auf.</li>
        <li><strong>B2 Rad als Pendel:</strong> Mit dem Zusatzgewicht am Rand einer Speiche schwingt das Rad; Sie messen
            10 kleine Schwingungen, dann an der gegenüberliegenden Speiche.</li>
        <li><strong>B3 Radien</strong> der Felge $R$, des kleinen Rades $r$ und des Zusatzgewichts $z$, an mehreren Stellen.</li>
    </ol>
`;

export const setupText3b = `
    Teil A und Teil B sind zwei unabhängige Methoden. In Teil A gehen in jedes Trägheitsmoment zwei Messungen ein: die
    Winkelrichtgröße (einmal für alle Körper) und die Schwingungsdauer des Körpers. In Teil B werten Sie Zeitmarken und
    eine Pendelschwingung aus und vergleichen am Ende beide Ergebnisse für das Rad.
`;
