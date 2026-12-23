import { Type } from '@angular/core';

import { AngularAcceleration } from '../glossary_features/angular-acceleration/angular-acceleration';
import { CentreOfMass } from '../glossary_features/centre-of-mass/centre-of-mass';
import { Imbalance } from '../glossary_features/imbalance/imbalance';
import { InertiaEllipsoid } from '../glossary_features/inertia-ellipsoid/inertia-ellipsoid';
import { InertiaTensor } from '../glossary_features/inertia-tensor/inertia-tensor';
import { MomentOfInertia } from '../glossary_features/moment-of-inertia/moment-of-inertia';
import { ParallelAxis } from '../glossary_features/parallel-axis/parallel-axis';
import { PhysicalPendulum } from '../glossary_features/physical-pendulum/physical-pendulum';
import { PolarDiagram } from '../glossary_features/polar-diagram/polar-diagram';
import { PrincipalAxis } from '../glossary_features/principal-axis/principal-axis';
import { PrincipalMoment } from '../glossary_features/principal-moment/principal-moment';
import { Torque } from '../glossary_features/torque/torque';
import { TorsionConstant } from '../glossary_features/torsion-constant/torsion-constant';
import { TorsionalOscillation } from '../glossary_features/torsional-oscillation/torsional-oscillation';
import { ErrorPropagation } from '../glossary_features/error-propagation/error-propagation';



// One entry per glossary term: the overlay's list and term view, the term routes (/glossary/<slug>) and the
// links in the content (data-glossary="<slug>") all read this list. A new term goes here and nowhere else.
export interface GlossaryTerm {
    slug: string;
    title: string;
    definition: string;     // the short text on the list's card
    component: Type<unknown>;
}



// in the list's order (alphabetical by title)
export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
    {
        slug: 'torque',
        title: 'Drehmoment',
        definition: 'Die Drehwirkung einer Kraft, D = r × F; Betrag Kraft mal Hebelarm, Einheit N m. Es ändert den Drehimpuls, dL/dt = D.',
        component: Torque,
    },
    {
        slug: 'torsional-oscillation',
        title: 'Drehschwingung',
        definition: 'Die Schwingung eines Körpers um eine Achse, angetrieben vom rücktreibenden Drehmoment einer Feder. Ihre Schwingungsdauer ist T = 2π√(Θ/D*).',
        component: TorsionalOscillation,
    },
    {
        slug: 'error-propagation',
        title: 'Fehlerfortpflanzung',
        definition: 'Wie sich die Fehler der Messgrößen auf ein berechnetes Ergebnis übertragen: Steigung mal Fehler, für jede Größe, quadratisch addiert. Bei Potenzen multipliziert der Exponent den relativen Fehler.',
        component: ErrorPropagation,
    },
    {
        slug: 'principal-axis',
        title: 'Hauptträgheitsachse',
        definition: 'Eine der drei aufeinander senkrechten Achsen eines Körpers, um die Drehimpuls und Winkelgeschwindigkeit parallel sind. Bei symmetrischen Körpern liegen sie auf den Symmetrieachsen.',
        component: PrincipalAxis,
    },
    {
        slug: 'principal-moment',
        title: 'Hauptträgheitsmoment',
        definition: 'Das Trägheitsmoment um eine Hauptträgheitsachse. Die drei Hauptträgheitsmomente legen das Trägheitsmoment um jede Achse durch denselben Punkt fest.',
        component: PrincipalMoment,
    },
    {
        slug: 'physical-pendulum',
        title: 'Physikalisches Pendel',
        definition: 'Ein starrer Körper, der um eine Achse außerhalb seines Schwerpunkts schwingt. Für kleine Auslenkungen schwingt er harmonisch.',
        component: PhysicalPendulum,
    },
    {
        slug: 'polar-diagram',
        title: 'Polardiagramm',
        definition: 'Ein Diagramm, in dem ein Wert als Abstand vom Mittelpunkt in Richtung eines Winkels aufgetragen wird. Für 1/√Θ gegen die Achsrichtung ergibt sich eine Ellipse.',
        component: PolarDiagram,
    },
    {
        slug: 'parallel-axis',
        title: 'Satz von Steiner',
        definition: 'Θ = Θ_S + m d²: Das Trägheitsmoment um eine Achse im Abstand d von der parallelen Achse durch den Schwerpunkt ist um m d² größer.',
        component: ParallelAxis,
    },
    {
        slug: 'centre-of-mass',
        title: 'Schwerpunkt',
        definition: 'Der mit den Massen gewichtete Mittelpunkt eines Körpers. Um Achsen durch ihn ist das Trägheitsmoment am kleinsten (Satz von Steiner).',
        component: CentreOfMass,
    },
    {
        slug: 'inertia-ellipsoid',
        title: 'Trägheitsellipsoid',
        definition: 'Trägt man vom Schwerpunkt aus in jede Achsrichtung die Strecke 1/√Θ ab, liegen die Endpunkte auf einem Ellipsoid. Seine Halbachsen liegen auf den Hauptachsen.',
        component: InertiaEllipsoid,
    },
    {
        slug: 'moment-of-inertia',
        title: 'Trägheitsmoment',
        definition: 'Θ = Σ m r⊥², die „Masse der Drehbewegung“. Es hängt von der Masse, ihrer Verteilung und der Lage der Drehachse ab; Einheit kg m².',
        component: MomentOfInertia,
    },
    {
        slug: 'inertia-tensor',
        title: 'Trägheitstensor',
        definition: 'Die 3×3-Matrix, die den Drehimpuls mit der Winkelgeschwindigkeit verknüpft, L = Θω. In den Hauptachsen ist sie diagonal.',
        component: InertiaTensor,
    },
    {
        slug: 'imbalance',
        title: 'Unwucht',
        definition: 'Ein Rad hat eine Unwucht, wenn sein Schwerpunkt nicht auf der Drehachse liegt oder die Drehachse keine Hauptachse ist. Ausgewuchtete Räder drehen sich ohne Kräfte auf die Lager.',
        component: Imbalance,
    },
    {
        slug: 'angular-acceleration',
        title: 'Winkelbeschleunigung',
        definition: 'Wie schnell sich die Winkelgeschwindigkeit ändert, α = dω/dt, Einheit rad/s². Ein Drehmoment erzeugt sie nach D = Θα, wie eine Kraft eine Beschleunigung.',
        component: AngularAcceleration,
    },
    {
        slug: 'torsion-constant',
        title: 'Winkelrichtgröße',
        definition: 'D* gibt an, welches Drehmoment eine Spiralfeder pro Winkel der Auslenkung zurückgibt, D = −D*φ; Einheit N m/rad.',
        component: TorsionConstant,
    },
];

export function glossaryTerm(slug: string): GlossaryTerm | undefined {
    return GLOSSARY_TERMS.find(t => t.slug === slug);
}
