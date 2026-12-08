# Proposal scope review

Reviewed 9 October 2026. Templates are hypothetical partial implementations, not enacted law or predictions of final legislation.

## Vox: bill 122/000084

Primary source: [BOCG series B 98-1, 12 April 2024](https://www.congreso.es/public_oficiales/L15/CONG/BOCG/B/BOCG-15-B-98-1.PDF), printed pages 5–7. The tables are embedded images: plain PDF text extraction omits them. Inspect the rendered pages before interpreting rates.

- Page 5 changes article 57 to a €22,000 taxpayer minimum, retaining age increments.
- Page 6 changes article 63 to **annual state** rates: 15% up to €70,000 and 25% above, with a published €10,500 quota at the threshold, before minimum deduction. Article 63 bis reduces these state rates four percentage points per child, with a zero floor.
- Page 7 changes article 101 to a **separate payroll withholding** scale: 15% up to €70,000, 25% above. Adding a general regional reference to that withholding table was incorrect and has been removed. Article 63 bis relief is not inferred into article 101; child minima still affect withholding.
- Regional rates are not replaced by this bill, and its explanatory memorandum says it modifies "únicamente el tramo estatal". The €22,000 minimum is therefore applied to the **state quota only** (`stateOnlyAllowances`): the regional quota keeps today's minima, or the community's own where it has them. Read literally, art. 56.3 LIRPF would also extend the new state minimum to the regional quota of communities without their own minima (for example Cataluña or Castilla-La Mancha), which would cut their regional quota while leaving Madrid's unchanged; the model does not take that reading. No later regional-law adaptations are assumed. The regional overrides and age-specific Balears value are in `regions.js`/`tax.js`.
- The separate withholding scale has no regional share, while regional quotas remain due. The result card warns when withholding falls short and the annual return shows an amount to pay (`withholdingShortfall`).

The proposed withholding scale still refers to a regulatory procedure. The calculator retains current employment deductions, exemption thresholds, caps, truncation and temporary-contract assumptions; it does not claim to model future implementing regulations. Birth cheques and other measures outside the income-tax engine are excluded. Accordingly Vox is marked `partial`.

For Madrid, base €26,050, taxpayer under 65 with no descendants: state quota is `(26,050 - 22,000) × 15% = €607.50`; regional quota uses the Madrid scale and €5,956.65 regional taxpayer minimum, giving total annual tax €2,742.52. With €30,000 gross and €1,950 employee contributions, the proposed retained regulatory withholding model truncates 2.025% to 2.02%, withholding €606. The annual balance can therefore be a payment, not a refund.

## Sumar: 2023 programme

Primary source: [Un programa para ti](https://movimientosumar.es/wp-content/uploads/2023/07/Un-Programa-para-ti.pdf). The existing partial template represents the 52% combined top marginal rate above €300,000, retaining intervening baseline rates because the programme does not provide a complete replacement scale. It does not specify a new payroll withholding procedure; current withholding is retained rather than deriving one from the annual top rate. Regional adjustments remain those of the common-regime engine. This is a limited scenario, not every fiscal measure in the programme.

## Editing and compatibility

`incomeTax.brackets` remains the editable combined annual reference scale; its general regional reference is subtracted to derive the state share and the selected community's scale is then used annually. Legacy scenarios keep their existing shared annual/withholding behaviour when `useSeparateWithholding` is false or absent. Newly loaded reviewed templates use `useSeparateWithholding: true` plus editable `withholdingBrackets`. Existing saved user scenarios are not silently rewritten; reload the proposal to adopt updated template rules.

Cards show annual payroll net separately from net after the estimated tax return. The regional selection affects annual assessment, not the national payroll withholding procedure. Pension cash contributions and supported filing assumptions still apply as documented in fiscal-validation.md.

Independent quota/threshold and integration tests: `tests/proposal-scope.test.js`; browser persistence/editor/card checks: `e2e/quality.spec.js`. Coverage and passing cases are not proof that a political proposal is complete.

## Foral scenario applicability

Common-regime political proposals and edits to the common income-tax, flexible-pay or pension parameter groups are not modelled for Navarra, Bizkaia, Gipuzkoa or Álava. The payroll engine rejects these scenarios instead of silently returning unchanged territorial results. The UI keeps current payroll visible, replaces unsupported simulation figures with an explicit notice, excludes unsupported chart series and marks comparison-table rows unavailable. Unsupported comparisons cannot generate result-based social messages. Returning to a common-regime residence or copying current rules restores the comparison. Employee/employer contribution changes remain supported. Common-regime inflation indexing is hidden for foral residence. Saved and shared scenarios are preserved, not rewritten.

## Podemos: historical 2019 first-band component

Primary source: [official 2019 programme](https://podemos.info/wp-content/uploads/2019/10/Podemos_programa_generales_10N.pdf), measure 263, printed pages 109–110. Only the stated 18% first non-exempt annual rate is simulated. The current threshold, other bands and minima are explicit scenario assumptions; the state component absorbs the one-point reference reduction while regional rules are retained. High-income progression, capital-income treatment and deduction changes are excluded. Current payroll withholding is retained. This is not a full reconstruction, a current programme or a foral proposal. The catalogue month follows the official hosted copy; its original publication day is unconfirmed.

Independent example: base €26,050 and taxpayer minimum €5,550 yield an annual saving `(12,450 − 5,550) × 1% = €69`; withholding is unchanged.

## PP: parliamentary deflation request, February 2025

Primary source: [Senate BOCG 219, 20 February 2025](https://www.congreso.es/public_oficiales/L15/SEN/BOCG/2025/BOCG_D_15_219_2014.PDF), proposal 622/000059, additional provision. It requests deflation of at least the first three bands, minima and personal deductions but supplies no factor or final amounts. It remains informational and is not labelled enacted law.

Ciudadanos’ official 4 May 2023 family announcement is informational. It does not define the tax base, deduction mechanism, limits or full eligibility needed to calculate its family deduction. Employer contribution exemptions are outside the employee payroll model. The source is linked in the catalogue; no numerical savings are inferred.

## 29N 2026: separate catalogue entries

Reviewed 8 December 2026. These entries are political proposals, not enacted law. Their `date` records the hosted publication month, not an invented publication day or the election date. All historical entries and their calculations remain intact. Human review is separate from the automated source monitor.

### Podemos 2026: bounded annual state component

Primary source: [Paz, casa y trabajo, measure 48, printed/PDF page 21](https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf#page=21).

| State rate              | Published scope                             | Execution                                                        |
| ----------------------- | ------------------------------------------- | ---------------------------------------------------------------- |
| 9%                      | First band; replacement for 9.5%            | Current €12,450 ceiling is an explicit assumption                |
| Current 12%, 15%, 18.5% | No replacement intermediate bands specified | Retain current €20,200, €35,200, €60,000 ceilings as assumptions |
| 23%                     | €60,000–99,000                              | Calculate through base €99,000                                   |
| Unspecified             | Between €99,000 and €100,000                | No extrapolation or invented rate                                |
| 24%                     | €100,000–199,999                            | Documented only                                                  |
| 25.5%                   | €200,000–299,999                            | Documented only                                                  |
| 27%                     | €300,000–499,999                            | Documented only                                                  |
| 28.5%                   | From €500,000                               | Documented only                                                  |

The published gap prevents a complete integrated annual quota at **any base above €99,000**, including bases above €100,000. Integer endpoints also leave unspecified cent handling in the upper bands. We do not silently correct 99,000 to 99,999, interpolate or preserve a baseline rate in the gap. The UI shows an unavailable annual comparison and disables result-based sharing. The current payroll reference remains available. Bounded scenarios are omitted from salary-range charts rather than extending a line beyond the reviewed domain.

`incomeTax.annualScaleMaxBase` is persisted with the finite annual reference scale; zero means an ordinary complete scale. The displayed annual scale combines the state rates with the general regional reference (18.5/24/30/37/45.5%). Annual assessment subtracts that reference and applies the selected community's actual scale and minima. Regional rules, current personal/family minima, reductions, pension deductions and all other baseline parameters remain explicit assumptions. No foral reform is inferred. The source's proposed SMI exemption/withholding reform, capital-income convergence and removal of pension deductions are excluded. Payroll withholding uses the current independent scale, including at high incomes where the annual comparison is unavailable.

The guard checks the annual bases actually required by the payroll calculation, including the pension-saving counterfactual. If that counterfactual crosses the gap, the comparison is unavailable too. It is not a gross-salary cutoff. Editing/indexing/copying/restoring a bounded scale preserves its finite domain; a user must select current rules to replace it with a complete baseline.

Independent worked example: Madrid, €30,000 cash gross, €1,950 contributions, no children, base €26,050. State gross quota is `12,450 × 9% + 7,750 × 12% + 5,850 × 15% = €2,928`; subtract `5,550 × 9% = €499.50`, giving €2,428.50. Annual saving against current rules is €34.50. Regional quota and payslip are unchanged. At base €60,000 the state quota after that minimum is €8,389; at €99,000 it is €17,359.

### Informational 2026 entries

| Entry                                                                                                                    | Official programme commitments                                                                                                                                   | Missing calculation details                                                                           |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [PP, measures 177–179](https://www.pp.es/storage/2026/11/PROGRAMA-ELECTORAL-PP-2026-RECONSTRUCCION-NACIONAL.pdf#page=47) | Higher personal/family minima, SMI-linked exemption, deflation; ages 18–35 receive 100/75/50/25% relief in their first four tax-paying years                     | New amounts/scale, indexing factor, tax-paying history and detailed eligibility/application rules     |
| [PSOE, measures 88 and 134](https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26.pdf#page=37)                     | Price-triggered progressive state credit (pp. 37–38); refundable descendant credit and SMI protection (p. 50)                                                    | Activation, amounts, thresholds, eligibility and taper mechanism                                      |
| [Vox, measure 2, p. 9](https://www.voxespana.es/wp-content/uploads/2026/11/Programa-completo-A5-1.pdf#page=9)            | Simpler/lower IRPF and relief linked to children                                                                                                                 | Complete scale and child formula, minimum mechanism, territorial allocation and withholding procedure |
| [Frente Amplio, section 3.3](https://frenteamplio.info/pdf/ProgramaFrenteAmplio.pdf)                                     | Decreasing employment relief to €27,000; more bands from €120,000 reaching 52% from €300,000; capital/work convergence; removal of individual pension deductions | Taper formula, complete scales, territorial allocation and withholding procedure                      |

Vox's [official Almería campaign announcement, 19 November 2026](https://www.voxespana.es/noticias/vox-apuesta-por-una-bajada-fiscal-historica-y-menos-regulacion-ante-la-ruina-de-las-pymes-y-los-autonomos-20261119?provincia=almeria) separately mentions €22,000 exempt and 15/25% around €70,000. This is recorded without treating the 2024 bill as the 2026 programme. Neither source establishes abolition of the regional component. The 2026 entry has no executable `changes`.

Frente Amplio's [official programme explanation](https://frenteamplio.info/programa/irpf-y-rentas-del-capital/) (published/updated 1 December) corroborates section 3.3. Its [campaign calculator](https://frenteamplio.info/calculadora/) presents a separate layer of assumptions: linear employment relief from €18,000 to €27,000 gross, also applied to self-employed by default; intermediate general rates of 47% between €120,000 and €200,000 and 50% up to €300,000, then 52%; and its own 19–40% savings scale. These choices do not establish a programme formula or replace Sumar 2023. They are explained in all five UI dictionaries and are **not executed** here. Other calculator benefits/taxes are outside this IRPF task.

Additional official links are displayed beside the primary programme. The existing monitor fingerprints each entry's primary `url`; additional contextual links are not separately monitored. None of these entries claims future implementing rules are known.

Validation: `tests/election-2026.test.js` checks independently integrated quotas and ±€0.01 boundaries, rejects upper thresholds across the gap, retains regional assessment and current withholding, and preserves bounded session normalization. `e2e/election-2026.spec.js` exercises all five languages on desktop/mobile, official links, historical coexistence, unavailability/recovery, persistence, accessibility and offline reload. Screenshots are attached to the Playwright report; existing macOS baselines are not regenerated.
