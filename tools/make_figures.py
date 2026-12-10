"""Generate the module's drawn figures (opaque white background, so they read the same in dark mode).
Colour means quantity, as in the simulation (InertiaUnity.cs in ../interapt-unity-simulations): the moment of inertia
and its ellipsoid forst-grün, ω uni-blau-1, L uni-blau-3, the torque physik-gelb; forces, axes and apparatus outlines
graphite. Labelling figures use graphite only. Helpers copied from the diffusion module's script.
Usage: python3 tools/make_figures.py frontend/src/assets/images"""
import math, sys, os

OUT = sys.argv[1]
NAVY = 'rgb(21,50,104)'       # text
THETA = 'rgb(37,105,81)'      # forst-grün: Θ, the ellipsoid, the polar plot's points
OMEGA = 'rgb(21,50,104)'      # uni-blau-1
LVEC = 'rgb(0,145,200)'       # uni-blau-3
TORQUE = 'rgb(253,166,66)'    # physik-gelb
WOOD = 'rgb(196,150,104)'
GRAPH = 'rgb(59,59,58)'       # graphite: outlines, levels, fluxes
GREY = 'rgb(135,135,134)'     # construction lines
PALE = 'rgb(236,238,242)'
GLASS = 'rgb(160,170,182)'
METAL = 'rgb(135,141,150)'
FONT = 'font-family="Helvetica, Arial, sans-serif"'

COLOURS = {'navy': NAVY, 'graph': GRAPH, 'theta': THETA, 'omega': OMEGA, 'l': LVEC, 'torque': TORQUE, 'grey': GREY}


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n'
            f'<defs>{markers()}</defs>\n'
            f'<rect width="{w}" height="{h}" fill="white"/>\n{body}\n</svg>\n')


def markers():
    out = ''
    for name, col in COLOURS.items():
        out += (f'<marker id="arr-{name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" '
                f'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{col}"/></marker>')
    return out


def key_of(col):
    return next(k for k, c in COLOURS.items() if c == col)


def arrow(x1, y1, x2, y2, col, w=3, both=False):
    start = f' marker-start="url(#arr-{key_of(col)})"' if both else ''
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}" '
            f'stroke-linecap="round" marker-end="url(#arr-{key_of(col)})"{start}/>')


def line(x1, y1, x2, y2, col=GRAPH, w=2, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}"{d}/>'


def polyline(pts, col, w=2, dash='', fill='none'):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    return f'<polyline points="{p}" fill="{fill}" stroke="{col}" stroke-width="{w}"{d} stroke-linejoin="round" stroke-linecap="round"/>'


def rect(x, y, w, h, fill='none', stroke=GRAPH, sw=2, rx=0, opacity=1):
    return (f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" '
            f'fill-opacity="{opacity}" stroke="{stroke}" stroke-width="{sw}"/>')


def circle(cx, cy, r, fill='none', stroke=GRAPH, sw=2):
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def text(x, y, s, col=NAVY, size=18, anchor='start', style='normal', weight='normal'):
    return (f'<text x="{x:.1f}" y="{y:.1f}" fill="{col}" font-size="{size}" font-style="{style}" font-weight="{weight}" '
            f'text-anchor="{anchor}" {FONT}>{s}</text>')


def sym(x, y, s, sub=None, col=NAVY, size=18, anchor='start'):
    """an italic symbol with an optional upright subscript"""
    t = s + (f'<tspan font-size="{size * 0.68:.0f}" font-style="normal" dy="{size * 0.25:.0f}">{sub}</tspan>' if sub else '')
    return text(x, y, t, col, size, anchor, style='italic')


def marker(x, y, n):
    """numbered marker for a labelling task"""
    return circle(x, y, 13, 'white', GRAPH, 2.2) + text(x, y + 6, str(n), GRAPH, 17, 'middle', weight='bold')


def path(d, col=GRAPH, w=2, fill='none', dash=''):
    dd = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<path d="{d}" fill="{fill}" stroke="{col}" stroke-width="{w}"{dd} stroke-linejoin="round" stroke-linecap="round"/>'


def ellipse(cx, cy, rx, ry, fill='none', stroke=GRAPH, sw=2, rot=0, dash='', opacity=1):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" transform="rotate({rot:.1f} {cx:.1f} {cy:.1f})" '
            f'fill="{fill}" fill-opacity="{opacity}" stroke="{stroke}" stroke-width="{sw}"{d}/>')


