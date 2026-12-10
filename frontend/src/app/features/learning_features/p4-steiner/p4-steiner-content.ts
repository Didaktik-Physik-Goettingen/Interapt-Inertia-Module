// ── Page 1: Achse durch den Schwerpunkt ────────────────────────────────────

export const steinerText1a = `
    Im Versuch dreht sich der Stab einmal um eine Achse durch seinen
    <a data-glossary="centre-of-mass" class="glossary-link">Schwerpunkt</a> und einmal um eine parallele Achse durch ein
    anderes Loch. Wie hängen die beiden Trägheitsmomente zusammen?
`;

export const steinerText1b = `
    Ein Körper mit dem Schwerpunkt $S$ und zwei parallele Achsen: eine durch $S$, eine im Abstand $d$ davon.
    Für ein Massenelement ist $\\vec r_\\perp$ sein senkrechter Abstand von der Achse durch $S$ und $\\vec d + \\vec r_\\perp$
    der von der verschobenen Achse.
`;

export const steinerText1c = `
    Für die verschobene Achse ist der Abstand eines Massenelements $|\\vec d + \\vec r_{\\perp i}|$. Damit
    $$\\Theta = \\sum_i m_i\\,(\\vec d + \\vec r_{\\perp i})^2 = \\sum_i m_i\\,d^2 + 2\\,\\vec d\\cdot\\sum_i m_i\\,\\vec r_{\\perp i} + \\sum_i m_i\\,r_{\\perp i}^2 .$$
    Der erste Term ist $m\\,d^2$, der letzte ist $\\Theta_S$, das Trägheitsmoment um die Achse durch den Schwerpunkt. Der
    mittlere verschwindet: $\\sum_i m_i\\,\\vec r_{\\perp i}$ ist, geteilt durch $m$, die Lage des Schwerpunkts relativ zu sich
    selbst, also null. Das ist der <a data-glossary="parallel-axis" class="glossary-link">Satz von Steiner</a>:
`;

export const steinerText1d = `
    $$\\Theta = \\Theta_S + m\\,d^2$$
    $d$ ist der Abstand der Achse von der parallelen Achse <strong>durch den Schwerpunkt</strong>. Weil $m\\,d^2$ nie negativ
    ist, hat von allen parallelen Achsen die durch den Schwerpunkt das kleinste Trägheitsmoment.
`;


// ── Page 2: Parallele Achsen ───────────────────────────────────────────────

export const steinerText2a = `
    In der Simulation schwingt der Stab auf dem Drehgestell. Mit dem Regler „Achsabstand $d$“ setzen Sie ihn auf ein
    anderes Loch, die Drehachse wandert vom Schwerpunkt weg. Das Diagramm neben dem Drehgestell sammelt zu jedem
    Achsabstand das Trägheitsmoment, bezogen auf $\\Theta_S$, über $d^2$ aufgetragen. Probieren Sie mehrere Abstände aus
    und beobachten Sie dabei auch, wie sich die Schwingung ändert.
`;

export const steinerText2b = `
    Nach dem Satz von Steiner ist $\\Theta/\\Theta_S = 1 + (m/\\Theta_S)\\,d^2$: Über $d^2$ aufgetragen liegen die
    Punkte auf einer Geraden, die bei $d = 0$ den Wert 1 hat. Im Versuch messen Sie den Stab nur um zwei Achsen; mit dem
    Satz von Steiner lassen sich beide Messungen vergleichen.
`;

export const steinerText2c = `
    Der Satz von Steiner begegnet Ihnen noch mehrmals: beim Zusatzgewicht, das in Teil B das Rad zum Pendel macht, und
    beim Kreisel, der sich nicht um seinen Schwerpunkt dreht, sondern um seinen Unterstützungspunkt.
`;
