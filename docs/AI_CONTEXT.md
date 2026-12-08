# Project context for AI agents

## Product and scope

SalaryCalculatorESP estimates Spanish employee payroll and compares editable fiscal scenarios, including selected political proposals and inflation indexing. Users enter salary and personal circumstances, inspect payroll/annual-return estimates, compare charts and up to five simulations, and share proposals; open tabs and inputs restore automatically in the browser. The entry view is **Your salary**; **Simulate changes** exposes the existing editors/comparisons and **Political proposals** exposes the catalogue. All views share one input/session. Navigation is presentation-only and resets to salary after reload; valid shared links open simulation. Choosing a proposal opens simulation and retains source/partial-model details there. No new fiscal scope is implied by the navigation. The hosted app is a static GitHub Pages site; repository: `molinero95/SalaryCalculatorESP`.

This software was generated and developed with AI assistance. Fiscal data, translations and results may be incomplete or inaccurate. Preserve that message and describe results as estimates.

The supported fiscal model includes the common regime and a limited foral model for employee profiles including confirmed eligible children/ascendants, taxpayer age/disability, short temporary employment, flexible compensation, ordinary pensions and selected positive annual rental/savings/business inputs in Bizkaia, Gipuzkoa, Álava and Navarra. Read [foral-payroll.md](foral-payroll.md) and [locations.md](locations.md) and [foral-family.md](foral-family.md) before changing jurisdiction logic; unsupported foral profiles hide results rather than use common-regime rules. This is not a full Renta WEB declaration: losses, joint filing, all regional deductions, special employment profiles and every benefit/eligibility case are outside the implemented scope. The authoritative detail is in [fiscal-validation.md](fiscal-validation.md).

## Maintenance mode

