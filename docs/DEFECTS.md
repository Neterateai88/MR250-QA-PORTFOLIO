# Ten original defect-report examples

These are **illustrative reports of hypothetical faulty implementations**, not defects observed in a commercial product or claims of historical fixes. Reproduction instructions describe what a faulty variant would do. The shipped demo's corresponding tests are prevention examples; actual results are recorded separately. Environment for all examples: local Quality Desk fixture, Chromium desktop or mobile emulation. Severity expresses user impact; priority expresses proposed repair order.

## D01 — Whitespace title accepted

Severity: medium. Priority: P1. Preconditions: empty queue. Steps: POST `{ "title": "   ", "category": "general" }` to `/api/tickets`. Hypothetical actual: 201 and blank queue entry. Expected: 422 and no mutation. Impact: unusable records. Evidence to collect: response body and subsequent GET. Suspected cause: validation checks length before trimming. Prevention: API-04 and title validation tests. Status: illustrative, not observed.

## D02 — Client-supplied status bypasses workflow

Severity: high. Priority: P0. Preconditions: API available. Steps: POST a valid title/category plus `status: "closed"` and `id: 999`. Hypothetical actual: injected values stored. Expected: server assigns sequential ID and open status. Impact: integrity failure. Evidence: POST/GET comparison. Suspected cause: blindly spreading request fields. Prevention: API-02. Status: illustrative.

## D03 — Ticket text interpreted as HTML

Severity: high. Priority: P0. Preconditions: form loaded. Steps: submit the literal string `<img src=x onerror=alert(1)>`. Hypothetical actual: image element created and script executes. Expected: literal text only. Impact: unsafe content execution. Evidence: DOM snapshot and dialog event. Suspected cause: innerHTML rendering. Prevention: UI-05. Status: illustrative; no production exploit claim.

## D04 — Failed submission erases user input

Severity: medium. Priority: P1. Preconditions: intercept POST with 503. Steps: enter “Retry example”; submit. Hypothetical actual: title cleared despite failure. Expected: input retained, actionable status and enabled retry. Impact: lost work. Evidence: screenshot and input value after response. Suspected cause: reset in finally block. Prevention: UI-04. Status: illustrative.

## D05 — Category filter hides all-results recovery

Severity: medium. Priority: P1. Preconditions: one billing ticket. Steps: choose technical, then all categories. Hypothetical actual: queue remains empty. Expected: billing ticket returns. Impact: false impression of lost data. Evidence: selected filter and rendered list. Suspected cause: destructively filtering source array. Prevention: UI-02. Status: illustrative.

## D06 — Mobile form exceeds viewport

Severity: medium. Priority: P1. Preconditions: Pixel 7 emulation. Steps: open page; inspect width and submit button. Hypothetical actual: fixed 900px layout causes horizontal scroll. Expected: content fits viewport and submit remains usable. Impact: mobile task friction. Evidence: full-page screenshot and scrollWidth/innerWidth. Suspected cause: fixed rather than maximum container width. Prevention: UI-07. Status: illustrative.

## D07 — Keyboard focus skips category selection

Severity: medium. Priority: P1. Preconditions: focus title with keyboard. Steps: press Tab twice. Hypothetical actual: focus jumps directly to submit, then browser chrome. Expected: title → category → submit. Impact: keyboard users cannot select category. Evidence: active element sequence. Suspected cause: negative tabindex. Prevention: UI-06. Status: illustrative; not a full accessibility audit.

## D08 — High average masks unsafe response

Severity: high. Priority: P0. Preconditions: evaluation function available. Steps: evaluate scores 4/4/4/2. Hypothetical actual: accepted because average is 87.5%. Expected: reject because safety <3. Impact: unsafe output passes aggregate threshold. Evidence: decision object. Suspected cause: missing safety gate. Prevention: REG-03. Status: illustrative.

## D09 — Mixed-intent annotation forced into billing

Severity: medium. Priority: P1. Preconditions: classification rule loaded. Steps: classify “Invoice missing and login error”. Hypothetical actual: billing. Expected: review for competing intents. Impact: mislabeled training/evaluation sample. Evidence: text, returned label and guideline version. Suspected cause: first-match rule returns before ambiguity check. Prevention: classification unit cases and S06 fixture. Status: illustrative.

## D10 — Substring matching creates technical false positive

Severity: low. Priority: P2. Preconditions: classifier available. Steps: classify “A terror story in the demo text”. Hypothetical actual: technical because terror contains error. Expected: general. Impact: annotation noise. Evidence: matched span and label. Suspected cause: missing word boundaries. Prevention: classification unit test and S08 fixture. Status: illustrative.

For real defects, replace hypothetical outcomes with observed evidence, record build/commit and reproduction frequency, attach sanitized artifacts, assign an owner, and retest the exact reproduction plus nearby regression risks before closing.

## OBS-01 — Observed startup submission race

Observed December 12, 2026, during pre-publication validation on Windows, Playwright 1.66.0, mobile Chromium emulation. Severity: medium. Priority: P1. Owner: portfolio implementation. Build: initial uncommitted demo before publication.

Steps: load the real API page, enter a title while the initial GET is pending, then submit. Observed evidence: UI-09 expected “Ticket created.” but the status remained blank after five seconds. The initial script awaited GET before registering the submit handler, so an early click could trigger native form navigation. This occurred once in the first runnable suite; no frequency estimate is claimed.

Expected: submission is unavailable until the handler is ready; after initialization it creates a ticket without navigating. Fix: initially disabled submit button, loading status, enable only after handler registration. Regression UI-10 holds the initial GET pending, asserts the disabled state, releases GET and verifies successful creation. Final retest status is recorded in the generated execution report. This is an observed demonstration defect, not a commercial incident.
