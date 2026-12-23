// ── Page 1: Ablauf und Sorgfalt ────────────────────────────────────────────

export const measureText1a = `
    Am Versuchstag gehen Sie in dieser Reihenfolge vor. Notieren Sie alle Angaben am Versuchsplatz; die Anleitung nennt
    keine Werte.
    <ol>
        <li><strong>Abmessungen und Massen</strong> aller Probekörper, auch die Lage der zweiten Stabachse.</li>
        <li><strong>Winkelrichtgröße statisch:</strong> Drillachse waagerecht, Scheibe aufsetzen, sechs Gewichte nach rechts
            und nach links, Ausschläge notieren; danach die Scheibe abnehmen.</li>
        <li><strong>Schwingungsdauern:</strong> Drillachse senkrecht; für jeden Körper 10 bis 20 Schwingungen, dreimal. Würfel
            um zwei Achsen, Stab um zwei parallele Achsen.</li>
        <li><strong>Tischchen:</strong> 13 Stellungen von 0° bis 180°, für jede die Schwingungsdauer.</li>
        <li><strong>Teil B, Zeitmarken:</strong> den Zeitmarkengeber so einstellen, dass er auf dem ganzen Umfang deutliche
            Striche zieht; für jede der vier Massen einen Umlauf, danach den Geber etwas verschieben.</li>
        <li><strong>Teil B, Pendel:</strong> das Zusatzgewicht am Rand einer Speiche, 10 kleine Schwingungen; dann an der
            gegenüberliegenden Speiche.</li>
        <li><strong>Radien</strong> $R$, $r$ und $z$ an mehreren Stellen messen.</li>
    </ol>
`;

export const measureText1b = `
    <strong>Die häufigsten Handgriffe, die Messungen verderben:</strong> eine Feder, die am Gestell anstößt; Ausschläge, so
    groß, dass die Feder anschlägt; mehr als ein Umlauf auf dem Papier; die Uhr am Umkehrpunkt gestartet statt beim Durchgang
    durch die Ruhelage.
`;

// the offer of the unit „Fehlerfortpflanzung“ below it stands in the template: a way, not content, so not in the report
export const measureText1c = `
    <strong>Welche Größe bestimmt den Fehler?</strong> In $\\Theta = D^*\\,T^2/(4\\pi^2)$ steht die Schwingungsdauer im Quadrat: Ihr
    relativer Fehler zählt doppelt, der von $D^*$ einfach
    (<a data-glossary="error-propagation" class="glossary-link">Fehlerfortpflanzung</a>). Deshalb lohnt es sich, $T$ aus vielen
    Schwingungen zu bestimmen. $D^*$ ist für alle Körper dasselbe: Sein Fehler verschiebt alle Trägheitsmomente gemeinsam und
    ändert ihre Verhältnisse nicht.<br><br>
    Die Formel für das Rad als Pendel ist dagegen eine Differenz, und $m$ und $z$ stehen in beiden Gliedern. Dafür gilt die einfache Regel
    mit den Exponenten nicht; dort brauchen Sie das volle Fehlerfortpflanzungsgesetz.
`;


// ── Page 2: Freie Simulation ───────────────────────────────────────────────

export const measureText2a = `
    Zum Abschluss des Versuchsteils das Drehgestell ohne Vorgaben: Wählen Sie einen der sieben Körper, setzen Sie die Achse
    neben den Schwerpunkt oder neigen Sie den Körper auf seiner Halterung, und messen Sie Schwingungsdauern mit der Stoppuhr,
    so wie im Labor über mehrere Schwingungen. Mit den Schaltern blenden Sie die Drehachse, das Trägheitsellipsoid und seine
    Hauptachsen ein. Die Körper der Simulation haben andere Maße und Massen als die im Labor.
`;
