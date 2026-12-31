# Scientific Audit — Phase 1D: Geochemical Content & Analytical Methods

**Audit date:** 2026-12-31  
**Branch:** `phase-1d/geochemical-content-audit`  
**Baseline:** `phase-1c/orbital-renderer-audit`  
**Scope:** Source-level review of the seven geochemical suites, sample decomposition claims, instrumental finishes, routing descriptions, and QA/QC wording.

## Executive result

Phase 1D found that the application is a useful high-level teaching and method-selection overview, but it must not be treated as a laboratory SOP, a universal element-to-method routing specification, or a guarantee of total recovery. Method suitability depends on mineral hosts, sample matrix, concentration range, target analytes, preparation mass, instrument configuration, and the laboratory's validated method.

This phase makes four bounded wording corrections and adds a general QA/QC baseline in the geochemistry drawer. It does not add laboratory method codes, detection-limit guarantees, sample-specific workflows, or certified performance claims.

## Findings and dispositions

### GEO-01 — Four-acid digestion was described as total lattice liberation

**Severity:** High  
**Source location:** `buildGeochemRecord()`, Suite 04 fallback description.

The previous wording described four-acid digestion as providing “total lattice liberation”. This overstates the method. Four-acid digestion is commonly described as near-total for many silicate matrices, but refractory minerals can remain incompletely dissolved; reported recoveries can also be affected by precipitation or volatilization. Examples include barite, chromite, columbite-tantalite, cassiterite, rutile, scheelite, wolframite, and zircon.

**Correction:** Replaced the total-decomposition claim with “near-total digestion for many silicates”, explicitly noting that refractory hosts may require fusion and that the method must be selected against target minerals and analytes.

### GEO-02 — Lithium-borate sulphide warning used a universal numeric threshold

**Severity:** Medium  
**Source location:** Suite 03 pitfall text.

The previous statement gave a fixed “>1–2% S” trigger for Pt/Au crucible attack and pre-oxidation. Sulphide tolerance is matrix- and method-dependent. ALS describes lithium-borate fusion as unsuitable for high-sulphide matrices and gives >4% sulphides as a general example for selecting an oxidizing sodium-peroxide fusion; this is not a universal specification for every laboratory or sample.

**Correction:** Removed the unsupported universal cutoff. The UI now says that sulphide-rich matrices can attack Pt/Au crucibles and may not be adequately oxidized by lithium-borate fusion; pre-oxidation or oxidizing fusion must follow matrix- and method-specific validation.

### GEO-03 — Mercury preparation warning was absolute

**Severity:** Medium  
**Source location:** Element profile for Hg (Z=80).

The previous wording said Hg is “completely lost” under several broadly described conditions and prescribed Au/KMnO₄ preservation without qualifying the method. Mercury loss and preservation depend on sample type, vessel, digestion, storage, holding time, and the validated analytical procedure.

**Correction:** Replaced the absolute statement with a method-specific warning. The drawer now directs users to a validated Hg-specific preparation, preservation, holding time, and CV-AAS/CV-AFS procedure. Au/KMnO₄ stabilization is explicitly method-dependent.

### GEO-04 — A fixed ICP-MS oxide ratio was presented as a universal criterion

**Severity:** Medium  
**Source location:** Suite 05 REE pitfall text.

The previous CeO⁺/Ce⁺ <1.5% value was presented as a universal instruction. Oxide formation and interference control limits depend on the instrument, tune, matrix, analyte masses, and laboratory method.

**Correction:** The fixed universal threshold was removed. The text now requires monitoring oxide/polyatomic indicators against method-validated limits and notes that internal standards do not replace CRMs or interference checks.

### GEO-05 — QA/QC heading exceeded the information displayed

**Severity:** Medium  
**Source location:** Geochemistry drawer, “Laboratory QA/QC Caveats & Interferences”.

The per-element text mainly described method limitations and analytical interferences. It did not define an actual QA/QC programme, acceptance limits, frequency, or uncertainty model.

**Correction:** Added an explicit QA/QC baseline note: the suite descriptions are guidance, not acceptance criteria. Laboratories must validate each method/matrix using appropriate CRMs, preparation and analytical blanks, duplicates, spikes/recovery checks where appropriate, calibration verification, reporting limits, and documented measurement uncertainty. QC frequency and acceptance limits remain method-specific.

## Seven-suite review

