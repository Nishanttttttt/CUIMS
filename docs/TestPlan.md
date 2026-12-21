# Test Plan

## 1. Introduction

This project applies Playwright UI automation to the observed Chandigarh University Information Management System (CUIMS) public login surface and documents, without fabricating selectors, authenticated student workflows.

## 2. Objective

The objective is to create repeatable, readable functional checks using TypeScript, Page Object Model design, and cross-browser execution.

## 3. Scope

Scope includes the 35 fully described public login UI, local-only User ID field checks, non-submitting negative input, and observed public-link checks. The same 35 cases are configured for Chromium, Firefox, and WebKit, for 105 browser-specific executions when the target and browsers are available. The project files do not contain the definitions for 80 of the requested 115 IDs; refer to `docs/TestCases.md` for the ID-by-ID traceability limitation. Authenticated dashboard, profile, attendance, logout, and session workflows are not defined in the available catalogue.

## 4. Out of Scope

- Security penetration testing
- CAPTCHA bypass
- OTP or MFA bypass
- Brute force or password guessing
- Unauthorized access
- Database manipulation
- Attendance or profile mutation

## 5. Testing Types

Functional, UI, positive, negative, validation, regression, and cross-browser testing are represented. Every selected case is a public, non-authenticated check.

## 6. Tools

Playwright Test, TypeScript, Node.js, npm, and the Playwright HTML reporter.

## 7. Test Environment

The suite targets `https://cuims.tech/` and runs headless by default on Chromium, Firefox, and WebKit. Tests require Node.js 20 or newer and installed Playwright browsers. `npm run test:demo` runs TC-001 in headed Chromium for the presentation.

## 8. Entry Criteria

The project is installed, dependencies and browsers are available, the target is reachable, and any authenticated run has an authorized local storage state.

## 9. Exit Criteria

All applicable public tests have executed, failures are investigated, the HTML report is generated, and authenticated limitations are documented rather than hidden.

## 10. Risks and Limitations

The live website may change selectors or availability. Authentication, CAPTCHA, OTP, and MFA prevent responsible unattended login automation without an authorized session. Network and browser availability can affect results. Run results are recorded in the Playwright HTML report and the catalogue's dated actual-result fields; documented cases are not claimed as passing before execution.
