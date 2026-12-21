# CUIMS Test Case Catalogue

**Project:** CUIMS Automated Testing Framework  
**Target:** https://cuims.tech/  
**Cases available in this checkout:** 35 unique, fully described cases  
**Requested traceability range:** TC-001 through TC-115  
**Public selector inspection:** 2026-11-03  
**Execution policy:** public automation uses observed controls only; protected cases require legitimate authorization and verified selectors.

## Execution notes

- The 35 fully described cases are configured to run in Chromium, Firefox, and WebKit: 105 browser-specific executions when all browsers and the public site are available.
- Non-empty synthetic User ID values are entered locally only and are never submitted.
- No authenticated dashboard, profile, attendance, session, or logout case is defined among the 35 available cases. No authorized session or verified protected-page selectors are present.
- The checkout does not contain definitions for 80 of the requested IDs. Their titles, expected results, and original test steps cannot be recovered from the files present, so they are not recreated or represented as passed.
- The CSV contains the same 35 fully described cases and 13 fields; it does not contain definitions for the missing IDs.
- Historical actual-result entries below describe the dated run recorded in the source catalogue, not a result from the current run.

## Traceability audit: TC-001 through TC-115

The original 115 case definitions are not present in this checkout: both `docs/TestCases.md` and `docs/TestCases.csv` contain the same 35 unique IDs. The 35 available cases map to their Playwright test by the matching `TC-nnn` title:

| IDs | Automation mapping | Current traceability |
|---|---|---|
| TC-001, TC-002, TC-003, TC-004, TC-006, TC-007, TC-008, TC-011, TC-012, TC-013 | `tests/login.spec.ts` |
| TC-016, TC-018, TC-020, TC-022, TC-025, TC-026, TC-027, TC-028, TC-029, TC-030, TC-043, TC-044, TC-045, TC-048, TC-054 | `tests/ui-validation.spec.ts` |
| TC-031, TC-032, TC-033, TC-038, TC-040 | `tests/login-negative.spec.ts` |
| TC-056, TC-059, TC-061, TC-063, TC-064 | `tests/navigation.spec.ts` |
| TC-005, TC-009-TC-010, TC-014-TC-015, TC-017, TC-019, TC-021, TC-023-TC-024, TC-034-TC-037, TC-039, TC-041-TC-042, TC-046-TC-047, TC-049-TC-053, TC-055, TC-057-TC-058, TC-060, TC-062, TC-065-TC-115 | **NOT DOCUMENTED IN THIS CHECKOUT** — original case definition unavailable; source material is required before implementation or status assignment. |

Ranges in the final row include every integer ID between the stated endpoints. The missing IDs are not classified as passed, failed, skipped, or authentication-blocked because their actual test requirements are unknown. The authenticated workflows named above must not be inferred to correspond to any particular missing ID.

## Login page testing

