# Playwright Guided Course

Open the course in the app:

```text
http://localhost:3100/#course/install-run
```

Run the course smoke tests:

```bash
npm run lab:course
```

## Course Design

The app now teaches Playwright as a sequence of single-feature pages. Everything else has been removed from the visible UI so each page has one focused target.

- One Playwright feature or concept.
- A short goal.
- Step-by-step instructions.
- Purpose-built HTML/API practice targets.
- A code sample you can copy into a spec.
- Previous and Next navigation.

The order follows the official Playwright documentation structure: getting started, writing tests, locators, actions, assertions, forms, frames, auth, fixtures, projects, API/network, browser environment control, events, visual testing, debugging, reporting, runtime controls, page objects, and CI.

## Lesson List

| Order | Lesson | Main practice |
| --- | --- | --- |
| 01 | Install, Run, and Read Results | Running tests and reading reports |
| 02 | Test Structure | `test`, `describe`, `beforeEach`, `test.step` |
| 03 | Role Locators | `getByRole` |
| 04 | Label, Placeholder, and Text Locators | `getByLabel`, `getByPlaceholder`, `getByText` |
| 05 | Test IDs and CSS Locators | `getByTestId`, `locator` |
| 06 | Actions | `click`, `fill`, `hover`, keyboard |
| 07 | Web-First Assertions | `expect(locator)` retrying assertions |
| 08 | toHaveTitle and toHaveURL | Page-level assertions |
| 09 | toBeVisible and toBeHidden | Visibility assertions |
| 10 | toBeEnabled, toBeDisabled, and toBeEditable | Control state assertions |
| 11 | toBeChecked and toBeFocused | Selection and focus assertions |
| 12 | toHaveText and toContainText | Exact and partial text assertions |
| 13 | toHaveValue and toHaveValues | Input and multi-select values |
| 14 | toHaveAttribute, toHaveClass, toHaveCSS, and toHaveId | DOM and style assertions |
| 15 | toHaveCount, toBeEmpty, and toBeAttached | Collection and attachment assertions |
| 16 | Accessible assertions | Accessible name, description, and role |
| 17 | toBeInViewport and toHaveScreenshot | Viewport and visual assertions |
| 18 | Generic expect Matchers | `toBe`, `toContain`, `toMatchObject`, numeric checks |
| 19 | not, soft, poll, and toPass | Advanced assertion control |
| 20+ | Remaining advanced lessons | Forms, files, frames, auth, fixtures, projects, API, network, browser APIs, events, visual testing, debugging, reporting, runtime, POM, and CI |