def write(name, content):
    os.makedirs(os.path.dirname(os.path.join(OUT, name)), exist_ok=True)
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(content)


# ── p1: the Drehgestell (Part A), side view, labelled ────────────────────────

def drehgestell():
    b = ''
    cx = 230
    # tripod and column
    b += polyline([(cx - 120, 452), (cx, 420), (cx + 120, 452)], METAL, 10)
    b += line(cx, 420, cx, 300, METAL, 14)
    # ring frame (seen edge-on as a vertical ring) and bearings
    b += ellipse(cx, 225, 26, 80, 'none', METAL, 9)
    b += line(cx + 26, 225, cx + 95, 245, METAL, 7)
    b += rect(cx - 14, 136, 28, 12, METAL, METAL, 1)
    # spiral spring, horizontal: drawn as flat ellipses
    for i, r in enumerate([10, 18, 26, 34, 42]):
        b += ellipse(cx, 225, r * 0.55, r * 0.18, 'none', 'rgb(150,118,62)', 2)
    # axle and carrier
    b += line(cx, 300, cx, 118, GRAPH, 4)
    b += rect(cx - 52, 104, 104, 14, 'rgb(205,209,214)', GRAPH, 2, 3)
    # a body on the carrier
    b += rect(cx - 34, 56, 68, 48, WOOD, GRAPH, 2, 2)
    b += line(cx, 30, cx, 470, GREY, 1.5, '7 5')
    # labels
    def lab(x, y, tx, ty, s):
        return line(x, y, tx, ty, GRAPH, 1.4) + text(tx + (6 if tx > x else -6), ty + 6, s, NAVY, 17, 'start' if tx > x else 'end')
    b += lab(cx + 52, 111, cx + 120, 95, 'Träger')
    b += lab(cx + 4, 180, cx + 120, 165, 'Drillachse')
    b += lab(cx + 20, 228, cx + 120, 215, 'Spiralfeder')
    b += lab(cx - 24, 260, cx - 110, 290, 'Rahmen')
    b += lab(cx - 60, 438, cx - 110, 400, 'Stativ')
    b += lab(cx - 30, 72, cx - 110, 60, 'Probekörper')
    write('p1_setup/drehgestell.svg', svg(460, 480, b))


# ── p1: Part B (the wheel), numbered for labelling and labelled ──────────────

def rad(labelled):
    b = ''
    cx, cy, R, r = 250, 200, 140, 26
    b += rect(60, 440, 380, 18, WOOD, GRAPH, 1.5, 2)
    b += line(cx + 40, 440, cx + 40, cy, METAL, 16)
    b += circle(cx, cy, R, 'none', METAL, 10)
    b += circle(cx, cy, R + 6, 'none', 'rgb(225,225,215)', 4)          # paper on the rim
    for i in range(12):
        a = 2 * math.pi * i / 12
        b += line(cx + 14 * math.cos(a), cy + 14 * math.sin(a), cx + (R - 6) * math.cos(a), cy + (R - 6) * math.sin(a), METAL, 1.4)
    b += circle(cx, cy, 15, METAL, GRAPH, 2)
    b += circle(cx, cy, r, 'rgb(60,62,68)', GRAPH, 2)                     # small wheel, in front
    b += line(cx + r, cy, cx + r, 360, GRAPH, 2)                          # thread
    b += rect(cx + r - 18, 360, 36, 40, 'rgb(60,62,68)', GRAPH, 2, 3)     # mass
    b += rect(40, cy - 20, 44, 40, 'rgb(60,62,68)', GRAPH, 2, 3)          # time-mark generator
    b += line(84, cy, cx - R - 8, cy, GRAPH, 2)                           # its wire
    b += line(62, cy + 20, 62, 440, METAL, 6)
    if not labelled:
        b += marker(cx + R * 0.72, cy - R * 0.72 - 8, 1)
        b += marker(cx - 44, cy + 30, 2)
        b += marker(cx + r + 26, 320, 3)
        b += marker(cx + r + 46, 380, 4)
        b += marker(62, cy - 42, 5)
    else:
        def lab(x, y, tx, ty, s, anchor='start'):
            return line(x, y, tx, ty, GRAPH, 1.4) + text(tx + (6 if anchor == 'start' else -6), ty + 6, s, NAVY, 16, anchor)
        b += lab(cx + R * 0.72, cy - R * 0.72, cx + R + 10, 36, 'Felge mit Papier')
        b += lab(cx - r + 4, cy + 12, cx - 70, 400, 'kleines Rad', 'end')
        b += lab(cx + r, 320, cx + r + 70, 306, 'Faden')
        b += lab(cx + r + 18, 380, cx + r + 70, 380, 'fallende Masse')
        b += lab(40, cy - 10, 30, 36, 'Zeitmarkengeber', 'start')
    write(f'p1_setup/{"rad" if labelled else "rad_beschriften"}.svg', svg(540, 470, b))


