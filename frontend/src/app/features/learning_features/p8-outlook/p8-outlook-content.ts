// ── Page 1: Drehimpuls und Winkelgeschwindigkeit ───────────────────────────

export const outlookText1a = `
    Im Versuch schwingt jeder Körper um eine Achse, die das Drehgestell festhält. Was geschieht, wenn eine solche feste Achse
    keine Hauptachse des Körpers ist? Dann zeigen $\\vec L = \\Theta\\,\\vec\\omega$ (mit dem Trägheitstensor) und
    $\\vec\\omega$ in verschiedene Richtungen. Das Ellipsoid zeigt, wohin: <strong>$\\vec L$ steht senkrecht auf der
    Tangentialebene des Ellipsoids in dem Punkt, in dem die Drehachse es durchstößt.</strong> Nur wo die Tangentialebene
    senkrecht zur Achse steht, an den Enden der Hauptachsen, sind $\\vec L$ und $\\vec\\omega$ parallel.
`;

export const outlookText1d = `
    Schnitt durch das Ellipsoid: $\\vec L$ steht senkrecht auf der Tangentialebene im Durchstoßpunkt der Achse und
    ist deshalb nicht parallel zu $\\vec\\omega$.
`;

export const outlookText1b = `
    In der Simulation dreht ein Motor den Quader gleichmäßig um die senkrechte Achse. Neigen Sie ihn auf seiner Halterung
    und beobachten Sie $\\vec\\omega$ (dunkelblau) und $\\vec L$ (hellblau). Die Schalter zeigen die Tangentialebene und das
    Drehmoment $\\vec D$, das das Lager aufbringen muss.
`;

export const outlookText1c = `
    Weil sich der Körper dreht, läuft $\\vec L$ auf einem Kegel um die Achse: Seine Richtung ändert sich ständig, also wirkt
    nach $\\mathrm{d}\\vec L/\\mathrm{d}t = \\vec D$ ein Drehmoment. Es kommt von den Lagern der Achse, die es als wechselnde
    Kräfte aufnehmen. Deshalb werden Räder ausgewuchtet: so, dass ihre Drehachse eine Hauptachse ist und die Lager frei
    von solchen Drehmomenten bleiben.
`;


// ── Page 2: Das Rad des Kreisels ───────────────────────────────────────────

export const outlookText2a = `
    Ein Rad ist ein flacher Körper: Seine Masse liegt im Abstand von der Radachse verteilt, um einen Durchmesser liegt ein Teil
    von ihr nahe an der Achse. Das Trägheitsmoment um die Radachse ist deshalb größer als um einen Durchmesser, und das
    Ellipsoid des Rades um seinen Mittelpunkt ist längs der Radachse abgeplattet.<br><br>
    Ein Kreisel dreht sich aber nicht um seinen Mittelpunkt, sondern um seinen Unterstützungspunkt. Beim Kreisel im Labor
    sitzen Rad, Achse und Ausgleichsgewicht weit von diesem Punkt entfernt. Nach dem
    <a data-glossary="parallel-axis" class="glossary-link">Satz von Steiner</a> kommt zum Trägheitsmoment quer zur Figurenachse
    viel hinzu; längs der Figurenachse nichts. Um den Unterstützungspunkt ist es deshalb umgekehrt: $\\Theta_1$ quer zur
    Figurenachse ist größer als $\\Theta_3$ um die Figurenachse, und das Ellipsoid ist längs der Figurenachse lang gestreckt.
`;

export const outlookText2b = `
    <p class="link-box-title">Zum Kreiselversuch</p>
    Dort tragen genau diese beiden Hauptträgheitsmomente $\\Theta_1$ und $\\Theta_3$ die Bewegung. Wird der Kreisel
    angestoßen, liegt $\\vec\\omega$ nicht mehr auf einer Hauptachse, und $\\vec L$, $\\vec\\omega$ und die Figurenachse
    zeigen in drei verschiedene Richtungen: die Nutation.
`;
