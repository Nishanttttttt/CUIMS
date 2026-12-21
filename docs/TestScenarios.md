# Test Scenarios

The 35 fully described cases available in this checkout are in [TestCases.md](./TestCases.md) and [TestCases.csv](./TestCases.csv). The traceability audit in `TestCases.md` accounts for IDs TC-001 through TC-115, distinguishing the 35 defined cases from 80 missing source definitions. Each available case is configured to run once in each browser, producing 105 browser-specific executions when the target is reachable.

| Case range | Scenario | Automation and safety |
|---|---|---|
| TC-001–TC-013 (selected IDs) | Public login page | Checks the observed landing page, title, heading, logo, campus message, login controls, and public links. |
| TC-016–TC-030 (selected IDs) | User ID field validation | Local input checks only. Synthetic values are entered into the field and never submitted. |
| TC-031–TC-040 (selected IDs) | Login negative testing | Safe empty, whitespace, punctuation, overlength, and clear-field checks; no non-empty value is submitted. |
| TC-043–TC-054 (selected IDs) | UI and element visibility | Checks public links, initial password absence, heading semantics, accessible input placeholder, and narrow-screen visibility. |
| TC-056–TC-064 (selected IDs) | Public navigation | Checks observed public destinations and HTTPS without opening external links. |

The 35 available cases execute in all three browser projects. The count and contents of the missing cases cannot be determined from the files in this checkout. Authenticated pages and unrelated login sites are excluded.

## Three-minute live demonstration

1. Show the POM in `pages/LoginPage.ts` and the public test catalogue.
2. Run `npm run test:demo` to run TC-001 against the live CUIMS landing page in headed Chromium.
3. Show the generated Playwright report and point out that undefined and protected cases are not presented as passing.

The demo command runs the catalogue's TC-001 directly. It uses no credentials, CAPTCHA, OTP, MFA, or account data.
