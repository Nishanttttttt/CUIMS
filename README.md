# CUIMS Playwright Testing

A university Software Testing semester project for functional UI automation of the public CUIMS login surface and an opt-in framework for authorized student flows.

## Technologies

- Playwright Test 1.63
- TypeScript
- Node.js and npm
- Chromium, Firefox, and WebKit
- HTML test reporting

## Installation

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:public
npm run test:smoke
npm run test:headed
npm run test:demo
npm run test:list
npm run report
```

`npm run report` opens the most recent HTML report after a test run. Use `npx playwright test --debug` for Playwright Inspector debugging.

`npm run test:demo` runs catalogue case TC-001 in headed Chromium for the live presentation. It is designed to fit a three-minute demonstration; the complete suite is intended for regression runs.

## Test catalogue and execution status

- `docs/TestCases.md` and `docs/TestCases.csv` contain the same 35 unique, fully described cases available in this checkout. `docs/TestCases.md` also audits every ID from TC-001 through TC-115 and identifies the 80 missing source definitions without inventing their contents.
- Each catalogue row maps to one active Playwright test.
- `docs/TestScenarios.md` maps test scenarios and explains the demonstration flow.
- Public login and navigation checks are automated against the observed CUIMS landing page. Non-empty User ID candidates are never submitted.
- The 35 available cases are configured to run once in Chromium, Firefox, and WebKit, for 105 browser-specific executions when all three browsers and the live site are available.
- Authenticated dashboard, profile, attendance, session, and logout flows are not defined in the available catalogue and are not automated until their case definitions, a legitimate authorized session, and the actual authenticated UI can be inspected.
- The Playwright HTML report is the source of truth for each run's actual pass/fail status.

## Structure

- `pages/`: Page Object Model classes
- `tests/`: public CUIMS test suites
- `test-data/`: non-sensitive test data
- `utils/`: small reusable helpers
- `docs/`: test plan, cases, scenarios, report, and bug template
- `screenshots/`: reserved for manually captured project artifacts

## Authentication

Public login tests run without credentials. `CUIMS_AUTH_STATE` may point to a locally generated authorized Playwright storage state; protected flows still require verified selectors and explicit test requirements. Credentials, OTPs, CAPTCHA values, cookies, and tokens must never be committed. `.env` is ignored and `.env.example` contains placeholders only.

Authentication, CAPTCHA, MFA, brute force, and authorization bypass are deliberately out of scope. Do not attempt to defeat those controls. Public login field tests only enter local, synthetic values and do not submit them.

## Target

[https://cuims.tech/](https://cuims.tech/)

Public selectors in this project were checked against the live page on 2026-11-03.