# ── p2: point masses around an axis ──────────────────────────────────────────

def massenpunkte():
    b = ''
    ax = 220
    b += line(ax, 20, ax, 360, GRAPH, 3)
    b += text(ax + 8, 34, 'Drehachse', NAVY, 16)
    for y, r, m in [(90, 110, 10), (200, 60, 13), (300, 150, 9)]:
        b += ellipse(ax, y, r, r * 0.22, 'none', GREY, 1.4, 0, '5 4')
        b += line(ax, y, ax + r, y, GRAPH, 1.5)
        b += circle(ax + r, y, m, THETA, GRAPH, 1.5)
    b += sym(ax + 40, 82, 'r', '⊥1', NAVY, 17)
    b += sym(ax + 18, 192, 'r', '⊥2', NAVY, 17)
    b += sym(ax + 60, 292, 'r', '⊥3', NAVY, 17)
    b += sym(ax + 110 + 14, 80, 'm', '1', NAVY, 17)
    b += sym(ax + 60 + 18, 190, 'm', '2', NAVY, 17)
    b += sym(ax + 150 + 14, 290, 'm', '3', NAVY, 17)
    write('p2_inertia/massenpunkte.svg', svg(440, 380, b))


# ── p3: the static measurement of D* ─────────────────────────────────────────

def winkelrichtgroesse():
    b = ''
    cx, cy, R = 200, 170, 110
    b += circle(cx, cy, R, 'rgb(240,241,243)', GRAPH, 2.5)
    for k in range(0, 360, 10):
        a = math.radians(k)
        l = 12 if k % 30 == 0 else 6
        b += line(cx + (R - l) * math.cos(a), cy + (R - l) * math.sin(a), cx + R * math.cos(a), cy + R * math.sin(a), GRAPH, 1.2)
    b += circle(cx, cy, 7, GRAPH, GRAPH, 1)
    # rest position mark (up) and turned position (phi)
    phi = math.radians(28)
    b += line(cx, cy, cx, cy - R - 14, GREY, 1.5, '6 4')
    b += line(cx, cy, cx + (R + 14) * math.sin(phi), cy - (R + 14) * math.cos(phi), GRAPH, 2)
    b += path(f'M {cx} {cy - 60} A 60 60 0 0 1 {cx + 60 * math.sin(phi):.1f} {cy - 60 * math.cos(phi):.1f}', GRAPH, 1.6)
    b += sym(cx + 18, cy - 70, 'φ', None, NAVY, 19)
    # thread from the rim (right) down to the weight; lever arm r
    b += line(cx + R, cy, cx + R, 330, GRAPH, 2)
    b += rect(cx + R - 16, 330, 32, 34, 'rgb(60,62,68)', GRAPH, 2, 3)
    b += arrow(cx, cy + 24, cx + R - 4, cy + 24, GRAPH, 1.6, both=True)
    b += sym(cx + R / 2, cy + 46, 'r', None, NAVY, 18, 'middle')
    b += arrow(cx + R + 36, 340, cx + R + 36, 392, GRAPH, 2.4)
    b += sym(cx + R + 44, 380, 'm g', None, NAVY, 17)
    write('p3_torsion/winkelrichtgroesse.svg', svg(420, 410, b))


# ── p4: Steiner ──────────────────────────────────────────────────────────────

