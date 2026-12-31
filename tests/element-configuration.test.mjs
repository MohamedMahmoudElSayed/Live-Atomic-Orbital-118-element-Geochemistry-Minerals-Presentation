import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');

function extractElementRows(source) {
  const start = source.indexOf('const RAW_ELEMENTS = [');
  assert.notEqual(start, -1, 'RAW_ELEMENTS dataset must exist');
  const end = source.indexOf('\n    ];', start);
  assert.notEqual(end, -1, 'RAW_ELEMENTS dataset must close');
  const body = source.slice(start, end);
  return [...body.matchAll(/^\s*(\["[A-Z][a-z]?".*\]),?$/gm)]
    .map(match => JSON.parse(match[1]));
}

test('dataset contains exactly 118 sequential element records', () => {
  const rows = extractElementRows(html);
  assert.equal(rows.length, 118);
  assert.equal(rows[0][0], 'H');
  assert.equal(rows[117][0], 'Og');
});

test('electron totals and explicit subshell capacities are internally consistent', () => {
  const rows = extractElementRows(html);
  const nobleCoreZ = { '[He]': 2, '[Ne]': 10, '[Ar]': 18, '[Kr]': 36, '[Xe]': 54, '[Rn]': 86 };
  const capacity = { s: 2, p: 6, d: 10, f: 14 };

  rows.forEach((row, index) => {
    const z = index + 1;
    const config = row[15];
    let total = 0;
    for (const token of config.split(/\s+/)) {
      if (token in nobleCoreZ) {
        total += nobleCoreZ[token];
        continue;
      }
      const match = token.match(/^(\d+)([spdf])(\d+)$/);
      assert.ok(match, `Unrecognized configuration token ${token} for Z=${z}`);
      const electrons = Number(match[3]);
      assert.ok(electrons <= capacity[match[2]], `Subshell capacity exceeded at Z=${z}: ${token}`);
      total += electrons;
    }
    assert.equal(total, z, `Electron total mismatch for Z=${z} (${row[0]})`);
  });
});

test('cross-block active subshell overrides match the element configurations', () => {
  const expected = { 57: '5d1', 89: '6d1', 90: '6d2', 103: '7p1' };
  const rows = extractElementRows(html);
  for (const [atomicNumber, subshell] of Object.entries(expected)) {
    assert.match(html, new RegExp(`\\b${atomicNumber}: '${subshell}'`));
    assert.ok(rows[Number(atomicNumber) - 1][15].split(/\s+/).includes(subshell),
      `Z=${atomicNumber} must contain ${subshell} in its stored configuration`);
  }
});

test('orbital labels use z, yz, xz, and z-squared notation consistently', () => {
  assert.ok(html.includes("pLabels = ['pₓ', 'pᵧ', 'p_z']"));
  assert.ok(html.includes("p: ['pₓ', 'pᵧ', 'p_z']"));
  assert.ok(html.includes("dLabels = ['dₓᵧ', 'd_yz', 'd_xz', 'dₓ²₋ᵧ²', 'd_z²']"));
  assert.ok(html.includes("d: ['dₓᵧ', 'd_yz', 'd_xz', 'dₓ²₋ᵧ²', 'd_z²']"));
  assert.ok(html.includes('const z2 = 3 * nz * nz - 1;'));
});

test('visualization is explicitly described as illustrative, not quantitative probability density', () => {
  assert.ok(html.includes('Simplified orbital-shape illustration.'));
  assert.ok(html.includes('do not represent a normalized electron probability-density distribution'));
  assert.ok(html.includes('not a normalized quantum probability-density model'));
});

test('helium is described as a duet rather than an octet and its radius is not mislabeled', () => {
  assert.ok(html.includes('a duet for helium; an octet for neon through radon'));
  assert.ok(html.includes('31 pm calculated SCF atomic radius in the Clementi series; not a covalent radius'));
  assert.ok(!html.includes('31 pm predicted/covalent radius'));
});

test('NIST configuration evidence is separated from predicted superheavy configurations', () => {
  assert.ok(html.includes('const configurationStatus = Z <= 108'));
  assert.ok(html.includes('Predicted / not listed in consulted NIST ground-configuration tables'));
  const rows = extractElementRows(html);
  assert.equal(rows[113][2], '[290]', 'Flerovium mass number should match NIST SP 966');
  assert.deepEqual(rows.slice(86).map(row => row[7]), Array(32).fill(true),
    'all radius values beyond radon should be flagged as estimates');
});

test('group 12 elements are identified neutrally', () => {
  const rows = extractElementRows(html);
  for (const z of [30, 48, 80, 112]) {
    assert.equal(rows[z - 1][8], 'Group 12 metal');
  }
  assert.ok(html.includes('"Group 12 metal"'));
});

test('Clementi calculated radii and estimated heavier-element radii have distinct status text', () => {
  assert.ok(html.includes('Values match the Clementi SCF calculated-radius series'));
  assert.ok(html.includes('Estimated radius; not validated against a single consistent reference series.'));
  assert.ok(html.includes('Clementi-series value; not a covalent, metallic, or van der Waals radius'));
});