The current operating mode is maintenance: preserve the supported calculator, fix regressions and verify fiscal/source updates. Taxable pay in kind ([PR #34](https://github.com/molinero95/SalaryCalculatorESP/pull/34)) remains explicitly requested. Other feature expansion is deferred, including housing deductions. Read [maintenance.md](maintenance.md) before choosing backlog work; a historical Ready status does not authorize product expansion.

## Architecture

| Area                   | Files                                                                         | Responsibility                                                                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell                  | `index.html`, `css/styles.css`                                                | Static interface, responsive layout and accessible controls                                                                                              |
| Browser shell          | `js/app.js`                                                                   | Browser I/O, event wiring, presentation coordination and composition                                                                                     |
| Scenario domain        | `js/domain/scenario.js`, `js/domain/payroll-input.js`                         | Supported scenario shape, defensive normalization, input units and ranges                                                                                |
| Session use cases      | `js/application/simulation-session.js`                                        | Restore/import/share sessions, active simulation and tab invariants                                                                                      |
| Persistence scheduling | `js/infrastructure/session-persistence.js`                                    | Debounced writes to an injected repository and immediate lifecycle flush                                                                                 |
| Product navigation     | `js/presentation/product-navigation.js`                                       | Keyboard-accessible section selection; shared payroll data, no duplicate form or fiscal rules                                                            |
| Payroll form           | `js/presentation/payroll-form.js`, `residence.js`                             | Browser control rendering, events, display-to-annual unit conversion and cascading community, historical-territory and optional-city residence selectors |
| Pension/annual domain  | `js/domain/pension.js`, `js/domain/foral-assessment.js`                       | Ordinary pension limits and positive foral rental/savings/business integration with habitual-rent credits                                                |
| Payroll                | `js/calc.js`                                                                  | `computePayroll`: contributions, flexible pay, pension interactions and payroll/annual outputs                                                           |
| Income tax             | `js/tax.js`                                                                   | Pure scales, employment reduction, minima, withholding and annual state/regional quotas                                                                  |
| Baseline               | `js/defaults.js`                                                              | Current scenario, input defaults, scale combination and cloning                                                                                          |
| Regional data          | `js/data/regions.js`                                                          | Common-regime autonomous scales and allowance overrides; `foral.js` has full foral scales, `cities.js` maps residence presets                            |
| Proposal catalogue     | `data/proposals.json`                                                         | Canonical proposal metadata, supported changes and historical notes                                                                                      |
| Generated proposals    | `js/data/proposals.js`                                                        | Browser-ready catalogue generated by `scripts/template-catalogue.js`                                                                                     |
| Scenario builders      | `js/political.js`                                                             | Proposal application and inflation indexing                                                                                                              |
| Presentation           | `js/results.js`, `js/chart.js`, `js/settings.js`, `js/format.js`              | Breakdown/cards/charts, parameter editors and localized/escaped formatting                                                                               |
| Languages              | `js/i18n/`                                                                    | Matching keys in Spanish, Catalan, Basque, Galician and English                                                                                          |
| Persistence            | `js/storage.js`                                                               | Automatic browser-session state and Unicode-safe URL serialization                                                                                       |
| Offline                | `sw.js`, `manifest.webmanifest`                                               | App-shell precache and installable/offline experience                                                                                                    |
| Context data           | `js/data/cpi.js`, `js/data/salaries.js`                                       | Inflation/salary reference data; inspect their dates before treating as current                                                                          |
| Monitoring             | `scripts/check-template-sources.js`, `.github/workflows/template-sources.yml` | Known-source fingerprints, persistent review cases and reports; does not change fiscal calculations                                                      |
| Validation             | `tests/`, `e2e/`, `.github/workflows/test.yml`                                | Node tests, Playwright/axe checks and CI                                                                                                                 |

Runtime uses browser ES modules without external application dependencies. npm packages provide development/testing tooling. GoatCounter records anonymous visits; do not describe the app as having no external requests whatsoever.

The DDD refactor is incremental. Read [architecture.md](architecture.md) for layer boundaries and the remaining extractions. Existing fiscal/rendering modules retain their public paths.

## Data flow and compatibility

`DEFAULT_INPUT` and `CURRENT_SCENARIO` provide initial values. `app.js` reads browser state and composes the session, form and persistence adapters. `createSession` applies normalization to restored/shared state (`importSession` remains a pure compatibility API without a file-import UI); session commands enforce selection, capacity and a nonempty simulation list. The session owns restored arrays, so editing a tab cannot mutate another tab or an import payload. `computePayroll(input, scenario)` returns calculation outputs used by cards, breakdowns and charts. Scenario builders clone inputs rather than mutate the current baseline. Reviewed templates can use an independent `withholdingBrackets` scale when `useSeparateWithholding` is true; annual `brackets` remain the combined reference. See [proposal-scope.md](proposal-scope.md).

Automatic local session storage uses `net-salary:state`. Manual named-scenario storage and JSON file import/export were removed at the user’s request. The obsolete `net-salary:scenarios` key is neither read nor deleted. Persistence is debounced and flushed during page lifecycle events. Browser tests that alter saved state must account for that flush; seed corruption on the next page initialization rather than just before reload. The active simulation index is clamped and floored. Shared links use `#s=`; inspect the session/share code before altering the payload because locally saved personal details and shared simulation settings have different roles.

## Fiscal distinctions that matter

- Payroll withholding is an advance payment; annual liability/refund is a separate estimate. Do not display an annual credit as higher monthly payroll cash.
- Withholding rates truncate to two decimals. The 43% quota cap has a salary limit. Short temporary contracts use a minimum rate under the documented assumption.
- Annual assessment separates state and regional scales and minima. Different minimum amounts must not cancel another quota. Age thresholds differ between the documented annual rule and withholding algorithm.
- User-edited combined scales are hypothetical. Derived state adjustments preserve configured precision and can be signed when combined rates fall below the regional reference. Do not silently clamp away this compatibility behaviour.
- Flexible-pay tax exemptions and social-security contributions are different. Pension limits involve shared room, employer/employee relationships and net-income limits; employer contributions also affect income/contribution calculations.
- Units vary: scenario rates use percentage points, salary/result calculations commonly use annual euro amounts and contribution limits are monthly. Check existing conversions before changing units.

These are navigation hints, not a substitute for the fiscal source matrix or the current code/tests.

## Proposal maintenance

Catalogue states are `modelled`, `partial` and `unmodelled`. Executable templates require official sources. Incomplete notes can retain an explicitly identified secondary source. Vox 2024, Sumar 2023 and the historical Podemos 2019 first-band component supply partial templates; Podemos 2026 adds a separate annual state component bounded at base €99,000 because its published scale has a gap; PP, PSOE, Vox and Frente Amplio 2026 remain separate informational entries. Other entries are contextual notes. A partial template retains documented assumptions, not a complete reconstruction of an election programme.

Publication date, human verification date and automated download time are distinct. The weekly monitor hashes known URLs, rejects invalid PDF responses and preserves unapproved changed fingerprints. A bounded BOE general-provision title scan produces persistent review candidates. It does not cover AEAT/party indexes or original regional/foral bulletins and cannot interpret fiscal significance. Persistent cases on `monitor-state` require explicit evidence-backed reviews; recovery or fingerprint acceptance does not close pending cases. Actions summaries/artifacts are the reporting surface, not dedicated notification delivery. See [template-maintenance.md](template-maintenance.md) for review actions and baseline acceptance.

## Start a new session

Read AGENTS.md, inspect Git status/branch and the current task, then read the relevant module, documentation and tests. Use repository files and current CI as the source of implementation truth; this context is not a claim that a particular branch or pending PR is up to date. Ask only for missing decisions that block the task. End with a concise handoff that distinguishes completed work, pending work and actual validation.
