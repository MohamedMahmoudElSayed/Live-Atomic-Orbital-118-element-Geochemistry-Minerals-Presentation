# Scientific Data Audit — Phase 1B

**Audit date:** 2026-12-30  
**Branch:** `phase-1b/reference-validation`  
**Baseline:** Phase 1A branch; `main` remains untouched.

## 1. Electron-configuration reference comparison

The 118 neutral-atom configurations were compared with the NIST Periodic Table (NIST SP 966, June 2024) and NIST Atomic Spectra Database (ASD) 5.12 material consulted for this audit.

| Atomic-number range | Audit result | Application treatment |
|---|---|---|
| 1–103 | Configurations match the NIST element-table entries after normalizing omitted superscript 1 notation. | NIST reference-listed |
| 104–108 | Configurations match the NIST-listed entries available in SP 966 / ASD 5.12. | NIST reference-listed; heavy-element uncertainty still applies |
| 109–118 | No ground-configuration entries were found in the consulted NIST table/ASD output. | Marked predicted/extrapolated, not confirmed |

NIST describes its ground configuration as the largest component in the calculated eigenvector of the ground level and cautions that uncertainties may occur, especially for complex heavy atoms and ions. Therefore “NIST reference-listed” is not a claim that the configuration is an exact pure-state description or free of uncertainty.

### Important source cross-checks

- **Lawrencium (Lr, Z=103):** NIST lists [Rn] 5f14 7s2 7p and a ground level 2P°1/2. The repository's 7p1 configuration is supported; the active orbital is p, not f.
- **Elements 104–108:** NIST lists the 6d-series configurations used by the application.
- **Elements 109–118:** Existing configurations are theoretical extrapolations and must not be presented as experimentally established or NIST-confirmed.
- **Cerium source inconsistency:** The NIST SP 966 element-table row for Ce lists [Xe] 4f 5d 6s2, while the enlarged Ce example callout on the same flyer gives a conflicting configuration. The table row and NIST ASD reference evidence were used; the inconsistent callout should not be copied.
- **Flerovium (Fl, Z=114):** The app previously displayed mass number [289]. NIST SP 966 gives (290) as the longest-lived isotope mass number. The app value is corrected to [290].

The machine-readable 118-element comparison is in `data/element-reference-status.json`.

## 2. Atomic-radius provenance

The values for Z=1–86 match the calculated SCF atomic-radius series commonly identified with Clementi and co-authors:
- E. Clementi, D. L. Raimondi, W. P. Reinhardt, *Journal of Chemical Physics* 38, 2686 (1963).
- E. Clementi, D. L. Raimondi, W. P. Reinhardt, *Journal of Chemical Physics* 47, 1300–1307 (1967), DOI: 10.1063/1.1712084.

These are **calculated/model-derived atomic radii**. They are not interchangeable with covalent, metallic, ionic, or van der Waals radii. The app labels and explanatory notes now identify the property as calculated/estimated rather than an undefined generic “atomic radius”.

The existing values for Z=87–118 are not supported by a single consistent reference series in the evidence reviewed. They are flagged as estimates and displayed approximately. This is a provenance classification, not a claim that every estimate is numerically wrong.

Per-element citations for all 86 calculated values and an independent row-by-row numerical audit remain future work.

## 3. Group 12 terminology

Zn, Cd, Hg and Cn are now labeled **Group 12 metal** rather than generically **Transition metal**.

IUPAC defines a transition element as one whose atom has an incomplete d subshell, or which can give rise to cations with an incomplete d subshell. Group 12 atoms have d10 configurations and their common +2 ions also retain d10. The Group 12 label is therefore more precise and avoids implying that every classification scheme treats these elements identically. Cn's configuration and chemistry remain predicted.

## 4. Aufbau / ground-configuration explanations

The 20 selected entries retain their orbital-box highlight indices, but their explanatory notes have been rewritten to avoid simplistic universal claims such as “half-filled or full subshell always causes the exception”.

The revised notes distinguish:
- near-degenerate s/d and f/d subshells;
- many-electron total-energy, exchange and correlation effects;
- relativistic and spin–orbit effects for Pt, Au and Lr;
- configurations with more than one partially occupied subshell, such as Ce and the early actinides.

These notes are explanatory summaries, not independent ab initio calculations. The exact ground-state term and configuration should be checked against NIST ASD when the application adds term-level display.

## 5. Code/data changes

- Added `configurationStatus` and `radiusStatus` to the runtime element records.
- Added a configuration-evidence row to the element details drawer.
- Marked every radius from Z=87 through Z=118 as estimated; removed estimate flags from the Z=1–86 Clementi-series values.
- Changed Zn, Cd, Hg and Cn category labels to Group 12 metal and added a corresponding narrative.
- Corrected Fl mass number from [289] to [290].
- Rewrote all 20 selected Aufbau explanations.
- Added `data/element-reference-status.json` as the audit/provenance register.

## 6. Validation boundary

This audit supports the configuration entries through Z=108 against the NIST references cited above, subject to NIST's own heavy-element uncertainty caveat. It does **not** independently validate:
- all densities, melting/boiling points, electronegativities, oxidation states or standard-state labels;
- every geochemical association or analytical-method statement;
- the numerical correctness of every radius, especially Z=87–118;
- the physical accuracy of the orbital renderer (still an illustrative shape model);
- the predicted configurations or chemical properties of Z=109–118.

Do not merge or deploy based solely on this audit. Run the automated tests and complete browser review first.
