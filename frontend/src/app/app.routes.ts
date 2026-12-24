import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { GLOSSARY_TERMS } from './features/glossary/glossary-terms';

// learning features
import { P1Setup } from './features/learning_features/p1-setup/p1-setup';
import { P2Inertia } from './features/learning_features/p2-inertia/p2-inertia';
import { P3Torsion } from './features/learning_features/p3-torsion/p3-torsion';
import { P4Steiner } from './features/learning_features/p4-steiner/p4-steiner';
import { P5Ellipsoid } from './features/learning_features/p5-ellipsoid/p5-ellipsoid';
import { P6Acceleration } from './features/learning_features/p6-acceleration/p6-acceleration';
import { P7Measurement } from './features/learning_features/p7-measurement/p7-measurement';
import { P8Outlook } from './features/learning_features/p8-outlook/p8-outlook';

// target features
import { TarInertia } from './features/target_features/tar-inertia/tar-inertia';

// dev: every simulation embed on one page (dev mode only)
import { DevSims } from './features/dev/dev-sims';



export const routes: Routes = [
    { path: '', component: Home, title: 'Trägheitsmoment' },

    // glossary terms, for direct links; students open them in the overlay (shared/glossary-overlay)
    ...GLOSSARY_TERMS.map(t => ({ path: 'glossary/' + t.slug, component: t.component, title: t.title })),

    // learning pages
    { path: 'learning/p1-setup',           component: P1Setup,             title: 'Einstieg: Versuchsaufbau' },
    { path: 'learning/p2-inertia',         component: P2Inertia,           title: 'Das Trägheitsmoment' },
    { path: 'learning/p3-torsion',         component: P3Torsion,           title: 'Teil A: Drehschwingungen' },
    { path: 'learning/p4-steiner',         component: P4Steiner,           title: 'Der Satz von Steiner' },
    { path: 'learning/p5-ellipsoid',       component: P5Ellipsoid,         title: 'Das Trägheitsellipsoid' },
    { path: 'learning/p6-acceleration',    component: P6Acceleration,      title: 'Teil B: Winkelbeschleunigung' },
    { path: 'learning/p7-measurement',     component: P7Measurement,       title: 'Messstrategie' },
    { path: 'learning/p8-outlook',         component: P8Outlook,           title: 'Vertiefung: Der Kreisel' },

    // target pages
    { path: 'target/tar-inertia', component: TarInertia, title: 'Abschluss: Trägheitsmoment' },

    { path: 'dev/sims', component: DevSims, title: 'Simulationen (Entwicklung)' },
];