### TC-001 - Public landing page opens
- **Description:** Verify this specific behavior: CUIMS login page loads at the root URL.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** https://cuims.tech/
- **Expected Result:** CUIMS login page loads at the root URL.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts (TC-001)`

### TC-002 - Browser title identifies CUIMS
- **Description:** Verify this specific behavior: Document title exactly matches the observed CUIMS title.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** CUIMS - Chandigarh University Information Management System
- **Expected Result:** Document title exactly matches the observed CUIMS title.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-003 - Login heading is present
- **Description:** Verify this specific behavior: One visible Log in heading is available.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Accessible heading: Log in
- **Expected Result:** One visible Log in heading is available.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-004 - CUIMS logo is rendered
- **Description:** Verify this specific behavior: CUIMS logo is visible.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Image name: CUIMS Logo
- **Expected Result:** CUIMS logo is visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-006 - Welcome copy identifies the campus
- **Description:** Verify this specific behavior: Visible welcome copy identifies Mohali Campus.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Mohali Campus welcome message
- **Expected Result:** Visible welcome copy identifies Mohali Campus.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-007 - User ID control is shown
- **Description:** Verify this specific behavior: User ID textbox is visible.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Placeholder: Enter User Id
- **Expected Result:** User ID textbox is visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-008 - NEXT control is shown
- **Description:** Verify this specific behavior: NEXT button is visible.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Button name: NEXT
- **Expected Result:** NEXT button is visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-011 - Registration link is shown
- **Description:** Verify this specific behavior: Registration link is visible.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Click here for Registration
- **Expected Result:** Registration link is visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-012 - Google Play badge is shown
- **Description:** Verify this specific behavior: Google Play link is visible.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Get it on Google Play
- **Expected Result:** Google Play link is visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

### TC-013 - App Store badge is shown
- **Description:** Verify this specific behavior: App Store link is visible.
- **Preconditions:** Public landing page is reachable; no authenticated state is required.
- **Test Steps:** 1. Open https://cuims.tech/. 2. Inspect the element or property named in this case.
- **Test Data:** Download on App Store
- **Expected Result:** App Store link is visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Functional / UI
- **Automation Mapping:** `tests/login.spec.ts`

## User ID validation

### TC-016 - User ID textbox is editable
- **Description:** Verify this specific behavior: Textbox is editable and retains the entered value.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** Synthetic value: QAUSER
- **Expected Result:** Textbox is editable and retains the entered value.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-018 - Observed User ID character limit is declared
- **Description:** Verify this specific behavior: Input declares a maximum length of 10 characters.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** Expected maxlength: 10
- **Expected Result:** Input declares a maximum length of 10 characters.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-020 - Lowercase letters are normalized to uppercase
- **Description:** Verify that entering qauser produces the observed uppercase field value QAUSER.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** qauser
- **Expected Result:** Field value becomes QAUSER after entering qauser.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-022 - Mixed-case input is normalized to uppercase
- **Description:** Verify that entering QaUser09 produces the observed uppercase field value QAUSER09.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** QaUser09
- **Expected Result:** Field value becomes QAUSER09 after entering QaUser09.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-025 - Ten-character boundary value is retained
- **Description:** Verify this specific behavior: All 10 characters remain in the field.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** QAUSER1234
- **Expected Result:** All 10 characters remain in the field.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-026 - Input beyond maxlength is capped
- **Description:** Verify this specific behavior: Field value is capped at 10 characters.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** Type QAUSER123456 sequentially
- **Expected Result:** Field value is capped at 10 characters.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-027 - Entered User ID can be cleared
- **Description:** Verify this specific behavior: Textbox becomes empty.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** Enter QAUSER09, then clear
- **Expected Result:** Textbox becomes empty.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-028 - User ID textbox can receive focus
- **Description:** Verify this specific behavior: User ID textbox receives focus.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** Keyboard focus
- **Expected Result:** User ID textbox receives focus.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-029 - Keyboard entry updates the textbox
- **Description:** Verify this specific behavior: Field value becomes QAKEY123.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** Type QAKEY123
- **Expected Result:** Field value becomes QAKEY123.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-030 - New entry replaces the prior value
- **Description:** Verify this specific behavior: Field contains only SECOND9 after replacement.
- **Preconditions:** Public login page loaded; use synthetic local values only.
- **Test Steps:** 1. Open the public login page. 2. Enter the synthetic value locally. 3. Inspect the field without pressing NEXT.
- **Test Data:** FIRST123 then SECOND9
- **Expected Result:** Field contains only SECOND9 after replacement.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Input validation
- **Automation Mapping:** `tests/ui-validation.spec.ts`

## Login negative testing

### TC-031 - Empty User ID continuation keeps login form available
- **Description:** Verify this specific behavior: Public CUIMS URL and User ID textbox remain available.
- **Preconditions:** Public login page loaded; synthetic data only. Only TC-031 activates NEXT, with an empty field.
- **Test Steps:** 1. Open the public login page. 2. Use synthetic values only. 3. Do not submit a non-empty candidate.
- **Test Data:** Leave empty; click NEXT once
- **Expected Result:** Public CUIMS URL and User ID textbox remain available.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Negative / safe input
- **Automation Mapping:** `tests/login-negative.spec.ts`

### TC-032 - Spaces-only candidate is not submitted
- **Description:** Verify this specific behavior: Public form remains open; no authentication result is inferred.
- **Preconditions:** Public login page loaded; synthetic data only. Only TC-031 activates NEXT, with an empty field.
- **Test Steps:** 1. Open the public login page. 2. Use synthetic values only. 3. Do not submit a non-empty candidate.
- **Test Data:** Three spaces; do not press NEXT
- **Expected Result:** Public form remains open; no authentication result is inferred.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Negative / safe input
- **Automation Mapping:** `tests/login-negative.spec.ts`

### TC-033 - Punctuation-only candidate is not submitted
- **Description:** Verify this specific behavior: Public form remains open; no authentication result is inferred.
- **Preconditions:** Public login page loaded; synthetic data only. Only TC-031 activates NEXT, with an empty field.
- **Test Steps:** 1. Open the public login page. 2. Use synthetic values only. 3. Do not submit a non-empty candidate.
- **Test Data:** !@#$%^&*; do not press NEXT
- **Expected Result:** Public form remains open; no authentication result is inferred.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Negative / safe input
- **Automation Mapping:** `tests/login-negative.spec.ts`

### TC-038 - Overlength candidate does not navigate on entry
- **Description:** Verify this specific behavior: Browser remains on the public login page.
- **Preconditions:** Public login page loaded; synthetic data only. Only TC-031 activates NEXT, with an empty field.
- **Test Steps:** 1. Open the public login page. 2. Use synthetic values only. 3. Do not submit a non-empty candidate.
- **Test Data:** QAINVALID99999; do not press NEXT
- **Expected Result:** Browser remains on the public login page.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Negative / safe input
- **Automation Mapping:** `tests/login-negative.spec.ts`

### TC-040 - Clearing a candidate leaves the public form
- **Description:** Verify this specific behavior: Field is empty and public login page remains displayed.
- **Preconditions:** Public login page loaded; synthetic data only. Only TC-031 activates NEXT, with an empty field.
- **Test Steps:** 1. Open the public login page. 2. Use synthetic values only. 3. Do not submit a non-empty candidate.
- **Test Data:** Enter NOUSER999 and clear; do not submit
- **Expected Result:** Field is empty and public login page remains displayed.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Negative / safe input
- **Automation Mapping:** `tests/login-negative.spec.ts`

## UI and element visibility

### TC-043 - Three public links are exposed
- **Description:** Verify this specific behavior: Exactly three links are exposed.
- **Preconditions:** Public login page loaded; inspect observed accessibility and visibility properties only.
- **Test Steps:** 1. Open the public login page. 2. Inspect the role, accessible name, visibility, or viewport behavior stated in this case.
- **Test Data:** Accessible role: link
- **Expected Result:** Exactly three links are exposed.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** UI / accessibility
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-044 - Password input is absent at first step
- **Description:** Verify this specific behavior: No password textbox is displayed on the initial page.
- **Preconditions:** Public login page loaded; inspect observed accessibility and visibility properties only.
- **Test Steps:** 1. Open the public login page. 2. Inspect the role, accessible name, visibility, or viewport behavior stated in this case.
- **Test Data:** Password role and input[type=password]
- **Expected Result:** No password textbox is displayed on the initial page.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** UI / accessibility
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-045 - Login heading uses level-two semantics
- **Description:** Verify this specific behavior: Log in heading is exposed at level 2.
- **Preconditions:** Public login page loaded; inspect observed accessibility and visibility properties only.
- **Test Steps:** 1. Open the public login page. 2. Inspect the role, accessible name, visibility, or viewport behavior stated in this case.
- **Test Data:** Heading Log in, level 2
- **Expected Result:** Log in heading is exposed at level 2.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** UI / accessibility
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-048 - User ID placeholder is exposed
- **Description:** Verify this specific behavior: Textbox has the expected placeholder.
- **Preconditions:** Public login page loaded; inspect observed accessibility and visibility properties only.
- **Test Steps:** 1. Open the public login page. 2. Inspect the role, accessible name, visibility, or viewport behavior stated in this case.
- **Test Data:** Enter User Id
- **Expected Result:** Textbox has the expected placeholder.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** UI / accessibility
- **Automation Mapping:** `tests/ui-validation.spec.ts`

### TC-054 - Primary controls fit a narrow viewport
- **Description:** Verify this specific behavior: Heading, User ID textbox, and NEXT button are visible.
- **Preconditions:** Public login page loaded; inspect observed accessibility and visibility properties only.
- **Test Steps:** 1. Open the public login page. 2. Inspect the role, accessible name, visibility, or viewport behavior stated in this case.
- **Test Data:** Viewport 375 x 812
- **Expected Result:** Heading, User ID textbox, and NEXT button are visible.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** UI / accessibility
- **Automation Mapping:** `tests/ui-validation.spec.ts`

## Navigation testing

### TC-056 - Registration link destination matches observed URL
- **Description:** Verify this specific behavior: Registration href matches the observed URL.
- **Preconditions:** Public login page loaded; do not activate or open external links.
- **Test Steps:** 1. Open the public login page. 2. Inspect the href of the named link. 3. Do not follow the link.
- **Test Data:** https://registration.cuchd.in/login.aspx
- **Expected Result:** Registration href matches the observed URL.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Navigation / read-only
- **Automation Mapping:** `tests/navigation.spec.ts`

### TC-059 - Google Play link targets Google Play
- **Description:** Verify this specific behavior: Destination uses play.google.com.
- **Preconditions:** Public login page loaded; do not activate or open external links.
- **Test Steps:** 1. Open the public login page. 2. Inspect the href of the named link. 3. Do not follow the link.
- **Test Data:** Host: play.google.com
- **Expected Result:** Destination uses play.google.com.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Navigation / read-only
- **Automation Mapping:** `tests/navigation.spec.ts`

### TC-061 - App Store link targets Apple App Store
- **Description:** Verify this specific behavior: Destination uses apps.apple.com.
- **Preconditions:** Public login page loaded; do not activate or open external links.
- **Test Steps:** 1. Open the public login page. 2. Inspect the href of the named link. 3. Do not follow the link.
- **Test Data:** Host: apps.apple.com
- **Expected Result:** Destination uses apps.apple.com.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Navigation / read-only
- **Automation Mapping:** `tests/navigation.spec.ts`

### TC-063 - All observed public destinations use HTTPS
- **Description:** Verify this specific behavior: All three destination URLs use HTTPS.
- **Preconditions:** Public login page loaded; do not activate or open external links.
- **Test Steps:** 1. Open the public login page. 2. Inspect the href of the named link. 3. Do not follow the link.
- **Test Data:** Registration, Google Play, App Store hrefs
- **Expected Result:** All three destination URLs use HTTPS.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Navigation / read-only
- **Automation Mapping:** `tests/navigation.spec.ts`

### TC-064 - Public destinations are distinct
- **Description:** Verify this specific behavior: There are three unique destination URLs.
- **Preconditions:** Public login page loaded; do not activate or open external links.
- **Test Steps:** 1. Open the public login page. 2. Inspect the href of the named link. 3. Do not follow the link.
- **Test Data:** Three observed public hrefs
- **Expected Result:** There are three unique destination URLs.
- **Actual Result:** PASS in Chromium, Firefox, and WebKit on 2026-11-03 (105-test full run).
- **Status:** PASS (Chromium, Firefox, WebKit; 2026-11-03)
- **Priority:** Medium
- **Test Type:** Navigation / read-only
- **Automation Mapping:** `tests/navigation.spec.ts`