test('Aufbau explanations avoid simplistic universal half-filled/full-subshell claims', () => {
  assert.ok(html.includes('Selected departures from a simplified Madelung filling sequence.'));
  assert.ok(html.includes('Relativistic effects and spin–orbit splitting'));
  assert.ok(!html.includes('maximizes parallel-spin exchange stabilization'));
  assert.ok(!html.includes('minimizes inter-electronic pairing energy'));
});

test('machine-readable provenance register covers all 118 app records', () => {
  const register = JSON.parse(readFileSync(resolve(root, 'data/element-reference-status.json'), 'utf8'));
  const rows = extractElementRows(html);
  assert.equal(register.elements.length, 118);
  register.elements.forEach((entry, index) => {
    assert.equal(entry.atomicNumber, index + 1);
    assert.equal(entry.symbol, rows[index][0]);
    assert.equal(entry.configuration, rows[index][15]);
    assert.equal(entry.radiusPm, rows[index][6]);
    assert.equal(entry.radiusIsEstimate, index + 1 >= 87);
  });
  assert.ok(register.elements.slice(0, 108).every(x => x.configurationEvidence.startsWith('NIST reference-listed')));
  assert.ok(register.elements.slice(108).every(x => x.configurationEvidence.startsWith('Predicted/extrapolated')));
});

test('orbital renderer retains explicit scientific limitations', () => {
  assert.ok(html.includes('Simplified orbital-shape illustration.'));
  assert.ok(html.includes('do not represent a normalized electron probability-density distribution or radial nodes'));
  assert.ok(html.includes('Simplified orbital-shape sampling; not a normalized quantum probability-density model'));
  assert.ok(html.includes('Illustrative Orbital Shapes &amp; 7 Geochemical Suites'));
  assert.ok(!html.includes('Spherical Harmonic Y<sub>l</sub><sup>m</sup>'));
  assert.ok(html.includes('spherically symmetric orbital (53 pm calculated SCF radius; visualization is illustrative)'));
});

test('p and d angular selectors remain aligned with their displayed axis labels', () => {
  assert.ok(html.includes("pLabels = ['pₓ', 'pᵧ', 'p_z']"));
  assert.ok(html.includes("dLabels = ['dₓᵧ', 'd_yz', 'd_xz', 'dₓ²₋ᵧ²', 'd_z²']"));
  assert.ok(html.includes('angularProb = comp * comp'));
  assert.ok(html.includes('const z2 = 3 * nz * nz - 1;'));
});

test('README describes the renderer as illustrative, not a calibrated probability cloud', () => {
  const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
  assert.ok(readme.includes('illustrative 3D angular-orbital shape clouds'));
  assert.ok(readme.includes('Clementi-series calculated SCF radii'));
  assert.ok(!readme.includes('volumetric probability cloud'));
  assert.ok(!readme.includes('Calibrated Atomic Radius Scale'));
});

test('inline application JavaScript parses without syntax errors', () => {
  const openTag = html.indexOf('<script>');
  const closeTag = html.indexOf('</script>', openTag + 8);
  assert.notEqual(openTag, -1, 'inline script opening tag must exist');
  assert.ok(closeTag > openTag, 'inline script closing tag must exist');
  const script = html.slice(openTag + 8, closeTag);
  assert.doesNotThrow(() => new Function(script));
});


test('geochemical guidance distinguishes near-total acid digestion from total decomposition', () => {
  assert.ok(html.includes('near-total digestion for many silicates, not a universal total decomposition'));
  assert.ok(html.includes('Refractory hosts may require fusion'));
  assert.ok(!html.includes('Four-Acid (HF–HNO₃–HClO₄–HCl) for total lattice liberation'));
});

test('lithium-borate suitability warning avoids an unsupported universal sulphur threshold', () => {
  assert.ok(html.includes('Sulfide-rich matrices can attack Pt/Au crucibles'));
  assert.ok(html.includes('do not apply a universal sulfur cutoff'));
  assert.ok(!html.includes('>1–2% S'));
});

test('mercury preparation guidance is method-specific rather than absolute', () => {
  assert.ok(html.includes('Hg is volatile and can be lost during unsuitable heating'));
  assert.ok(html.includes('validated Hg-specific preparation, preservation, holding time'));
  assert.ok(!html.includes('Hg is completely lost'));
});

test('geochemical drawer states a general QA/QC validation baseline', () => {
  assert.ok(html.includes('QA/QC baseline:'));
  assert.ok(html.includes('certified reference materials'));
  assert.ok(html.includes('preparation and analytical blanks, duplicates'));
  assert.ok(html.includes('documented measurement uncertainty'));
});

test('ICP-MS oxide and polyatomic interference limits are method-validated', () => {
  assert.ok(html.includes('against method-validated limits'));
  assert.ok(!html.includes('Maintain CeO⁺/Ce⁺ < 1.5%'));
});
