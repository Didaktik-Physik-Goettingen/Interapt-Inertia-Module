# Lernmodul zum Trägheitsmoment

Lernmodul zum Experiment "Das Trägheitsmoment" (Versuch 2) des Grundpraktikums zur Experimentalphysik I der Georg-August-Universität Göttingen.

It prepares students for the lab session in one linear path: the setup, the moment of inertia as the „mass of rotation“ and its dependence on the axis, the torsion oscillation and the Winkelrichtgröße, the Satz von Steiner, the inertia ellipsoid and the polar diagram, Part B (angular acceleration from a falling mass, the paper strip, the wheel as a pendulum) and the measurement strategy. A Vertiefung links the ellipsoid to the gyroscope. A 3D Unity simulation is embedded on nine pages; a personal summary of the learning path closes the module.

**Not released** (2026-12-10): no card on the portal's landing pages; reachable at `/inertia/` and through `login/?next=inertia` only (the portal's `roadmaps.md`, section 7).

This README says how to run, deploy and extend the module. **Why** it is built the way it is (concept, simulation contract, spoiler rules, open items) is in [design_notes.md](design_notes.md). The plan it was built from is `../interapt-portal/roadmaps/02-inertia.md`. The simulation lives in `../interapt-unity-simulations/` (`Assets/Inertia/`).

The frame (tracking, summary and HTML report, glossary, marks, designs, the linear nav, `LearningPage`) is copied from the [diffusion module](../interapt-diffusion-module/), the Unity embedding from the [precession module](../interapt-precession-module/). The login, the API and the database are the portal's (`../interapt-portal/`).


## Project Structure Tree

<details>
<summary>Project Structure Tree</summary>

```
.htaccess                                       // routing: Angular URLs → index.html (RewriteBase / locally)
.gitignore
README.md
design_notes.md                                 // decisions and their reasons, open items
sim.version                                     // the simulation release the deploy fetches (inertia-sim-v*)
│
├── .github/workflows/deploy.yml                // CI/CD: fetch the sim, build, SFTP deploy to /inertia/ on push to master
│
├── tools/
│       fetch-sim.sh                            // puts InertiaWeb.zip (a release, or a local zip) into frontend/public/sim/
│       make_figures.py                         // generates the drawn SVG figures in assets/images
│
└── frontend/                                   // Angular application (port 4203)
    │   angular.json                            // build configuration; ng serve on 4203; public/sim → <base>/sim
    │   proxy.conf.json                         // dev proxy: /api → the portal on localhost:8000
    │
    └── src/
        │   index.html                          // app shell + MathJax configuration
        │   styles*.css                         // global styles, designs (M, Classic, Barbie), evaluation, simulation, summary
        │
        ├── assets/                             // icons, the photo, generated figures per page
        │
        └── app/
            │   app.routes.ts                   // all routes, including the dev page /dev/sims
            │
            ├── core/services/                  // tracking, session, summary, report, marks, glossary views
            ├── shared/
            │   ├── sim-embed/                  // the Unity iframe, its messages, sim-presets.ts (one entry per embed)
            │   ├── sim-panel/                  // the controls below it: sliders, body choice, switches, stopwatch, picks
            │   ├── points-plot/                // points-only plots (SVG): p6's mark spacings
            │   ├── evaluation/                 // question types; question-block/ picks the type
            │   └── header/ footer/ nav-bar/ side-dock/ glossary-overlay/ mark-*/ marks-overlay/ unclear-review/
            │
            └── features/
                ├── home/                       // start page
                ├── glossary/ glossary_features/// 15 terms, one component each, registry glossary-terms.ts
                ├── learning_features/          // p1–p8; learning-page.ts: what every page does
                ├── target_features/            // tar-inertia: Offene Stellen and the Lernpfad
                └── dev/                        // /dev/sims: every embed on one page (dev mode only)
```
</details>


## Running Locally

You need Node.js 22 or newer, the simulation build, and for saving progress the portal `../interapt-portal/` (login, PHP API, Docker MySQL) set up as its README says.

