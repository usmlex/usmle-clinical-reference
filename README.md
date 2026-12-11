# USMLE Clinical Reference, Biostatistics Calculators & Lab Values (`@usmlex/usmle-clinical-reference`)

Open-source, zero-dependency clinical calculation utilities and machine-readable NBME laboratory reference ranges maintained by **[USMLEX](https://usmlex.com)** (*USMLEX, Inc.*).

---

## Live Interactive Free USMLE Study Tools (Zero Login Required)

| Clinical Utility | Live Web Tool | Coverage |
| :--- | :--- | :--- |
| **USMLEX Main QBank & 7-Day Free Trial** | [https://usmlex.com](https://usmlex.com) | 19,800 Step 1, Step 2 CK & Step 3 Vignettes + 178 CCS Cases |
| **Searchable USMLE Normal Lab Values** | [https://usmlex.com/lab-values](https://usmlex.com/lab-values) | Conventional & SI Reference Intervals (Serum, ABG, CBC, CSF, Urine) |
| **Biostatistics 2×2 Calculator & Equations** | [https://usmlex.com/biostats-formulas](https://usmlex.com/biostats-formulas) | Sensitivity, Specificity, PPV, NPV, LR+/LR-, OR, RR, ARR, NNT, Winter's |
| **USMLE Score Predictor & Pass Estimator** | [https://usmlex.com/usmle-score-predictor](https://usmlex.com/usmle-score-predictor) | Step 1 Pass Probability + Step 2 CK & Step 3 3-Digit 95% CI |
| **30 Step 3 CCS Order-Sequence Checklists** | [https://usmlex.com/step-3-ccs-order-checklists](https://usmlex.com/step-3-ccs-order-checklists) | Printable Primum® STAT, Initial & 2-Minute Wrap-Up Order Blocks |
| **Live Sample Step 3 Primum® 1.8.2 Case** | [https://usmlex.com/usmle-step-3-ccs-cases](https://usmlex.com/usmle-step-3-ccs-cases) | Interactive Computer-based Case Simulation with 0–100% Grading |
| **8 NBME Clinical Clerkship Shelf Guides** | [https://usmlex.com/nbme-shelf-exams](https://usmlex.com/nbme-shelf-exams) | IM, Surgery, OB/GYN, Peds, EM, Neuro, Psych & Family Medicine Blueprints |
| **12 High-Yield Differential Matrices** | [https://usmlex.com/clinical-guides](https://usmlex.com/clinical-guides) | VEAL CHOP, SIADH vs. CSW, NMS vs. Serotonin, Shock Hemodynamics, CAH |

---

## Included Functions (`src/calculators.mjs`)

- `computeTwoByTwoScreening({ tp, fp, fn, tn })` — Sensitivity, Specificity, PPV, NPV, LR+, LR-, and Accuracy
- `computeRiskAndNnt({ expEvents, expNonEvents, ctrlEvents, ctrlNonEvents })` — CER, EER, Relative Risk, Odds Ratio, ARR, NNT, ARI, and NNH
- `computeAnionGap({ sodium, chloride, bicarbonate, albumin })` — Serum Anion Gap & Albumin-Corrected Anion Gap
- `computeWintersFormula({ bicarbonate, measuredPaCo2 })` — Expected `PaCO2` range & mixed respiratory alkalosis/acidosis detection
- `computeCorrectedSodium({ measuredSodium, glucoseMgDl })` — Hyperglycemia sodium correction (`+1.6 mEq/L` per `100 mg/dL` above `100`)
- `computeFeNa({ urineNa, plasmaCr, plasmaNa, urineCr })` — Fractional Excretion of Sodium (`%`)
- `computeSaag({ serumAlbumin, asciticAlbumin })` — Serum-Ascites Albumin Gradient (`>= 1.1 g/dL` portal hypertension cutoff)

### Run Unit Tests
```bash
npm test
```

---

## Official Apps
- **Google Play (Android):** [USMLEX on Google Play](https://play.google.com/store/apps/details?id=com.usmlex.app)
- **Microsoft Store (Windows):** [USMLEX on Microsoft Store](https://apps.microsoft.com/detail/9N0MJM75WTW7)
- **Web Workstation:** [https://usmlex.com](https://usmlex.com)

## License
MIT © [USMLEX, Inc.](https://usmlex.com) — 254 Chapman Rd Ste 208, Newark, DE 19702 · [support@usmlex.com](mailto:support@usmlex.com)
