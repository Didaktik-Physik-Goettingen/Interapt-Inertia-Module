// ── Page 1: Masse der Drehbewegung ─────────────────────────────────────────

export const inertiaText1a = `
    Eine Kraft $F$ beschleunigt eine Masse $m$ nach $F = m\\,a$. Für Drehungen um eine feste Achse gibt es ein genaues
    Gegenstück: Ein <a data-glossary="torque" class="glossary-link">Drehmoment</a> $D$ erzeugt eine
    <a data-glossary="angular-acceleration" class="glossary-link">Winkelbeschleunigung</a> $\\alpha$,
    $$D = \\Theta\\,\\alpha .$$
    Die Rolle der Masse übernimmt das <a data-glossary="moment-of-inertia" class="glossary-link">Trägheitsmoment</a>
    $\\Theta$. Die Analogie trägt weiter: Dem Impuls $p = m\\,v$ entspricht der Drehimpuls $L = \\Theta\\,\\omega$, der
    kinetischen Energie $\\tfrac12 m v^2$ die Rotationsenergie $\\tfrac12 \\Theta\\,\\omega^2$.
`;

export const inertiaText1b = `
    Ein starrer Körper aus Massenpunkten $m_i$, die sich um eine feste Achse drehen. Jeder Massenpunkt läuft auf einem
    Kreis mit dem Radius $r_{\\perp i}$, seinem Abstand von der Achse.
`;

export const inertiaText1c = `
    Dreht sich der Körper mit der Winkelgeschwindigkeit $\\omega$, hat jeder Massenpunkt die Geschwindigkeit
    $v_i = \\omega\\,r_{\\perp i}$. Die Rotationsenergie ist die Summe ihrer kinetischen Energien,
    $$E_\\text{rot} = \\sum_i \\tfrac12 m_i\\,\\omega^2 r_{\\perp i}^2 = \\tfrac12 \\Big(\\sum_i m_i\\,r_{\\perp i}^2\\Big)\\,\\omega^2 ,$$
    und der Ausdruck in der Klammer ist das Trägheitsmoment.
`;

export const inertiaText1d = `
    $$\\Theta = \\sum_i m_i\\,r_{\\perp i}^2$$
    $r_{\\perp i}$ ist der Abstand des Massenpunkts <strong>von der Drehachse</strong>, nicht vom Ursprung oder vom
    Schwerpunkt. Er geht quadratisch ein: Masse weit außen zählt viel mehr als Masse nahe der Achse.
`;


// ── Page 2: Es kommt auf die Achse an ──────────────────────────────────────

export const inertiaText2a = `
    Weil $\\Theta$ von den Abständen zur Achse abhängt, hat ein Körper für jede Achse ein anderes Trägheitsmoment.
    Bevor Sie das in der Simulation ausprobieren, eine Vorhersage:
`;

export const inertiaText2b = `
    In der Simulation sitzt eine Hantel auf dem Träger des Drehgestells und führt Drehschwingungen um die senkrechte
    Achse aus. Die Spiralfeder zieht immer gleich stark zurück: Je größer $\\Theta$ um die Drehachse, desto träger
    und langsamer schwingt der Körper. Kippen Sie die Hantel mit dem Regler „Neigung“, bis die Stange längs der Achse
    steht, und vergleichen Sie, wie schnell sie schwingt. „Auslenken“ startet die Schwingung neu. Wählen Sie danach den
    Stab und vergleichen Sie ebenso.
`;

export const inertiaText2c = `
    Die Frage „Wie groß ist das Trägheitsmoment dieses Körpers?“ ist unvollständig. Vollständig lautet sie: Wie groß ist
    das Trägheitsmoment dieses Körpers <em>um diese Achse</em>? Deshalb misst man im Versuch den Würfel um zwei Achsen
    und den Stab um zwei parallele Achsen, und deshalb wird das Tischchen in vielen Stellungen gemessen.
`;


// ── Page 3: Vom Massenpunkt zum Körper ─────────────────────────────────────

export const inertiaText3a = `
    Ein ausgedehnter Körper besteht aus sehr vielen, sehr kleinen Massenelementen $\\mathrm{d}m$. Aus der Summe wird ein
    Integral über den Körper:
    $$\\Theta = \\int r_\\perp^2\\,\\mathrm{d}m .$$
    <strong>Beispiel: ein dünner Stab um seine Mitte.</strong> Der Stab habe die Masse $m$ und die Länge $l$ und liege
    längs der $x$-Achse, die Drehachse stehe senkrecht dazu durch die Mitte. Ein Stück der Länge $\\mathrm{d}x$ hat die
    Masse $\\mathrm{d}m = \\frac{m}{l}\\,\\mathrm{d}x$ und den Abstand $r_\\perp = |x|$ von der Achse. Damit
    $$\\Theta = \\int_{-l/2}^{l/2} x^2\\,\\frac{m}{l}\\,\\mathrm{d}x = \\frac{m}{l}\\cdot\\frac{x^3}{3}\\Big|_{-l/2}^{l/2} = \\frac{1}{12}\\,m\\,l^2 .$$
`;

export const inertiaText3b = `
    Für die übrigen Körper geht man ebenso vor; die Ergebnisse stehen in der Literatur, die die Anleitung nennt
    (Demtröder 1, Kap. 5.5–5.7; Gerthsen, Kap. 2.3–2.4). Für die Auswertung genügen dort die Formeln mit einem
    Literaturverweis. Qualitativ gilt für alle: Bei gleicher Masse hat ein Körper das größere Trägheitsmoment, dessen
    Masse weiter von der Achse entfernt liegt.
`;
