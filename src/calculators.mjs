/**
 * @usmlex/usmle-clinical-reference
 * Zero-dependency USMLE Biostatistics, Acid-Base, Electrolyte & Renal Equations.
 * Interactive web calculators: https://usmlex.com/biostats-formulas & https://usmlex.com/lab-values
 * Published under MIT License by USMLEX, Inc. (https://usmlex.com)
 */

/**
 * Computes sensitivity, specificity, PPV, NPV, LR+, LR-, and accuracy from a 2x2 diagnostic table.
 * @param {{ tp: number, fp: number, fn: number, tn: number }} table
 */
export function computeTwoByTwoScreening({ tp, fp, fn, tn }) {
  const sensitivity = tp + fn > 0 ? tp / (tp + fn) : 0;
  const specificity = tn + fp > 0 ? tn / (tn + fp) : 0;
  const ppv = tp + fp > 0 ? tp / (tp + fp) : 0;
  const npv = tn + fn > 0 ? tn / (tn + fn) : 0;
  const lrPositive = 1 - specificity > 0 ? sensitivity / (1 - specificity) : Infinity;
  const lrNegative = specificity > 0 ? (1 - sensitivity) / specificity : 0;
  const total = tp + fp + fn + tn;
  const accuracy = total > 0 ? (tp + tn) / total : 0;

  return {
    sensitivity,
    specificity,
    ppv,
    npv,
    lrPositive,
    lrNegative,
    accuracy,
  };
}

/**
 * Computes Relative Risk (RR), Odds Ratio (OR), Absolute Risk Reduction (ARR), and NNT / NNH.
 * @param {{ expEvents: number, expNonEvents: number, ctrlEvents: number, ctrlNonEvents: number }} cohort
 */
export function computeRiskAndNnt({ expEvents, expNonEvents, ctrlEvents, ctrlNonEvents }) {
  const cer = ctrlEvents / (ctrlEvents + ctrlNonEvents);
  const eer = expEvents / (expEvents + expNonEvents);
  const relativeRisk = cer > 0 ? eer / cer : Infinity;
  const oddsRatio =
    expNonEvents * ctrlEvents > 0
      ? (expEvents * ctrlNonEvents) / (expNonEvents * ctrlEvents)
      : Infinity;
  const arr = cer - eer;
  const nnt = arr > 0 ? 1 / arr : null;
  const ari = eer - cer;
  const nnh = ari > 0 ? 1 / ari : null;

  return { cer, eer, relativeRisk, oddsRatio, arr, nnt, ari, nnh };
}

/**
 * Serum Anion Gap (normal NBME reference: 8–12 mEq/L) + Albumin-corrected Anion Gap.
 */
export function computeAnionGap({ sodium, chloride, bicarbonate, albumin = 4.0 }) {
  const anionGap = sodium - (chloride + bicarbonate);
  const correctedAnionGap = anionGap + 2.5 * (4.0 - albumin);
  return {
    anionGap: Number(anionGap.toFixed(1)),
    correctedAnionGap: Number(correctedAnionGap.toFixed(1)),
    isElevated: correctedAnionGap > 12,
  };
}

/**
 * Winter's Formula expected respiratory compensation in primary Metabolic Acidosis:
 * Expected PaCO2 = (1.5 * HCO3-) + 8 +/- 2 mmHg.
 */
export function computeWintersFormula({ bicarbonate, measuredPaCo2 }) {
  const center = 1.5 * bicarbonate + 8;
  const minExpected = Number((center - 2).toFixed(1));
  const maxExpected = Number((center + 2).toFixed(1));

  let interpretation = "APPROPRIATE_RESPIRATORY_COMPENSATION";
  if (typeof measuredPaCo2 === "number") {
    if (measuredPaCo2 < minExpected) {
      interpretation = "CONCOMITANT_PRIMARY_RESPIRATORY_ALKALOSIS";
    } else if (measuredPaCo2 > maxExpected) {
      interpretation = "CONCOMITANT_PRIMARY_RESPIRATORY_ACIDOSIS";
    }
  }

  return { minExpected, maxExpected, interpretation };
}

/**
 * Hyperglycemia-corrected serum sodium (+1.6 mEq/L per 100 mg/dL glucose above 100 mg/dL).
 */
export function computeCorrectedSodium({ measuredSodium, glucoseMgDl }) {
  const delta = Math.max(0, (glucoseMgDl - 100) / 100) * 1.6;
  return Number((measuredSodium + delta).toFixed(1));
}

/**
 * Fractional Excretion of Sodium (FENa %): < 1% suggests pre-renal azotemia; > 2% suggests intrinsic ATN.
 */
export function computeFeNa({ urineNa, plasmaCr, plasmaNa, urineCr }) {
  const fenaPercent = ((urineNa * plasmaCr) / (plasmaNa * urineCr)) * 100;
  return Number(fenaPercent.toFixed(2));
}

/**
 * Serum-Ascites Albumin Gradient (SAAG): >= 1.1 g/dL indicates portal hypertension.
 */
export function computeSaag({ serumAlbumin, asciticAlbumin }) {
  const saag = Number((serumAlbumin - asciticAlbumin).toFixed(2));
  return {
    saag,
    portalHypertension: saag >= 1.1,
  };
}
