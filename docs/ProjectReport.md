# CUIMS Automation Using Playwright

## 1. Title

Functional UI Automation of CUIMS Using Playwright and TypeScript.

## 2. Abstract

This project establishes a maintainable browser automation suite for the public CUIMS login experience, with 35 fully described cases configured for Chromium, Firefox, and WebKit. The requested range contains 80 IDs whose source definitions are missing from the current project files; see `docs/TestCases.md`.

## 3. Introduction

Modern student information systems require reliable regression checks for frequently used workflows. Playwright provides browser automation, assertions, tracing, screenshots, and multi-browser projects in one tool.

## 4. Problem Statement

Manual repetition of login-interface and navigation checks is slow and inconsistent. A beginner-friendly automated suite can provide repeatable evidence while respecting authentication controls.

## 5. Objectives

- Automate observable CUIMS UI behavior.
- Cover positive, negative, validation, regression, and cross-browser testing.
- Use Page Object Model for maintainability.
- Produce an HTML report and failure artifacts.
- Avoid storing or bypassing authentication secrets.

## 6. Scope

Scope includes public login UI, local-only User ID input checks, safe negative checks, and read-only public-link inspection. Authenticated dashboard, profile, attendance, session, and logout cases are not defined in the available catalogue. No authorized user session or verified protected-page selectors are present.

## 7. Technology Used

Playwright Test 1.63, TypeScript, Node.js, npm, and Chromium, Firefox, and WebKit.

## 8. Why Playwright

Playwright offers reliable auto-waiting, accessible locators, isolated browser contexts, cross-browser projects, screenshots, traces, and HTML reporting.

## 9. Target Application

The target is CUIMS at `https://cuims.tech/`. The public page exposes a CUIMS logo, Log in heading, User ID field, NEXT button, registration link, and mobile-store links.

## 10. Testing Methodology

Tests are organized by feature and use a combination of positive UI checks, safe negative input, navigation verification, regression execution, and browser-engine comparison.

## 11. Test Architecture

Playwright configuration defines shared timeouts, reporting, artifacts, base URL, and browser projects. Tests call page objects rather than duplicating selectors.

## 12. Page Object Model

`LoginPage` owns selectors verified against the public landing page and reusable actions. No protected-page selectors are included.

## 13. Test Scenarios

Scenarios cover public login, validation, navigation, cross-browser execution, negative testing, UI validation, and regression.

## 14. Test Cases

35 unique, fully described public cases are documented consistently in `docs/TestCases.md` and `docs/TestCases.csv`. The traceability audit in `docs/TestCases.md` accounts for every ID from TC-001 through TC-115 without inventing the 80 missing definitions.

## 15. Automation Implementation

The implementation uses async/await, accessible role and placeholder locators, expect assertions, test.describe organization, and non-sensitive test data.

## 16. Cross-Browser Testing

Playwright projects are configured for Chromium, Firefox, and WebKit. Each of the 35 available cases runs once in each project when the target is reachable, for 105 total executions.

## 17. Negative Testing

The suite checks the empty-field continuation and inspects synthetic invalid candidates locally without submitting them. It does not perform password guessing, brute force, CAPTCHA interaction, OTP interaction, or authentication bypass.

## 18. Test Execution

Install with `npm install` and `npx playwright install`; run with `npx playwright test`. Use `npx playwright test --list` to inspect discovery and `npx playwright show-report` for results.

## 19. Test Results

Earlier historical runs recorded in the source catalogue and project report are not evidence of the current run. See the latest test output and generated HTML report for current results; tests against the live target may fail when DNS or site availability is interrupted.

## 20. Defect Reporting

Observed defects belong in `docs/BugReport.md` with reproducible steps, expected and actual behavior, severity, priority, and status. No defect is fabricated in the initial template.

## 21. Limitations

Live availability and selector changes can affect results. The source definitions for 80 requested cases are unavailable in this checkout, and no authenticated workflows are defined among the 35 available cases. CAPTCHA, OTP, MFA, and secrets are not automated.

## 22. Future Enhancements

After authorized UI inspection, consider adding verified authenticated workflows, CI browser caching, and approved screenshots to formal submissions.

## 23. Conclusion

The project provides a CUIMS QA foundation with 35 defined public cases, 105 configured browser-specific executions, a traceability audit for all requested IDs, verified public-page automation, and a headed demo command.
