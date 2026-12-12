# Risk-based test plan

Scope: synthetic Quality Desk ticket creation, listing and filtering; local HTTP contract; deterministic classification; rubric decision gates. Highest risks are accepting invalid data, losing user input, unsafe rendering, and accepting unsafe AI responses. Each automated case uses synthetic data; UI cases start with an empty intercepted queue unless marked integration. API tests start a fresh server per test.

Entry criteria: clean npm install, supported Node, Chromium installed, port 4173 available. Exit criteria: all automated tests pass without skips or retries, source coverage gates pass, selected secret patterns produce no unresolved findings, and limitations are documented. No production release approval is implied.

| ID | Priority | Setup / action / input | Expected result | Automation |
| --- | --- | --- | --- | --- |
| F01 | P1 | Open fresh queue | Empty-state message appears | UI-01 |
| F02 | P0 | Enter synthetic title, choose billing, submit | Confirmation and new open ticket | UI-02, API-02 |
| F03 | P0 | Submit empty title | Browser blocks submission | UI-03 |
| F04 | P0 | POST whitespace title | 422, no stored ticket | API-04 |
| F05 | P1 | Validate one-character title | Accepted | unit boundary |
| F06 | P1 | Validate 100-character title | Accepted | unit boundary |
| F07 | P0 | POST 101-character title | 422, no mutation | API-04 |
| F08 | P1 | Enter 120 characters in UI | Input capped at 100 | UI-03 |
| F09 | P0 | POST unsupported category | 422 | API-04, REG-01 |
| F10 | P1 | POST padded title | Stored title trimmed | API-02, REG-02 |
| F11 | P1 | Create two tickets | IDs distinct and sequential | API-03 |
| F12 | P0 | Submit injected id/status fields | Server supplies id and open status | API-02 |
| F13 | P1 | Filter billing ticket by technical | No matching tickets message | UI-02 |
| F14 | P1 | Return filter to all | Existing ticket returns | UI-02 |
| F15 | P0 | POST malformed JSON | 400 JSON error | API-05 |
| F16 | P1 | POST text/plain | 415 | API-06 |
| F17 | P1 | POST body over 8 KiB | 413 | API-07 |
| F18 | P1 | DELETE ticket collection | 405 | API-08 |
| F19 | P2 | GET unknown path | 404 | API-09 |
| F20 | P0 | Mock 503 while submitting | Input retained, retry enabled | UI-04 |
| F21 | P0 | Submit literal HTML markup | Rendered as text; no image element | UI-05 |
| F22 | P1 | Tab from title to category to submit | Predictable focus sequence | UI-06 |
| F23 | P1 | Open desktop/mobile viewport | No horizontal overflow; button >=44px high | UI-07 |
| F24 | P1 | Abort initial GET | Reload guidance announced in status region | UI-08 |
| F25 | P0 | Create through real API, reload | Created ticket persists in process memory | UI-09 |
| F26 | P0 | Hold initial GET pending, then release it | Submit disabled while loading; creation succeeds afterward | UI-10, REG-04 |

Additional quality tests cover ambiguous labels, word boundaries, invalid rubric values, the 75% acceptance boundary, critical-failure overrides and annotation agreement. See source test names for precise assertions. The case catalog is designed coverage; actual execution totals are in reports/EXECUTION.md, and parameterized test counts differ from catalog counts.

Out of scope: production load, persistence across restart, real AI inference, authentication and third-party integrations. Prioritize those before adapting the fixture for a real service.
