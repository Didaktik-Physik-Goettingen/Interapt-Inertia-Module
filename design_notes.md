# Design notes — Lernmodul „Trägheitsmoment"

What was built and why: the decisions behind the module and its simulation, for anyone (or any Claude session) who extends it. **How to** run, deploy and extend it is in `README.md`. The plan it follows is `../interapt-portal/roadmaps/02-inertia.md`, and **why** this experiment gets a module is in `../interapt-portal/roadmaps.md` (section 4, *2 Das Trägheitsmoment*). This file takes over the plan's section 4 (decisions). The simulation's side (physics, scene, bridge) is in `../interapt-unity-simulations/design_notes.md`, section 9.

Built with Claude for Carlo (physics education group, Göttingen), 2026-12-10: the frame from a copy of the diffusion module's files (not its history), the Unity embedding from the precession module (section 7).


## 1 Status (2026-12-10)

Phases 1–5 of the plan are built and tested locally, plus parts of 6: the module's unit tests (377), the simulation's physics tests (25 NUnit, also run inside Unity with the precession's 17), a web build of the simulation (`Builds/InertiaWeb`, 15 MB, in the module's `frontend/public/sim/` from a local zip), and every simulation page in headless Chrome against that build, with its gate. **Not done:** phase 0 (Carlo's decisions D1–D10 and the lab facts L1–L8: section 6 lists how each was settled for now), Carlo's check of the scene in the editor (the Unity repo's working agreement: every scene step is accepted on screenshots), a release of the simulation (`inertia-sim-v1.0.0` in `sim.version` does not exist yet, so the deploy would stop at the fetch), tracking against the database, the hidden deploy (no remote yet) and the release.

Four numbered chapters, Messstrategie and Vertiefung on eight routes (Teil A with the Satz von Steiner and the Trägheitsellipsoid as sub-chapters), 22 sub-pages, 45 retryable questions, 15 glossary terms, 9 simulation embeds, 8 generated figures and one photo.

**Not released:** no card in the portal's `index.html`, `modul: ""` stays for Versuch 2 in `index-m.html`; reachable at `/inertia/` and as `login/?next=inertia` (the login page lists it under `MODULES`, devPort 4203).


## 2 Concept

### Decisions

| Decision | Why |
|---|---|
| **One linear path, no strands, no decision pages, no scored tests** (as precession; D10 as recommended) | One experiment and one research question (does a 3D tool carry over to a second topic; do linked modules help). Room is left for Versuch 1 as a second strand: the torsion chapter (p3) says nothing that is only true of Versuch 2's apparatus beyond the carrier and the disc of the static measurement. |
| **Four numbered chapters that follow the experiment** (Carlo, 2026-12-24) | Five were a lot. The ellipsoid belongs to Teil A in the lab (the Tischchen's oscillation periods in 15° steps give the polar diagram), and like the Satz von Steiner it says how Θ changes with the axis, shifted or tilted. So both are sub-chapters of „Teil A: Drehschwingungen“, as Präzession and Nutation are of precession's Der Kreisel, and „Teil B: Winkelbeschleunigung“ is number 4. Not three: Das Trägheitsmoment is the basis of both parts. Routes, page order, IDs and effort units are unchanged. |
| **The frame from the diffusion module, the Unity embedding from precession** | The plan says "copy precession". Diffusion is precession's frame plus two things worth having: `LearningPage` (sub-pages, MathJax, links, tracking, the effort pop-up and the way on, written once instead of per page) and `QuestionBlock` (one template line per question). Its canvas simulation was replaced by precession's `SimEmbed`, `SimPanel`, `SimGateService`, `fetch-sim.sh` and `sim.version`. Section 7 lists what differs from both. |
| **Everything visual in Unity** (Carlo, 2026-12-10) | Part A (bodies, axis, ellipsoid, torsion, Steiner, the polar plot) and Part B (wheel, falling mass, time marks, the flat strip) are one Unity simulation (`Assets/Inertia/`, its own build and release). The only drawing on the page is the plot of the student's own picked marks on p6 (below). |
| **Generic bodies, never the lab's** | Sizes and masses are the simulation's own (`BodyCatalog.cs`), chosen so the periods fall in the lab's range of about 0.7–3 s with D* ≈ 0.018 N m/rad (L4). Θ is never shown in SI units: only as a period (the stopwatch), a radius, a relative value (Θ/Θ_S) or a polar plot without a scale. |
| **No Tischchen in the simulation** | Its principal moments are Auswertung A3. The polar diagram is practised on an **Übungskörper**, two different dumbbells crossed in a plane, the long bar 20° from the mount's 0° mark (so the principal axes are not at 0° and 90°, which is a lesson of its own). |
| **The body is a segmented choice** (D6 as recommended) | Precession's rule "parameters are sliders" fits a body badly. One small row of buttons above the sliders; an exception recorded here. |
| **A stopwatch on the simulation's clock instead of a period readout** (D5 as recommended) | It rehearses the lab's measurement over several periods; it runs on simulated time, so slow motion doesn't change what it measures. On p3 and in the free simulation. |
| **Links to Versuch 3 and 4 as text boxes, not navigation** (D7 as recommended) | The order of the experiments differs between lab groups. The boxes (`.link-box`) say „Zum Versuch Pohlscher Resonator“ / „Zum Kreiselversuch“ and never comment on another module's notation. The portal's users are global, so the analysis can join the modules' data per student. |
| **Notation as in the script** (D2, decided by Carlo) | Θ for the moment of inertia, D for the torque, **D\*** for the Winkelrichtgröße (the script's symbol in chapter 3). p3 says once that the script writes D for both in chapter 2. |
| **No equation, figure or section numbers of the script** (Carlo, 2026-12-23) | A new edition may renumber them. The text shows the formula or names it, captions say „nach dem Skript“. Gl. 2.7 and 2.8 are called „die Formel der Anleitung für Θ“ and not shown, because deriving them is the protocol's task (rule 3 below). A test checks it (`script-references.spec.ts`); comments in the code may name them. |
| **Colour means quantity** | The moment of inertia and its ellipsoid **uni-blau-4**, the lightest university blue (Carlo, 2026-12-10, replacing forst-grün): the ellipsoid, its radius along the axis, the tangent plane, the plots' points, the figures. ω uni-blau-1, L uni-blau-3 (close to uni-blau-4: L is an opaque arrow, the ellipsoid translucent), the torque physik-gelb, as in precession; forces and axes graphite. |
| **Predictions before the simulations that answer them** | The dumbbell's easiest axis (p2), disc vs. ring (p3), the cube (p5): the question comes first in the template; a test checks the order. |
| **The cube's sphere only on its own page** | p5's ellipsoid page has no aspect-ratio slider: at 1 it would show the cube's sphere a page before the cube prediction (a test checks it). |
| **Part B: the student measures the strip** | After one revolution the strip lies flat in the scene with a ruler; the student clicks marks, the sim reports their positions read to 0.5 mm, the panel lists them with the spacing to the previous mark, and the page plots spacing against time (points only, `shared/points-plot`). No fit, no a, no Θ. |

### Spoiler rules (the plan's section 7)

1. **No Θ in SI units for any body**, no lab dimensions or masses. The sim reports no Θ, no period and no acceleration (its state: section 4).
2. **Nothing of the Tischchen beyond the method**: the Übungskörper instead.
3. **Gl. 2.7 and 2.8 are not derived.** p6 gives the ingredients (the two equations of motion, the rolling condition, the tension below m g, the pendulum's parts) and says that combining them is the protocol's task. D1 (precession p3 derives the equivalent of 2.8) is left as recommended: precession unchanged, the box on p6 says only that the method is the same. A test rejects the formulas in every string.
4. **Footnote 2 (D\* to the right and to the left) is not answered**; p3 mentions it as the protocol's question.
5. **A2(b)'s formulas:** one worked example, the thin rod about its centre (p2, and the glossary), and the literature; no table (D3 as recommended). A test rejects ½ m R², ⅖, ⅙, ½ m (r₁² + r₂²) and 2 m d² in every string; two hints that came close (the cylinder's ½ m R², the disc's 2 : 1) were reworded.
6. **The cube:** a prediction, then the sphere in the simulation, no formula, no number (D4 as recommended). The text explains why with cos²α + cos²β + cos²γ = 1 and says the protocol will show whether the measurement agrees.
7. **The Kreiselversuch:** its Θ₁ and Θ₃ only as an ordering (Θ₁ > Θ₃ about the pivot), never a ratio (its Auswertung 5); a test checks both.

### Learning path

| # | Route | Chapter (nav) | Sub-pages | Embeds |
|---|---|---|---|---|
| 1 | `p1-setup` | Einstieg: Versuchsaufbau | Einführung · Komponenten · Messprogramm | — |
| 2 ★ | `p2-inertia` | Das Trägheitsmoment | Masse der Drehbewegung · Es kommt auf die Achse an · Vom Massenpunkt zum Körper | `p2-axes` |
| 3 | `p3-torsion` | Teil A: Drehschwingungen | Die Winkelrichtgröße · Schwingungsdauer und Trägheitsmoment · Messen mit dem Drehgestell | `p3-torsion` |
| · ★ | `p4-steiner` | Der Satz von Steiner (sub-chapter) | Achse durch den Schwerpunkt · Parallele Achsen | `p4-steiner` |
| · ★ | `p5-ellipsoid` | Das Trägheitsellipsoid (sub-chapter) | Trägheitsmoment und Richtung · Das Ellipsoid · Erwartung: der Würfel · Das Polardiagramm | `p5-ellipsoid`, `p5-cube`, `p5-polar` |
| 4 ★ | `p6-acceleration` | Teil B: Winkelbeschleunigung | Drehmoment und Winkelbeschleunigung · Der Papierstreifen · Das Rad als Pendel | `p6-strip` |
| ⏱ | `p7-measurement` | Messstrategie | Ablauf und Sorgfalt · Freie Simulation | `free-lab` |
| 🔍 ★ | `p8-outlook` | Vertiefung: Der Kreisel | Drehimpuls und Winkelgeschwindigkeit · Das Rad des Kreisels | `p8-l-omega` |
| — | `target/tar-inertia` | Abschluss | Offene Stellen · Lernpfad | — |

★ effort rating: p2; p3 and p4 together, asked at the end of p4 (unit `p4-steiner`); p5; p6; p8. Not rated: p1 and p7, the rule of the other modules. Differences from the plan's page list: p1 page 1 has no video (L6 open) and page 2 shows the portal's photo, a labelled schema of the Drehgestell and a labelling task for Part B; p1's measuring programme is a list, not a figure; 45 questions instead of the plan's 30–35.


## 3 The page side of the simulation

- `shared/sim-embed/` and `shared/sim-panel/` are precession's, with this simulation's names (`inertia-module` / `inertia-sim`), commands, state and presets; the assembly game's parts and the ω_P average are gone.
- **Gates may read the sim's state** (`gate(runs, state)`): p6's gate needs a finished strip with six picked marks, which only the sim knows. The other gates read the recorded segments, as in precession.
- **Sliders with stops**: the cube's tilt moves over 0, 15, 30, 45, 54.7, 70, 90° (the corner axis at arccos(1/√3) = 54.7° at yaw 45°), the falling mass over the lab's 0.1, 0.2, 0.5, 1 kg. `display` scales a value for the label (the offset is sent in m and shown in cm).
- `Auslenken` deflects by the amplitude and lets go; a new amplitude does the same. The amplitude is a slider only on p3 and in the free simulation.
- p6's plot is the page's own: the picked marks from the sim's state, the spacing of each to its predecessor (when that one is picked too) against n · 0.1 s. Points only.


## 4 The sim contract, in short

Full detail: `InertiaWebBridge.cs` and `InertiaSim.cs` in `../interapt-unity-simulations/Assets/Inertia/Scripts/`; the template's allowlist is `Assets/WebGLTemplates/InertiaModule/index.html`. Keep the three in step.

- **Page → sim** `{source:'inertia-module', type:'command', cmd, value}`. **Sim → page** `{source:'inertia-sim', type:'ready'}` once, then `type:'state'` at ~10 Hz in real time (also while paused).
- **`ApplyPreset`** is a complete state (`setup`, `body`, `aspect`, `tiltDeg`, `yawDeg`, `axisOffset` in m, `amplitudeDeg`, `oscillating`, `spinning`, `spinRpm`, `torsionConstant` (0 = default), `fallingMassKg`, `plot`, `timeScale`, `paused`, `show`) and always one restart. Missing keys take the sim's defaults: helpers off, the stand on. Every preset sets every show flag (a test checks it).
- **Restart** (`run` + 1): `ApplyPreset`, `SetBody`, `Restart`. **Continue** (`segment` + 1): `SetTiltDeg`, `SetYawDeg`, `SetAxisOffset`, `SetAspect`, `SetSpinRpm`, `SetAmplitudeDeg` and `StartOscillation` (deflect and let go), `SetFallingMassKg`, `Release` (Part B). **Neither**: `SetHelpers` (partial), `SetTimeScale`, `SetPaused`, `ClearPicks`, `Stopwatch` (`toggle` | `start` | `stop` | `reset`).
- **State**: `run, segment, time, setup, body, tiltDeg, yawDeg, axisOffset, aspect, phiDeg, oscillating, spinning, axisRadius` (the ellipsoid's radius along the axis in display metres, −1 when the axis misses the centre of mass), `stopwatch, stopwatchRunning, polarPoints, steinerPoints, fallingMassKg, released, wheelDone, marks, picks[{index, positionMm}], paused`. Never a Θ, a period or an acceleration.
- **Orientation**: yaw turns the body about its own vertical axis, then tilt about the horizontal (physics y, the view's depth): at yaw 0 a tilt stands the long bodies (rod, dumbbell, cuboid) up. The Übungskörper lies in the plane the tilt turns it in, so its axes all lie in one plane, as the Tischchen's.
- **Plots in the scene**: `plot: 'steiner'` collects Θ/Θ_S against d² in cm² at each offset; `plot: 'polar'` collects 1/√Θ relative to the body's largest, at each tilt, drawn filled and mirrored through the centre (hollow). The values carry ±1–1.2 % scatter, the same for the same setting within a preset, so the plots read like measurements.


## 5 Embeds (designed page by page; values chosen on screenshots, 2026-12-10)

| Embed (page) | Target | Preset essentials | Controls | Gate |
|---|---|---|---|---|
| `p2-axes` (p2 2/3) | Θ depends on the axis | dumbbell, oscillating 60°, axis shown | Körper (Hantel, Stab), Neigung 0–90°, Auslenken | two tilts |
| `p3-torsion` (p3 2/3) | same mass farther out, longer period; T independent of the amplitude | disc, oscillating 60°, stopwatch | Körper (Scheibe, Ring), Auslenkung 30–90°, Auslenken | both bodies oscillated |
| `p4-steiner` (p4 2/2) | Θ grows with d² | rod, oscillating, axis, Steiner plot | Achsabstand d 0–12 cm, Zeitlupe | three offsets |
| `p5-ellipsoid` (p5 2/4) | radius 1/√Θ; long body, long ellipsoid | cuboid 1 : 2 : 4, no stand, ellipsoid, axis, radius marker | Neigung, Drehung 0–90°; switch Hauptachsen | tilt 0° and 90° |
| `p5-cube` (p5 3/4) | the cube's ellipsoid is a sphere | cube, yaw 45°, no stand, ellipsoid, radius marker | Neigung (stops to 54.7°) | the corner axis |
| `p5-polar` (p5 4/4) | the polar diagram fills point by point | Übungskörper on the stand, axis, polar plot | Drehwinkel 0–180° in 15°; switch Trägheitsellipsoid | seven angles |
| `p6-strip` (p6 2/3) | marks spread linearly in time | wheel, 0.2 kg | Masse (0.1, 0.2, 0.5, 1 kg), Loslassen, Auswahl löschen; picked marks as a table | a finished strip, six picks |
| `free-lab` (p7 2/2) | free experimenting | rod, oscillating, stopwatch | the seven lab bodies, Auslenkung, Achsabstand, Neigung, Drehung, Zeitlupe, Auslenken; switches Drehachse, Trägheitsellipsoid, Hauptachsen | none |
| `p8-l-omega` (p8 1/2) | L⃗ not parallel to ω⃗ off the principal axes; normal to the ellipsoid | cuboid at 30°, driven at 20 U/min, no stand, ellipsoid, L, ω, labels | Neigung 0–90°, Drehzahl 10–60 U/min; switches Tangentialebene, Drehmoment des Lagers | two tilts |

Panel rules as in precession (its section 5): one target per embed, helpers off unless needed, at most three controls that change the experiment (a test checks it), "Weiter" greyed out until the gate holds and released in dev mode or when the sim can't load. `/dev/sims` shows every embed on one page in dev mode.


## 6 How the plan's open points were settled for now

### Decisions (Carlo to confirm; all as the plan recommends unless noted)

| | Settled as |
|---|---|
| D1 precession p3 and Gl. 2.8 | precession unchanged; here not derived, p6's box names the same method |
| D2 notation | decided by Carlo: Θ, D, D\* |
| D3 A2(b)'s formulas | the thin rod and the literature; checked by a test |
| D4 the cube | prediction, then the sphere, no number |
| D5 the period | the stopwatch on the sim's clock, no readout |
| D6 choosing a body | a segmented choice |
| D7 links to 3 and 4 | text boxes, no navigation |
| D8 scope | both kept: p8 and `p5-polar` |
| D9 names | `interapt-inertia-module`, `/inertia/`, `inertia`, „Trägheitsmoment“, port 4203 |
| D10 Versuch 1 | not in this version; p3 kept free of Versuch-2-only content |

### Lab facts (L1–L8): what the module assumes

| | Assumed | Where |
|---|---|---|
| L1 the carrier | its Θ adds to the body's (the sim includes 2.4·10⁻⁴ kg m²); p3 says how it is handled is told at the lab place | p3 2/3, `TorsionDefaults` |
| L2 the bodies | generic, in the lab's period range | `BodyCatalog` |
| L3 the Tischchen | not modelled; the Übungskörper is a crossed pair of dumbbells, so it looks nothing like a table | `BodyCatalog` |
| L4 the static D\* measurement | a thread over the disc's rim, six weights, both directions; D\* ≈ 0.018 N m/rad in the sim | p3 1/3, figure |
| L5 Part B | R = 25 cm, r = 4 cm, Θ_wheel 0.06 kg m², friction 2 mN m: 14–46 marks per revolution for 1–0.1 kg; the strip measured with a ruler (0.5 mm) | `WheelDefaults` |
| L6 a video | none; the photo instead | p1 2/3 |
| L7 common mistakes | the plan's list (Θ of the body alone, shape for distribution, Steiner's d, the tension as m g, the cube) | the questions |
| L8 2FB | all of Parts A and B | — |


## 7 Shared files that differ

From the diffusion copy (whose frame is precession's): `shared/diffusion-sim/`, `shared/run-table/`, `virtual-run.ts` and diffusion's pages, terms and figures removed; `html-report.service.ts`, `mark-context.ts` and `shared/mark-context/mark-context-dialog.component.ts` taken back from precession (no `runTable` block); `mark-anchor.ts`: `MARK_EXCLUDE` names `app-sim-embed`, `app-sim-panel`, `app-question`, `app-numeric`, `app-points-plot`. Kept from diffusion: `LearningPage`, `QuestionBlock`, the number question (unused here), `points-plot`, `segmentFromUrl()`. From precession: `shared/sim-embed/` (without `assembly-hints.ts`) and `shared/sim-panel/`, both rewritten for this simulation (section 3), `tools/fetch-sim.sh`, the `public/sim` asset mapping in `angular.json`, the deploy's fetch step. New: `.link-box` in `learning-page.css`. The specs copied from diffusion point at this module's routes.


## 8 Pitfalls

- **The simulation is built on a copy of the Unity project** while the editor holds the lock: the Unity repo's `design_notes.md`, section 6. New scripts get their `.meta` (and so their GUID) in the copy: copy the `.meta` files back before the open editor imports the scripts and makes its own, or the scene loses its components.
- **`fetch-sim.sh` with a local zip** for testing: `bash tools/fetch-sim.sh ../interapt-unity-simulations/Builds/InertiaWeb.zip`. `sim.version` names a release that doesn't exist yet.
- **Headless Chrome** needs `--use-angle=swiftshader --enable-unsafe-swiftshader`; each embed loads its own copy of the build, so `/dev/sims` is slow there.
- **No glossary links inside glossary entries** (Carlo, 2026-12-14): only the learning pages handle clicks on `data-glossary`; in an entry the link is dead. Other terms stay plain text there. Checked by `glossary-terms.spec.ts`.
- Inherited: zoneless change detection (diffusion's notes, section 8), the portal's `php -S` needing `PHP_CLI_SERVER_WORKERS=4`.


## 9 Open items

- **Phase 0:** Carlo's decisions D1–D10 (section 6) and the lab facts L1–L8, from a lab visit, the tutors and one anonymised protocol; then the sim's constants and p3's carrier sentence.
- **The simulation in the editor:** Carlo's check of the scene (menu *Inertia → Create scene*) and of every preset on screenshots; a release `inertia-sim-v1.0.0` with `InertiaWeb.zip`; then the module's deploy can fetch it.
- **Review of texts and questions** (Carlo, tutors): all are first drafts (2026-12-10). In particular the stand's look (generic, from Bild 2.1), the description of the static D\* measurement (a thread over the disc's rim: L4), the Übungskörper's question on p5 4/4 (it asks for an angle read off the simulation, about 160°), and whether 45 questions are too many for 22 sub-pages.
- **Not yet looked at:** the effort pop-up and the marks overlay in this module, phones and real touch devices (the strip's picking uses the pointer; the camera has no touch rotation, as in precession), screen readers on the canvas.
- **Tracking against the database** and the hidden deploy (a GitHub repository and its secrets; the workflow is ready). The server's `api/config.php` needs `'inertia'` under `modules` only when tracking is to be tested there, with test accounts.
- **Inherited:** the header and nav CSS exceed the 5 kB component budget (warnings, as in the other modules).


## Fehlerfortpflanzung (2026-12-23)

The Messstrategie has a block „Welche Größe bestimmt den Fehler?“ on the experiment's own formula and below it the offer of the unit „Fehlerfortpflanzung“ (`../interapt-fehler-module/`), which opens in a new tab; the glossary has the entry „Fehlerfortpflanzung“. `p7-measurement` (1/2) ends with it. Gl. 2.8 is named there but not printed (spoiler rule 3); the plan's block has the formula. `.optional-offer` in `styles.css` is copied from the diffusion module. The block has no question and no page of its own, so totals and IDs stay. It is in the HTML report, the offer isn't. The address and `window.open` are in `core/services/error-unit.ts` (the same file in every module). **Deploy the unit before this module**, or the button opens an error page. Why: `../interapt-portal/roadmaps/fehlerfortpflanzung.md`.