def steiner():
    b = ''
    body = 'M 70 210 C 60 120, 170 60, 260 80 C 360 100, 400 180, 350 250 C 300 320, 120 320, 70 210 Z'
    b += path(body, GRAPH, 2.2, 'rgb(236,238,242)')
    sx, sy = 230, 190
    ax, ay = 120, 230
    # the axes, perpendicular to the drawing: ⊙ symbols
    for x, y in [(sx, sy), (ax, ay)]:
        b += circle(x, y, 9, 'white', GRAPH, 2) + circle(x, y, 2.5, GRAPH, GRAPH, 1)
    b += sym(sx + 14, sy + 6, 'S', None, NAVY, 19)
    b += sym(ax - 20, ay + 26, 'A', None, NAVY, 19)
    b += arrow(ax + 9, ay - 3, sx - 10, sy + 4, GRAPH, 1.8)
    b += sym((ax + sx) / 2 - 6, (ay + sy) / 2 + 26, 'd', None, NAVY, 19)
    # a mass element and its distances
    ex, ey = 320, 130
    b += rect(ex - 7, ey - 7, 14, 14, THETA, GRAPH, 1.2)
    b += sym(ex + 12, ey - 8, 'dm', None, NAVY, 17)
    b += arrow(sx + 8, sy - 6, ex - 8, ey + 5, GRAPH, 1.6)
    b += text((sx + ex) / 2 + 8, (sy + ey) / 2 + 14, '<tspan font-style="italic">r</tspan><tspan font-size="12" dy="4">⊥</tspan>', NAVY, 17)
    b += line(ax + 8, ay - 8, ex - 9, ey + 3, GREY, 1.4, '6 4')
    write('p4_steiner/steiner.svg', svg(440, 340, b))


# ── p5: a polar diagram of 1/√Θ for an invented body (never the Tischchen) ──

def polardiagramm():
    b = ''
    cx, cy, R = 240, 230, 180
    for f in (0.25, 0.5, 0.75, 1.0):
        b += circle(cx, cy, R * f, 'none', 'rgb(214,218,224)' if f < 1 else GRAPH, 1.2)
    for k in range(0, 180, 30):
        a = math.radians(k)
        b += line(cx - R * math.cos(a), cy + R * math.sin(a), cx + R * math.cos(a), cy - R * math.sin(a), 'rgb(214,218,224)', 1)
    for k in range(0, 360, 30):
        a = math.radians(k)
        b += text(cx + (R + 22) * math.cos(a), cy - (R + 22) * math.sin(a) + 6, f'{k}°', GREY, 14, 'middle')
    # Θ(α) = Θ_A cos²(α−β) + Θ_B sin²(α−β): semi-axes a = 0.92 R along β = 35°, b = 0.52 R
    beta, A, B = math.radians(35), 1 / 0.92 ** 2, 1 / 0.52 ** 2
    pts = []
    for k in range(0, 361, 2):
        a = math.radians(k)
        th = A * math.cos(a - beta) ** 2 + B * math.sin(a - beta) ** 2
        rr = R / math.sqrt(th)
        pts.append((cx + rr * math.cos(a), cy - rr * math.sin(a)))
    b += polyline(pts, THETA, 1.4, '5 4')
    for k in range(0, 181, 15):
        a = math.radians(k)
        th = A * math.cos(a - beta) ** 2 + B * math.sin(a - beta) ** 2
        rr = R / math.sqrt(th) * (1 + 0.012 * math.sin(7 * k))
        x, y = rr * math.cos(a), rr * math.sin(a)
        b += circle(cx + x, cy - y, 5.5, THETA, THETA, 1)
        if k not in (0, 180):
            b += circle(cx - x, cy + y, 5.5, 'white', THETA, 1.8)
    # semi-axes
    ra, rb = 0.92 * R, 0.52 * R
    b += line(cx, cy, cx + ra * math.cos(beta), cy - ra * math.sin(beta), GRAPH, 2)
    b += line(cx, cy, cx - rb * math.sin(beta), cy - rb * math.cos(beta), GRAPH, 2)
    b += sym(cx + ra * 0.55 * math.cos(beta) + 8, cy - ra * 0.55 * math.sin(beta) + 22, 'a', None, NAVY, 20)
    b += sym(cx - rb * 0.6 * math.sin(beta) - 22, cy - rb * 0.6 * math.cos(beta) + 4, 'b', None, NAVY, 20)
    write('p5_ellipsoid/polardiagramm.svg', svg(480, 460, b))


# ── p6: forces in Part B ─────────────────────────────────────────────────────