```bash
bash tools/fetch-sim.sh                 # the release in sim.version (none yet: see below)
bash tools/fetch-sim.sh ../interapt-unity-simulations/Builds/InertiaWeb.zip   # or a local build
cd frontend
npm install
npx ng serve                            # port 4203 (angular.json), where the login page sends it
```

A local build of the simulation: in `../interapt-unity-simulations`, menu *Inertia → Build web version* (or `SimBuild.BuildInertiaFromCommandLine` in batch mode), then `Tools/package-web-build.sh Inertia` → `Builds/InertiaWeb.zip`. Its README has the release steps; the tag is `inertia-sim-v*`, the release file `InertiaWeb.zip`.

With the portal running (`sudo docker compose up -d` and `PHP_CLI_SERVER_WORKERS=4 php -S localhost:8000 api/router.php` in `../interapt-portal/`):

- **`http://localhost:8000/login/?next=inertia`**: log in like a student (progress is saved; `inertia` must be under `modules` in the portal's `api/config.php`)
- **`http://localhost:4203`**: the app directly; without a login as a guest (nothing is saved)
- **`http://localhost:4203/dev/sims`**: every simulation embed on one page (dev mode: `sessionStorage.devMode = 'true'`, or Shift+Alt+D and the phrase)

Tests: `npx ng test --watch=false` (all specs, including the presets, the gates and the question and spoiler checks). The simulation's physics has its own NUnit tests in the Unity project.

Figures: `python3 tools/make_figures.py frontend/src/assets/images`.


## Deploying to the Server

Pushing to `master` runs `.github/workflows/deploy.yml`: `npm ci`, **`tools/fetch-sim.sh`** (the release named in `sim.version`; a missing release stops the job before anything is uploaded), the build timestamp, `ng build --base-href "https://interapt.uni-goettingen.de/inertia/"`, a production `.htaccess` (`RewriteBase /inertia/`), and an SFTP mirror of the build to `SFTP_REMOTE_DIR` (`--delete`). The secrets are the same five as in the other modules (`SFTP_HOST`, `SFTP_PORT`, `SFTP_USER`, `SFTP_PASS`, `SFTP_REMOTE_DIR`, the last pointing at the `inertia/` directory).

**Before the first deploy** (the plan's phase 7, hidden deploy): the repository has no remote yet, and `inertia-sim-v1.0.0` is not released. Deploying puts the module at `/inertia/` but shows it nowhere: the landing pages get no card until Carlo releases it. Tracking on the server needs `'inertia'` under `modules` in the server's `api/config.php`; keep test accounts apart (their own course key).

A new simulation version: release it in the Unity repo, write its tag into `sim.version`, commit; the deploy fetches it.


## API

The module calls the portal's API at the server root, relative to its `<base href>` (`../api/…`), with `MODULE_NAME = 'inertia'` (`storage-prefix.ts`):

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/me` | Who is logged in (on startup); 401 = guest |
| GET | `/api/progress?module=inertia` | Page visits, latest attempts, ratings, marks of this module |
| POST | `/api/progress/save` | `{module, visits, attempts, ratings, marks, glossary}` |

Nothing of the simulation is sent (no stopwatch readings, no picked marks).


## Project Services (module-specific ones)

- **storage-prefix.ts:** `'inertia:'` and `MODULE_NAME = 'inertia'`; unique, because all modules share one origin and one `localStorage`
- **effort-units.ts:** p2, p4 (for p3 + p4), p5, p6 and p8 are rated
- **summary.service.ts:** labels and page totals
- **learning-report-registry.ts:** every sub-page's blocks for the report

Everything else is the shared frame, as in the precession module's README.


## Adding a Learning Page

A page is a component extending `LearningPage` (`features/learning_features/learning-page.ts`) with its `<page>-content.ts` and `<page>-questions.ts`; it uses the shared `learning-page.css`. Each question is one line in the template: `<app-question [questionId]="q.questionN.questionId" [def]="q.questionN" (answered)="onAnswered('questionN', $event)" />`. Then:

1. Route in `app.routes.ts`
2. Segment and sub-pages in `SEGMENTS` (`shared/nav-bar/segments.ts`); `segmentFromUrl()` finds it by its route
3. Tracking ID in `MODULE_LABELS`, route in `PAGE_LABELS` and `PAGE_TOTALS` (`summary.service.ts`)
4. One `PAGE_REGISTRY` entry per sub-page, blocks in the template's order (`learning-report-registry.ts`)
5. An entry in `PAGES` of `learning-question-feedback.spec.ts`, and the content module in `CONTENT` there (the spoiler checks read it)
6. A simulation: its preset in `shared/sim-embed/sim-presets.ts` (and its id in the list that `sim-presets.spec.ts` expects), `<app-sim-embed presetId="…" />` in the template, the page's "Weiter" bound to `gate('…')`. A new command or state field also goes into the Unity bridge and the template's allowlist (design_notes.md, section 4).

Conventions: routes `learning/p<n>-<name>`, tracking IDs `p<n>-<name>-module`, question IDs `p<n>-<name>-<k>-<description>`; IDs are stored in the database, so choose them once. German, formal "Sie". Never spoil the Auswertung (design_notes.md, section 2).


## Features

### Learning Path

| # | Route | Chapter | Sub-pages | Simulation | Questions |
|---|---|---|---|---|---|
| 1 | `p1-setup` | Einstieg: Versuchsaufbau | Einführung · Komponenten · Messprogramm | — | 5 |
| 2 ★ | `p2-inertia` | Das Trägheitsmoment | Masse der Drehbewegung · Es kommt auf die Achse an · Vom Massenpunkt zum Körper | `p2-axes` | 6 |
| 3 | `p3-torsion` | Teil A: Drehschwingungen | Die Winkelrichtgröße · Schwingungsdauer und Trägheitsmoment · Messen mit dem Drehgestell | `p3-torsion` | 7 |
| · ★ | `p4-steiner` | Der Satz von Steiner | Achse durch den Schwerpunkt · Parallele Achsen | `p4-steiner` | 4 |
| · ★ | `p5-ellipsoid` | Das Trägheitsellipsoid | Trägheitsmoment und Richtung · Das Ellipsoid · Erwartung: der Würfel · Das Polardiagramm | `p5-ellipsoid`, `p5-cube`, `p5-polar` | 9 |
| 4 ★ | `p6-acceleration` | Teil B: Winkelbeschleunigung | Drehmoment und Winkelbeschleunigung · Der Papierstreifen · Das Rad als Pendel | `p6-strip` | 8 |
| ⏱ | `p7-measurement` | Messstrategie | Ablauf und Sorgfalt · Freie Simulation | `free-lab` | 2 |
| 🔍 ★ | `p8-outlook` | Vertiefung: Der Kreisel | Drehimpuls und Winkelgeschwindigkeit · Das Rad des Kreisels | `p8-l-omega` | 4 |
| — | `target/tar-inertia` | Abschluss | Offene Stellen · Lernpfad | — | — |

· is a sub-chapter of Teil A. ★ effort rating after the chapter (p3 and p4 together, at the end of p4). 45 questions: single and multiple choice and one labelling task (`p1-setup-2-rad-beschriften`).

### Glossary

angular-acceleration (Winkelbeschleunigung) · centre-of-mass (Schwerpunkt) · imbalance (Unwucht) · inertia-ellipsoid (Trägheitsellipsoid) · inertia-tensor (Trägheitstensor) · moment-of-inertia (Trägheitsmoment) · parallel-axis (Satz von Steiner) · physical-pendulum (Physikalisches Pendel) · polar-diagram (Polardiagramm) · principal-axis (Hauptträgheitsachse) · principal-moment (Hauptträgheitsmoment) · torque (Drehmoment) · torsion-constant (Winkelrichtgröße) · torsional-oscillation (Drehschwingung)

### Figures

The photo (`p1_setup/versuch.jpg`) is the portal's `assets/m/versuch-2.jpg`. Everything else is generated by `tools/make_figures.py`: the Drehgestell labelled, Part B numbered for the labelling task and labelled, point masses around an axis, the static D\* measurement, Steiner's two axes, a polar diagram of an invented body, the forces in Part B, and the tangent plane with L⃗ and ω⃗.
