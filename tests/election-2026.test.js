import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CURRENT_SCENARIO, DEFAULT_INPUT, combineScales } from '../js/defaults.js';
import { proposalScenario, indexedScenario } from '../js/political.js';
import { toScenario } from '../js/domain/scenario.js';
import { annualTax, withholding, IncompleteAnnualScaleError } from '../js/tax.js';
import { computePayroll, availablePayroll } from '../js/calc.js';
import { REGIONAL_SCALES } from '../js/data/regions.js';
import { PROPOSALS, UNMODELLED_PROPOSALS } from '../js/data/proposals.js';
import { validateCatalogue } from '../scripts/template-catalogue.js';

// Independently integrated state quotas, less 5,550 × 9% taxpayer minimum.
for (const [threshold, quota, leftRate, rightRate] of [
  [5550, 0, 0, 0.09],
  [12450, 621, 0.09, 0.12],
  [20200, 1551, 0.12, 0.15],
  [35200, 3801, 0.15, 0.185],
  [60000, 8389, 0.185, 0.23],
  [99000, 17359, 0.23, null],
]) {
  for (const delta of [-0.01, 0, 0.01]) {
    test(`2026 Podemos state quota around ${threshold}: ${delta}`, () => {
      const p = proposalScenario('podemos2026').incomeTax;
      if (rightRate === null && delta > 0) {
        assert.throws(() => annualTax(DEFAULT_INPUT, p, threshold + delta, 150000), IncompleteAnnualScaleError);
      } else {
        const result = annualTax(DEFAULT_INPUT, p, threshold + delta, 150000);
        assert.ok(Math.abs(result.stateTax - (quota + delta * (delta < 0 ? leftRate : rightRate))) < 1e-8);
      }
    });
  }
}
for (const threshold of [100000, 199999, 200000, 299999, 300000, 499999, 500000]) {
  test(`upper published boundary ${threshold} cannot bypass the earlier missing band`, () => {
    for (const delta of [-0.01, 0, 0.01])
      assert.throws(
        () => annualTax(DEFAULT_INPUT, proposalScenario('podemos2026').incomeTax, threshold + delta, 1000000),
        IncompleteAnnualScaleError,
      );
  });
}
for (const region of ['general', ...Object.keys(REGIONAL_SCALES)]) {
  test(`2026 annual component retains ${region} rules and payroll`, () => {
    const input = { ...DEFAULT_INPUT, region, salary: 80000, children: 2, childrenUnder3: 1 };
    const current = computePayroll(input, CURRENT_SCENARIO);
    const proposed = computePayroll(input, proposalScenario('podemos2026'));
    assert.deepEqual(proposed.incomeTax.regionalAllowance, current.incomeTax.regionalAllowance);
    assert.equal(proposed.incomeTax.regionalTax, current.incomeTax.regionalTax);
    assert.equal(proposed.incomeTax.withheld, current.incomeTax.withheld);
    assert.equal(proposed.incomeTax.rate, current.incomeTax.rate);
    assert.equal(proposed.netAnnual, current.netAnnual);
    assert.notEqual(proposed.incomeTax.annualTax, current.incomeTax.annualTax);
  });
}
for (const salary of [15000, 17094, 30000, 60000, 99000, 100000, 200000, 300000, 500000, 1000000]) {
  test(`withholding remains current even at gross ${salary}`, () => {
    for (const input of [DEFAULT_INPUT, { ...DEFAULT_INPUT, children: 3, contract: 'temporary', disability: 33 }]) {
      assert.deepEqual(
        withholding(input, proposalScenario('podemos2026').incomeTax, salary, 5000),
        withholding(input, CURRENT_SCENARIO.incomeTax, salary, 5000),
      );
    }
  });
}
test('Madrid worked example: 30,000 gross saves 34.50 annually, with identical payslip', () => {
  const input = { ...DEFAULT_INPUT, region: 'madrid' };
  const a = computePayroll(input, CURRENT_SCENARIO);
  const b = computePayroll(input, proposalScenario('podemos2026'));
  assert.equal(b.incomeTax.annualBase, 26050);
  assert.equal(b.incomeTax.stateTax, 2428.5);
  assert.ok(Math.abs(b.netAnnualAfterReturn - a.netAnnualAfterReturn - 34.5) < 1e-8);
  assert.equal(a.netRegularPayment, b.netRegularPayment);
});
test('unknown annual quota yields unavailable comparison rather than extrapolated figures', () => {
  assert.equal(availablePayroll({ ...DEFAULT_INPUT, salary: 110000 }, proposalScenario('podemos2026')), null);
  assert.throws(
    () => availablePayroll({ ...DEFAULT_INPUT, region: 'navarra' }, proposalScenario('podemos2026')),
    /foral/,
  );
});
test('bounded scale survives restored/shared normalization and indexing without an open invented band', () => {
  const s = proposalScenario('podemos2026', 'Podemos (2026)');
  assert.deepEqual(toScenario(JSON.parse(JSON.stringify(s))), s);
  const indexed = indexedScenario(s, 10, 'indexed');
  assert.equal(indexed.incomeTax.annualScaleMaxBase, 108900);
  assert.equal(indexed.incomeTax.brackets.at(-1).upTo, 108900);
  const combined = combineScales(s.incomeTax.brackets, [{ upTo: null, rate: 1 }]);
  assert.equal(combined.at(-1).upTo, 99000);
  const edited = structuredClone(s);
  edited.incomeTax.childRateReduction = 1;
  assert.ok(computePayroll({ ...DEFAULT_INPUT, children: 1 }, edited));
});
test('2026 informational entries are separate, official and nonexecutable; historical entries are preserved', () => {
  for (const id of ['pp2026', 'psoe2026', 'vox2026', 'frenteamplio2026']) {
    const p = UNMODELLED_PROPOSALS.find((p) => p.id === id);
    assert.equal(p.status, 'unmodelled');
    assert.equal(p.sourceType, 'official');
    assert.equal(p.changes, undefined);
    assert.equal(PROPOSALS[id], undefined);
  }
  for (const id of ['podemos2019', 'sumar2023', 'vox2024']) assert.ok(PROPOSALS[id]);
  const catalogue = JSON.parse(readFileSync(new URL('../data/proposals.json', import.meta.url)));
  const invalid = structuredClone(catalogue);
  invalid.proposals.find((p) => p.id === 'podemos2026').changes.incomeTax.annualScaleMaxBase = 100000;
  assert.throws(() => validateCatalogue(invalid));
});
