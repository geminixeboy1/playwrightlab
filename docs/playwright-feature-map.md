# Playwright Feature Course Map

The visible app is now a clean one-feature-per-page course organized from easy to hard.

| Area | Test file | Main concepts |
| --- | --- | --- |
| Guided Course | `tests/00-course-pages.spec.js` | One method per page with a grouped tree sidebar, dedicated target HTML, instructions, and runnable examples |

## Product Areas

- `server.js` exposes API surfaces used by course pages for auth, API, network, upload, download, and frame practice.
- `public/index.html`, `public/course.js`, `public/styles.css`, and `public/app.js` provide the one-feature-per-page course.
- `playwright.config.js` configures projects for Chromium, Firefox, WebKit, mobile emulation, authenticated state, trace, video, screenshots, retries, reporters, and a web server.

## Useful Commands

```bash
npm start
npm test
npm run test:ui
npm run test:headed
npm run test:report
npm run codegen
```

The official Playwright docs emphasize using locator-first tests, web-first assertions, Playwright Test projects, trace configuration, and APIRequestContext for browser-plus-API workflows. This lab mirrors those patterns in small, inspectable examples.

The local product runs at `http://localhost:3100` by default.

For the clean step-by-step course, use `docs/playwright-guided-course.md`.
For the method checklist, use `docs/playwright-method-coverage.md`.
