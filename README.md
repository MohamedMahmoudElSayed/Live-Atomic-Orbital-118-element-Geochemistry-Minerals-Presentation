# 118-Element Live Atomic Orbital & Geochemistry Minerals Presentation

An interactive, self-contained HTML5/CSS3/JavaScript scientific presentation and geochemical analytical reference that builds the **118 IUPAC elements** sequentially from **Hydrogen ($Z = 1$, $1s^1$, $53\text{ pm}$)** to **Oganesson ($Z = 118$, $7p^6$)**, combining real-time, illustrative 3D angular-orbital shape clouds, visual electron addition physics, and the **MMG 7-Suite Geochemical Analytical Method Selection** framework.

---

## Key Features

### 1. Live Sequential Aufbau Build (`Z = 1 → 118`) & 3D Orbital Visualizer
- **Starts at Hydrogen ($Z = 1$):** Initializes and resets directly on **Hydrogen** ($1s^1$, $53\text{ pm}$, s-block gold `#f5b942`), illuminating the periodic table progressively as atomic number $Z$ advances.
- **Illustrative Angular-Orbital Shape Engine:** Renders a real-time, drag-rotatable 3D particle illustration using pre-rendered radial glow sprites and $O(N)$ two-pass front/back depth bucketing:
  - **s-orbitals (`#f5b942` Gold):** Spherical shells ($1s\text{–}7s$, $l=0$).
  - **p-orbitals (`#f46b78` Coral Pink):** Orthogonal dumbbell lobes ($p_x, p_y, p_z$, $l=1$).
  - **d-orbitals (`#3b82f6` Electric Blue):** Cloverleaf and torus-lobe symmetries ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}, d_{z^2}$, $l=2$).
  - **f-orbitals (`#14b8a6` Vibrant Teal):** Seven illustrative cubic angular patterns ($l=3$); the renderer does not display a named, normalized radial-and-angular atomic wavefunction.
- **Visual Electron Addition Engine:**
  - **Incoming Electron Capture FX:** Every forward step in $Z$ launches a glowing incoming electron (`e⁻`) with a 16-segment comet trail into the newly populated 3D orbital lobe, triggering an expanding shockwave ring, 18 radial sparks, a nucleus pulse, and a capture notification toast (`+1 e⁻ (Z=...) → subshell (↑/↓)`).
  - **Cumulative K–Q Quantum Shell Rings (`Shells: ON/OFF`):** Overlays concentric `K` through `Q` rings around the 3D orbital cloud with all $Z$ orbiting electrons, highlighting the newly added $Z$-th electron.
  - **Hund's Rule Orbital Box & Spin-Arrow (`↑`/`↓`) Strip:** Visualizes parallel spin-up (`↑`) filling before spin-down (`↓`) pairing across degenerate orbitals, complete with callouts for all **20 Aufbau exceptions** ($\text{Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa, U, Np, Cm, Lr}$).
- **Atomic-Radius Reference Scale:** Displays Clementi-series calculated SCF radii for Z=1–86 and estimated values for Z=87–118. These are not interchangeable with covalent, metallic, ionic, or van der Waals radii.

---

### 2. Geochemical Analytical Method Selection Suites (`01–07`)
Integrates mineral host phases, sample decomposition chemistry, instrumental finishes, stoichiometric oxide conversion factors, and QA/QC caveats across the **7 MMG Geochemical Analytical Suites**:

| Shortcut | Suite Code & Name | Target Elements & Analytical Workflow |
| :---: | :--- | :--- |
| **`0`** | **All 118 Elements** | Full progressive periodic table colored by valence orbital block (`s`, `p`, `d`, `f`). |
| **`1`** | **01 · Fire Assay** | **Pb-FA** ($30\text{–}50\text{ g}$ litharge fusion + cupellation) for $\text{Au, Ag}$ (+$\text{Rh, Pd, Pt}$); **NiS-FA** + $\text{Te}$ co-precipitation mandatory for $\text{Ru, Os, Ir}$ to prevent $\text{RuO}_4/\text{OsO}_4$ volatilization. |
| **`2`** | **02 · Master 118-Element Chart** | Color-codes the entire 118-element table by primary geochemical routing suite (`01`, `03`–`07`, and synthetic elements). |
| **`3`** | **03 · Major & Refractory (Fusion / XRF)** | **11 Majors** ($\text{Si, Al, Fe, Ca, Mg, Na, K, Mn, P, Sr, Ba}$) via $\text{Li}_2\text{B}_4\text{O}_7/\text{LiBO}_2$ ($1000\text{–}1050^\circ\text{C}$); **7 Dual-Route** ($\text{Ti, V, Cr, Zr, Nb, Hf, Ta}$); **5 Peroxide Fusion** ($\text{Be, B, Mo, Sn, W}$ at $480\text{–}650^\circ\text{C}$). |
| **`4`** | **04 · Base Metals & Pathfinders (AR / 4-Acid)** | **7 Volatile Pathfinders** ($\text{As, Se, Cd, Sb, Te, Hg, Bi}$) via Aqua Regia ($85\text{–}95^\circ\text{C}$); **24 Shared Metals**; **10 Silicate-Hosted** ($\text{Be, Na, Mg, Al, K, Ca, Ti, Y, La, Ce}$) requiring Four-Acid ($\text{HF}$). |
| **`5`** | **05 · REE & Actinides (Fusion + ICP-MS)** | **LREE + Y/Sc** ($\text{La–Eu, Y, Sc}$) & **HREE** ($\text{Gd–Lu}$) + $\text{Th, U}$ via Li-borate or $\text{Na}_2\text{O}_2$ fusion for total TREO (dissolving refractory xenotime/zircon); $(\text{NH}_4)_2\text{SO}_4/\text{NaCl}$ leach for IAC clays. |
| **`6`** | **06 · Combustion & Vapor (LECO / CV-AAS)** | **$\text{C, S}$** via $1350\text{–}1450^\circ\text{C}$ $\text{O}_2$ combustion IR ($\text{V}_2\text{O}_5$ accelerator for barite; ARD $\text{MPA} = \%\text{S}_{\text{sulfide}} \times 30.6$); **$\text{Hg}$** CV-AAS/AFS; **Hydrides** ($\text{As, Se, Sb, Te, Bi, Sn, Ge}$); **IGF** ($\text{O, N, H}$). |
| **`7`** | **07 · Specialized, Halogens & Isotopes** | **Halogens** ($\text{F, Cl, Br, I}$) via $1000\text{–}1100^\circ\text{C}$ pyrohydrolysis or alkaline fusion; **Stable** ($\delta^2\text{H}, \delta^{18}\text{O}, \delta^{13}\text{C}, \delta^{15}\text{N}, \delta^{34}\text{S}, \delta^{65}\text{Cu}, \delta^{66}\text{Zn}, \delta^{56}\text{Fe}, \delta^{98}\text{Mo}$), **Radiogenic** ($\text{Rb–Sr, Sm–Nd, Lu–Hf, Re–Os, U–Th–Pb}$), **Noble Gases**, and **NORM**. |

---

## Project Files

- **Live site:** https://mohamedmahmoudelsayed.github.io/Live-Atomic-Orbital-118-element-Geochemistry-Minerals-Presentation/ (GitHub Pages serves `index.html` from the repository root; the reference PDF sits at the same address as `periodic_orbital_geochemistry_reference.pdf`).
- **`index.html`** — The complete, zero-dependency single-file interactive web application (HTML5, CSS3, and vanilla JavaScript) with responsive mobile/desktop layout, 3D orbital canvas engine, progressive 18-column periodic table, and slide-over **Specs & Geochem** inspection drawer.
- **`periodic_orbital_geochemistry_reference.pdf`** — Print-formatted reference document summarizing orbital block symmetries, Suites `01–07`, stoichiometric oxide conversion multipliers, precious-metal unit reconciliations, and the full 118-element schedule.
- **`Readme.md`** — Project overview, analytical suite reference, keyboard shortcuts, and architecture notes.

---

## Controls & Keyboard Shortcuts

| Key / Control | Action |
| :--- | :--- |
| **`Space`** | Play / Pause sequential build from $Z = 1$ to $Z = 118$ |
| **`←` / `→`** | Step backward or forward by one atomic number ($Z$) |
| **`Home`** or **`H (1)` / `Reset`** | Return to **Hydrogen ($Z = 1$, $1s^1$)** and replay electron capture |
| **`0` – `7`** | Switch active Geochemical Analytical Suite filter (`0` = All 118, `1`–`7` = Suites `01`–`07`) |
| **`S`** | Toggle cumulative **K–Q** quantum shell rings on the 3D canvas |
| **`I`** | Open / close the **Specs & Geochem** slide-over inspection drawer |
| **`Esc`** | Close the slide-over inspection drawer |
| **Canvas Drag** | Click/touch and drag across the 3D orbital stage to rotate the probability cloud in 3D |
| **Speed (`0.5x`–`4x`)** | Adjust auto-advance playback speed |

---

## Technical Architecture

- **Zero External Dependencies:** All styles, typography stacks, 118-element datasets, spherical-harmonic samplers, and geochemical tables are bundled in a single self-contained HTML file that runs offline in any modern desktop or mobile browser.
- **60fps Adaptive Canvas Rendering:** Uses offscreen cached radial glow sprites (`GLOW_SPRITES`), adaptive particle counts (`700` on mobile viewports `< 768px`, `1,100` on desktop), `ResizeObserver` scaling with `devicePixelRatio` capped at `2`, clamped frame delta-time ($\Delta t \le 0.05\text{ s}$), automatic pausing on `visibilitychange`, and `prefers-reduced-motion` support.
- **Strict DOM Safety:** Constructs all dynamic UI tiles, badges, orbital spin boxes, and drawer views via `document.createElement` and `textContent` without dynamic `innerHTML` injection.