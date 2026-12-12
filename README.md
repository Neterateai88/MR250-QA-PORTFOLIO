# Jamal Swans | QA & AI Evaluation Portfolio

**AI Quality Assurance · AI Evaluation · Software Testing · QA Automation · Digital Product Quality Control**

I’m Jamal Swans, pursuing opportunities in software quality and AI evaluation. This portfolio presents practical examples of test design, defect communication, browser automation, API validation, response evaluation, and annotation quality control.

Everything here is an original, synthetic demonstration created with Codex assistance for this portfolio. These examples are separate from commercial experience and make no employment or certification claims. No enterprise code or customer data is included.

## Recruiter Highlights

[![Quality checks](https://github.com/Neterateai88/MR250-QA-PORTFOLIO/actions/workflows/qa.yml/badge.svg?branch=main)](https://github.com/Neterateai88/MR250-QA-PORTFOLIO/actions/workflows/qa.yml)

Practical demonstrations of AI quality assurance, software testing, automation and digital product evaluation.

| Quality metric | Recorded result |
| --- | ---: |
| Automated tests passed | 78/78 |
| Vitest unit, regression and API tests | 58/58 |
| Playwright desktop and emulated mobile Chromium tests | 20/20 |
| Documented functional test cases | 26 |
| Source line coverage (src/*.js) | 94.73% |
| Failed tests / flaky browser tests | 0 / 0 |

Metrics reflect the December 12, 2026 [local execution snapshot](reports/EXECUTION.md); the badge shows current CI status separately.

### Core competencies

- **AI quality assurance:** Response evaluation, accuracy, relevance, safety and critical-failure identification.
- **QA automation:** Playwright browser automation, Vitest unit and regression testing.
- **API testing:** Mock REST API validation and integration testing.
- **Defect management:** Structured reports, severity, reproduction steps and expected versus actual behavior.
- **Data annotation:** Classification, labeling consistency and evaluation rubrics.
- **Quality governance:** Reproducible execution, transparent reporting and documented limitations.

### Verification evidence

[Quality checks](https://github.com/Neterateai88/MR250-QA-PORTFOLIO/actions) · [Execution report](reports/EXECUTION.md) · [AI evaluation framework](docs/AI-EVALUATION.md) · [Test plan](docs/TEST-PLAN.md) · [Defect reports](docs/DEFECTS.md)

**Professional integrity:** Original synthetic demonstrations developed with Codex assistance. Test results reflect actual demonstration-suite execution, not commercial employment achievements, certifications or production reliability.

## Start here

| Recruiter interest | Evidence |
| --- | --- |
| Test strategy and functional coverage | [Test plan and 26 cases](docs/TEST-PLAN.md) |
| Clear defect communication | [10 illustrative reports and one observed defect](docs/DEFECTS.md) |
| Working automation | [Playwright](tests/e2e/desk.spec.js), [Vitest](tests/unit/quality.test.js), [mock API suite](tests/api/tickets.test.js) |
| AI quality judgment | [Evaluation framework](docs/AI-EVALUATION.md) |
| Labeling consistency | [Annotation guide and dataset](docs/ANNOTATION.md) |
| Product usability | [Desktop/mobile assessment](docs/USABILITY.md) |
| Measured quality | [Actual execution report](reports/EXECUTION.md), [machine-readable metrics](reports/execution.json) |
| Safe publication | [Governance](docs/GOVERNANCE.md), [scan results](reports/security-scan.json) |

## Run in five minutes

Prerequisites: Node.js 24 LTS (or a version matching package.json engines) (tested environment recorded in the report), npm, and internet access for the initial dependency/browser installation.

```sh
npm ci
npx playwright install chromium
npm run verify
```

On Linux, install browser system libraries with `npx playwright install --with-deps chromium`. To explore the app, run `npm start` and open http://127.0.0.1:4173. Stop with Ctrl+C. Port 4173 must be free for browser tests. No accounts, credentials, external APIs, or paid services are required.

`npm test` runs Vitest with coverage. `npm run test:e2e` runs desktop and emulated mobile Chromium. `npx playwright show-report` opens the browser report. `npm run scan` checks publishable files for selected credential patterns. `npm run report` reads existing runner output; run the full verification command to refresh all evidence together.

## Demonstration scope

Quality Desk is an in-memory support-ticket application. Users create, view, and filter fictional tickets. The Node HTTP service provides a local mock API; API tests start a fresh instance on an ephemeral port. Browser tests use isolated network fixtures except the explicitly labeled real-API integration test. Classification uses transparent keyword rules, not a trained AI model. Evaluation scores are human-assigned examples, not claims about a commercial model.

CI runs the same checks on pushes and pull requests and retains reports for 14 days. Coverage thresholds apply to server and quality functions; they do not measure usability, model intelligence, security completeness, or production readiness. See the [limitations and governance](docs/GOVERNANCE.md).

**Contact:** [Neterateai88 on GitHub](https://github.com/Neterateai88). No employment, education, availability, or certification claims have been added without supplied evidence.

Reference documentation: [Playwright web server](https://playwright.dev/docs/test-webserver), [Playwright projects](https://playwright.dev/docs/test-projects), [Vitest coverage](https://vitest.dev/guide/coverage).