def kraefte():
    b = ''
    cx, cy, R, r = 200, 170, 130, 34
    b += circle(cx, cy, R, 'none', METAL, 8)
    b += circle(cx, cy, r, 'rgb(220,222,226)', GRAPH, 2)
    b += circle(cx, cy, 5, GRAPH, GRAPH, 1)
    b += line(cx + r, cy, cx + r, 330, GRAPH, 2)
    b += rect(cx + r - 22, 330, 44, 46, 'rgb(220,222,226)', GRAPH, 2, 3)
    # forces on the mass (graphite)
    b += arrow(cx + r, 353, cx + r, 430, GRAPH, 3)
    b += sym(cx + r + 10, 420, 'm g', None, NAVY, 17)
    b += arrow(cx + r, 330, cx + r, 278, GRAPH, 3)
    b += sym(cx + r + 10, 290, 'F', None, NAVY, 18)
    # force on the small wheel and its lever arm
    b += arrow(cx + r, cy, cx + r, cy + 62, GRAPH, 3)
    b += sym(cx + r + 8, cy + 54, 'F', None, NAVY, 18)
    b += arrow(cx, cy - 12, cx + r - 2, cy - 12, GRAPH, 1.4, both=True)
    b += sym(cx + r / 2, cy - 20, 'r', None, NAVY, 17, 'middle')
    b += arrow(cx, cy, cx - R * 0.7, cy - R * 0.7, GRAPH, 1.4)
    b += sym(cx - R * 0.42, cy - R * 0.32, 'R', None, NAVY, 17)
    # the angular acceleration
    b += path(f'M {cx + 70} {cy - 50} A 86 86 0 0 1 {cx + 84} {cy + 18}', TORQUE, 3)
    b += arrow(cx + 85, cy + 8, cx + 83, cy + 22, TORQUE, 3)
    b += sym(cx + 96, cy - 30, 'α', None, NAVY, 18)
    write('p6_acceleration/kraefte.svg', svg(400, 450, b))


# ── p8: L normal to the ellipsoid's tangent plane ────────────────────────────

def tangentialebene():
    b = ''
    cx, cy = 220, 230
    a, bb, rot = 150, 70, -30            # the section ellipse, its long axis tilted
    b += ellipse(cx, cy, a, bb, 'rgb(37,105,81)', THETA, 2, rot, '', 0.12)
    b += line(cx, 30, cx, 420, GRAPH, 1.6, '7 5')
    # where the vertical axis pierces the ellipse (upwards)
    t = math.radians(rot)
    # solve for y >0 along x=0 in the rotated frame: point (0, -s) in screen coords
    # ellipse: (u/a)²+(v/b)²=1 with u = x cos t + y sin t, v = -x sin t + y cos t (screen y down)
    s = 1 / math.sqrt((math.sin(t) / a) ** 2 + (math.cos(t) / bb) ** 2)
    px, py = cx, cy - s
    # normal ∝ gradient: (u cos t / a² − v sin t / b², u sin t / a² + v cos t / b²)
    u, v = (0) * math.cos(t) + (-s) * math.sin(t), -(0) * math.sin(t) + (-s) * math.cos(t)
    nx = u * math.cos(t) / a ** 2 - v * math.sin(t) / bb ** 2
    ny = u * math.sin(t) / a ** 2 + v * math.cos(t) / bb ** 2
    n = math.hypot(nx, ny)
    nx, ny = nx / n, ny / n
    # tangent line
    b += line(px - 90 * ny, py + 90 * nx, px + 90 * ny, py - 90 * nx, THETA, 2.2)
    b += circle(px, py, 5, THETA, THETA, 1)
    # ω along the axis, L along the normal (both from the centre)
    b += arrow(cx, cy, cx, cy - 150, OMEGA, 4)
    b += text(cx + 12, cy - 140, '<tspan font-style="italic">ω</tspan>', OMEGA, 22)
    b += arrow(cx, cy, cx + 160 * nx, cy + 160 * ny, LVEC, 4)
    b += text(cx + 168 * nx + 8, cy + 168 * ny, '<tspan font-style="italic">L</tspan>', LVEC, 22)
    b += text(px - 90 * ny + 8, py + 90 * nx - 4, 'Tangentialebene', THETA, 15)
    write('p8_outlook/tangentialebene.svg', svg(460, 440, b))


if __name__ == '__main__':
    drehgestell()
    rad(False)
    rad(True)
    massenpunkte()
    winkelrichtgroesse()
    steiner()
    polardiagramm()
    kraefte()
    tangentialebene()
    print('figures written to', OUT)
