# Execution notes

Local validation was performed on December 12, 2026.

- The initial dependency installation failed because the restricted shell could not resolve registry.npmjs.org. Installation succeeded with approved network access.
- An initial Playwright run began before browser installation completed and could not launch Chromium. This was an environment/setup failure; its test outcomes are not counted as passing evidence.
- The first runnable browser suite exposed a startup race in mobile real-API integration: the submit control was available before the handler was registered after the initial fetch. The fix keeps submission disabled until initialization completes. UI-10 adds a deterministic delayed-GET regression on both viewports. See OBS-01 in DEFECTS.md.
- The committed execution summary is generated from the final runner output. Unit/API coverage excludes the browser's inline script. No automatic browser retries are enabled.

Use `npm run verify` for a fresh result; a checked-in report is a historical snapshot. GitHub Actions runs on Linux, so local Windows success alone does not establish CI success.