| Suite | Source-level scope reviewed | Audit disposition |
|---|---|---|
| 01 Fire Assay | Pb-FA and NiS-FA collection, precious metals/PGE routing, sample mass, Te co-precipitation and finish | Retain as a high-level overview. PGE recovery and the choice of Pb-FA vs NiS-FA must be validated for the specific analyte suite and matrix; do not treat the listed routes as universal. |
| 02 Master chart | Whole-table route visualization | Treat as a presentation/routing view, not an independent analytical method. |
| 03 Major & Refractory | Li-borate fusion, Na₂O₂ fusion, WD-XRF/ICP-OES finishes, crucible and sulphide caveats | Retain with GEO-02 correction. Whole-rock fusion methods and ore-grade methods are not interchangeable. |
| 04 Base Metals & Pathfinders | Aqua Regia vs Four-Acid, volatile pathfinders, silicate-hosted elements, precipitation/volatility risks | Retain with GEO-01 correction. Four-Acid is not universally total; refractory hosts require method-specific alternatives. |
| 05 REE & Actinides | LREE/HREE host minerals, fusion, ion-adsorption clay desorption, ICP-MS interference | Retain with GEO-04 correction. Fusion and leach routes answer different analytical questions; isotope and oxide controls require method validation. |
| 06 Combustion & Vapor | C/S combustion, inert-gas fusion, Hg cold-vapor, hydride generation and ARD calculation | Retain with GEO-03 correction. Speciation/separation claims require their own preparation steps and validated methods. |
| 07 Specialized, Halogens & Isotopes | Pyrohydrolysis/alkaline fusion, stable/radiogenic isotopes, noble gases and NORM | Retain as an overview. Each isotope system and noble-gas/NORM determination requires a dedicated preparation, calibration and reference-material scheme. |

## Element routing and data-model observations

- The code supports overlapping suite membership; the master chart then selects one primary route using a fixed precedence order. This is a visualization convenience, not a claim that an element can only be analyzed by one method.
- Suite 02 is a master-chart view and is not part of `NUMBERED_SUITE_KEYS`; its `members: null` is intentional in the current data model.
- Some analytes appear in more than one suite because different methods answer different questions (for example, total concentration, selective extraction, combustion measurement, or isotope ratio). This overlap should remain visible in the drawer.
- The current profiles are selective examples, not a complete SOP catalogue for all 118 elements. Generic fallback descriptions must not be interpreted as validated method recommendations for every element.
- The application does not yet provide method codes, matrix-specific reporting limits, validated sample masses, CRM selection, acceptance ranges, uncertainty budgets, or laboratory-specific accreditation scope.

## Source basis

1. ALS Global, *Generative Exploration / Four-acid digestion and fusion decomposition*: https://www.alsglobal.com/geochemistry/generative-exploration  
   Supports the distinction between four-acid and fusion decomposition, refractory-mineral limitations, and the different suitability of lithium-borate and sodium-peroxide fluxes.
2. ALS Global, *Fusion Decomposition*: https://www.alsglobal.com/geochemistry/generative-exploration/fusion-decomposition  
   Describes lithium-borate limitations for Li/B and high-sulphide matrices, and sodium-peroxide fusion use for resistant minerals and significant sulphide content.
3. ALS Global, *Whole Rock Analysis*: https://www.alsglobal.com/geochemistry/rock-characterisation/whole-rock-analysis  
   Describes fused-disc XRF and ICP-AES whole-rock approaches and cautions against applying whole-rock packages to base/precious-metal mineralization.
4. USGS, *Platinum group elements by nickel sulfide fire assay separation and ICP-MS*: https://pubs.usgs.gov/of/1996/0525/report.pdf  
   Documents NiS collection, HCl dissolution, Te co-precipitation and ICP-MS finish for geological materials.
5. Jackson et al. (1990), *Determination of the precious metals in geological materials by ICP-MS with nickel sulphide fire-assay collection and tellurium coprecipitation*: https://doi.org/10.1016/0009-2541(90)90144-V  
   Demonstrates method-specific recoveries and the need to report performance in the context of a validated procedure.
6. US EPA, *Method 245.1 — Mercury in Water by Cold Vapor Atomic Absorption Spectrometry*: https://www.epa.gov/quality/mercury-water-manual-cold-vapor-atomic-absorption-cvaa-epa-method-2451  
   Provides a method-specific example of mercury preservation, holding time and QC documentation; it is not a solid-geology method and is cited only to support the need for matrix-specific procedures.

## Regression coverage added

The regression suite now checks that:
- Four-acid guidance is explicitly near-total rather than universally total.
- Lithium-borate sulphide warnings do not assert an unsupported universal sulfur cutoff.
- Mercury preparation wording is method-specific rather than absolute.
- A QA/QC validation baseline remains visible.
- ICP-MS oxide/polyatomic limits are described as method-validated.

## Remaining gates

1. Independent geochemist/laboratory-method review of the full 118-element routing and all element-specific profiles.
2. Review of the exact fire-assay collection claims and the scope of Pb-FA versus NiS-FA by analyte and matrix.
3. Add source-level provenance for each numerical detection limit, sample mass, temperature, and recovery claim before treating any as operational.
4. Browser visual/interaction review of the geochemistry drawer and filters.
5. Execute CI on the latest Phase 1D head and review its result.

**Gate:** Phase 1D source-level audit and bounded wording corrections submitted for review. No laboratory validation, independent scientific sign-off, merge, or deployment is claimed or authorized.
