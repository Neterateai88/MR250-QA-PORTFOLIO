# Desktop and mobile usability assessment

Assessment scope: automated Chromium desktop and Pixel 7 mobile emulation, using the same task flows. This is a limited product usability check, not a participant study, physical-device test, WCAG certification or screen-reader assessment.

| Area | Method | Evidence / acceptance criterion |
| --- | --- | --- |
| Discoverability | Accessible heading and field locators | UI-01 finds the page title and labeled input |
| Task completion | Create and filter synthetic ticket | UI-02 confirms success and filter recovery |
| Error recovery | Inject a 503 | UI-04 retains input and enables retry |
| Keyboard use | Tab through form | UI-06 checks title → category → submit |
| Responsive layout | Compare scroll width with viewport | UI-07 requires no horizontal overflow |
| Primary touch target | Measure button bounding box | UI-07 requires height >=44 CSS pixels |
| Loading failure | Abort GET | UI-08 checks visible live status guidance |

Results are in [the execution report](../reports/EXECUTION.md). UI-07 writes full-page screenshots under test-results for both profiles; CI includes them in qa-evidence. The screenshot is supporting evidence, not an automated visual-diff assertion. The mobile project emulates Chromium; it does not validate iOS Safari behavior.

Design inspection: explicit labels, native controls, visible focus outline, polite status region, constrained reading width, wrapped ticket text and responsive padding are present in the source. These observations do not establish complete accessibility compliance.

Visual review of the generated desktop and mobile screenshots on December 12, 2026 found readable labels, contained controls, and no visible clipping in the captured empty state. The mobile view stacks the form and queue vertically. This review covers only the captured state. The mobile integration check also exposed OBS-01, a startup submission race; UI-10 now tests the loading-state fix on both profiles.

Remaining assessment work: manual screen-reader announcements, contrast measurement across states, 200–400% zoom, long localization strings, landscape layout, physical Android/iOS devices, slow-network task timing and representative user sessions. These are explicitly unexecuted. No user satisfaction or task-time metrics are invented.
