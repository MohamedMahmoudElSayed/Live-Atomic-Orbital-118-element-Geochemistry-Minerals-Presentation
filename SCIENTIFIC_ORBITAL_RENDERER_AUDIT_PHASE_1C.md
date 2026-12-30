# Scientific Audit — Phase 1C: Orbital Renderer

**Audit date:** 2026-12-30  
**Branch:** `phase-1c/orbital-renderer-audit`  
**Baseline:** `phase-1b/reference-validation`; `main` remains untouched.

## Executive result

The renderer is suitable as an **illustrative angular-shape and interaction visualization**, provided it is not described as a physically calibrated electron probability cloud or a complete atomic orbital wavefunction. The application already contains an on-screen limitation statement. The README previously overclaimed probability-cloud and spherical-harmonic fidelity; those descriptions have now been corrected.

No renderer algorithm change is made in this phase. The current implementation should not be upgraded to a quantitative orbital model without a separately specified and validated physics implementation.

## 1. Angular shape and coordinate mapping

The sampler constructs a unit direction using:
- (x = \sin\theta\cos\phi)
- (y = \cos\theta)
- (z = \sin\theta\sin\phi)

The p-orbital selector uses the corresponding squared direction cosine for x, y, and z. Its index order is consistent with the displayed (p_x, p_y, p_z) labels.

The d-orbital selector uses the expected real angular forms for:
- (d_{xy}\): (4x^2y^2)
- (d_{yz}\): (4y^2z^2)
- (d_{xz}\): (4x^2z^2)
- (d_{x^2-y^2}\): ((x^2-y^2)^2)
- (d_{z^2}\): proportional to ((3z^2-1)^2) on the unit sphere.

The code's d-orbital index order agrees with the displayed labels. The z axis is the axis used by the (d_{z^2}) expression.

The seven f-orbital branches use real cubic angular polynomials. Their index order is not surfaced as a conventional named-orbital basis in the UI; the interface appropriately calls the f shape illustrative. Do not imply that the seven displayed variants are a user-selectable, spectroscopically assigned (m_l) basis.

## 2. Radial distribution and principal quantum number

**Finding ORB-01 — No physical radial wavefunction or radial nodes.**

The sampling function chooses an artificial radial fraction from a random interval:
- s: (0.22 + 0.78U^{0.55})
- p/d/f: (0.34 + 0.66U^{0.45})

Here (U) is a uniform random number. The sampling function does not receive the principal quantum number (n), effective nuclear charge, or radial wavefunction. It therefore cannot represent the distinct radial distributions or radial nodes of 1s, 2s, 3s, 2p, 3p, 3d, etc.

**Impact:** The canvas communicates broad angular symmetries only. It must not be used to teach radial nodes, orbital size trends, penetration, shielding, radial probability maxima, or quantitative electron-density comparisons.

**Disposition:** Retain the explicit on-screen disclaimer; README language has been corrected. A future quantitative renderer requires a separate model and validation against analytical hydrogenic orbitals or documented numerical atomic wavefunctions.

## 3. Sampling algorithm limitations

**Finding ORB-02 — Rejection sampling is shape-oriented, not a probability-density sampler.**

The code accepts directions using `min(1, angularProb * 1.15)`. Clipping the acceptance function at 1 changes its relative weighting wherever the raw angular function exceeds the threshold. The sampler also caps attempts at 28 and returns the origin if no direction is accepted. There is no normalization step, convergence assessment, or statistical goodness-of-fit test.

**Impact:** Even the angular particle density is not guaranteed to be an unbiased sample of a normalized (|Y_l^m|^2) distribution. It is a visual approximation.

**Disposition:** Keep the renderer disclaimer explicit. Do not label the particles “probability density” or claim normalized spherical-harmonic sampling.

## 4. Particle animation and scale

The renderer uses a fixed particle budget (700 for narrow viewports and 1,100 otherwise), random initial particle attributes, and a target scale influenced by the selected element's displayed radius. This is a presentation effect, not an atom-specific orbital calculation. The radius-derived scale must not be interpreted as a physical orbital extent, particularly because the radius dataset combines Clementi-series calculated values (Z=1–86) with estimates (Z=87–118).

The animated electron-capture trail, sparks, nucleus pulse, and shell rings are visual effects. They do not model an electron's physical trajectory, capture dynamics, or time-dependent quantum state.

## 5. Regression and documentation actions

- Confirmed that the application includes an on-screen statement that the radial distances are illustrative and are not a normalized electron probability-density distribution.
- Confirmed the renderer source explicitly calls its sampler simplified and not a normalized quantum probability-density model.
- Corrected README language that previously described the display as a probability cloud / calibrated empirical-covalent radius scale.
- Corrected the in-app subtitle and Hydrogen narrative to remove residual spherical-harmonic/probability-cloud overclaims and identify the 53 pm value as a calculated SCF radius.
- Described the renderer as an illustrative angular-orbital shape engine and clarified the radius provenance.

## 6. Required follow-up before scientific sign-off

1. Add visual tests for p, d and f orientation using fixed deterministic samples or reference snapshots.
2. Add tests that assert the on-screen limitation text remains present.
3. Consider replacing random rejection sampling with deterministic mesh evaluation of the intended angular functions if reproducible teaching visuals are required.
4. If quantitative probability visualization is required, implement a separate radial-angular wavefunction model with explicit (n,l,m), radial nodes, normalization, and documented approximations.
5. Browser review is still required for drag rotation, resizing, mobile rendering, reduced-motion behavior, playback transitions, and drawer/table synchronization.

## 7. Validation boundary

This phase is a source-level scientific review of the orbital renderer and documentation. It is not a browser visual test, a quantum-chemistry calculation, or an independent validation of every element property. The current renderer remains an educational illustration only.

**Gate:** Phase 1C source audit completed with limitations documented. Browser interaction review and independent scientific review remain open. No merge or production deployment is authorized by this report.
