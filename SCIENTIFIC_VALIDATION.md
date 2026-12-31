# Scientific validation notes — Phase 1A

## Changes in this phase

- Separated periodic-table block classification from active/differentiating-subshell selection for La (Z=57), Ac (Z=89), Th (Z=90), and Lr (Z=103), using explicit ground-state subshell overrides.
- Corrected the p-orbital z label and d-orbital labels. The d(z²) angular expression and its lobe anchor now use the z coordinate consistently.
- Reworded the canvas accessibility label and added an on-screen note that the particle display is an illustrative shape model, not a normalized probability-density calculation. The current renderer still uses artificial radial distances, has no validated radial wavefunctions or radial nodes, and must not be interpreted as quantitative electron-density data.
- Corrected the noble-gas narrative to distinguish helium's duet from the octet of neon through radon.
- Added a visible warning that atomic-radius definitions and source provenance have not yet been normalized.
- Added a dependency-free Node.js regression test file.

## Run the regression checks

Requires Node.js 18 or later:

```sh
node --test tests/element-configuration.test.mjs
```

The tests check 118 dataset rows, electron totals against atomic number, explicit subshell capacities, the four cross-block overrides, orbital-label consistency, and the educational-model disclaimers.

## Validation boundary

Passing these checks establishes internal data consistency for the stored configurations and verifies the listed code corrections. It does **not** establish that every configuration has been independently checked against a critically evaluated atomic reference, nor that every exception explanation, radius, physical constant, chemical narrative, or geochemical association is authoritative.

The remaining scientific work includes:
- Row-by-row ground-state configuration review against evaluated references, including heavy and superheavy elements where configurations may be predicted or uncertain.
- Case-specific review of Aufbau promotion explanations.
- Definition, source, date, and uncertainty metadata for every atomic-radius value and other atomic properties.
- Review of strict transition-element terminology for group 12.
- A future physically grounded orbital renderer with validated angular and radial probability distributions, normalization, and radial nodes.

## Reference starting points

- NIST Periodic Table of the Elements: https://www.nist.gov/pml/periodic-table-elements
- NIST Atomic Spectra Database — energy levels: https://physics.nist.gov/PhysRefData/ASD/levels_form.html
- OpenStax Chemistry 2e — electronic structure and orbitals: https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations

These references are starting points for the next verification pass; this document does not claim that all 118 records have already been source-verified.
