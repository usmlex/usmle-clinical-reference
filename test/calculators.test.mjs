import test from "node:test";
import assert from "node:assert/strict";
import {
  computeAnionGap,
  computeCorrectedSodium,
  computeFeNa,
  computeRiskAndNnt,
  computeSaag,
  computeTwoByTwoScreening,
  computeWintersFormula,
} from "../src/calculators.mjs";

test("2x2 diagnostic screening metrics", () => {
  const res = computeTwoByTwoScreening({ tp: 80, fp: 10, fn: 20, tn: 90 });
  assert.equal(res.sensitivity, 0.8);
  assert.equal(res.specificity, 0.9);
  assert.equal(Number(res.lrPositive.toFixed(1)), 8.0);
});

test("ARR and NNT calculation", () => {
  const res = computeRiskAndNnt({
    expEvents: 10,
    expNonEvents: 90,
    ctrlEvents: 20,
    ctrlNonEvents: 80,
  });
  assert.equal(Number(res.arr.toFixed(2)), 0.1);
  assert.equal(Number(res.nnt.toFixed(1)), 10.0);
  assert.equal(Number(res.relativeRisk.toFixed(2)), 0.5);
});

test("Salicylate mixed respiratory alkalosis + high anion gap metabolic acidosis", () => {
  const ag = computeAnionGap({ sodium: 140, chloride: 103, bicarbonate: 13 });
  assert.equal(ag.anionGap, 24);
  assert.equal(ag.isElevated, true);

  const winters = computeWintersFormula({ bicarbonate: 13, measuredPaCo2: 20 });
  assert.equal(winters.minExpected, 25.5);
  assert.equal(winters.maxExpected, 29.5);
  assert.equal(winters.interpretation, "CONCOMITANT_PRIMARY_RESPIRATORY_ALKALOSIS");
});

test("Hyperglycemia sodium correction, FENa & SAAG", () => {
  assert.equal(computeCorrectedSodium({ measuredSodium: 128, glucoseMgDl: 600 }), 136);
  assert.equal(computeFeNa({ urineNa: 10, plasmaCr: 2.0, plasmaNa: 140, urineCr: 100 }), 0.14);
  assert.equal(computeSaag({ serumAlbumin: 3.4, asciticAlbumin: 1.6 }).portalHypertension, true);
});
