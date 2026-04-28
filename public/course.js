function methodInfo(method) {
  const infos = {
    'npx playwright test': 'npx playwright test is the command-line entry point for running Playwright Test. Use it from the project root to execute specs, choose projects, and generate reports.',
    'test()': 'test() defines one executable Playwright test. Put the browser steps and assertions for a single behavior inside its async callback.',
    'test.describe()': 'test.describe() groups related tests under a shared title. Use it to organize flows and attach shared hooks such as beforeEach.',
    'test.beforeEach()': 'test.beforeEach() runs before every test in its scope. Use it for repeatable setup such as navigation, login state, or seed data.',
    'test.step()': 'test.step() names a smaller action inside a test. Use it to make reports and traces easier to read without splitting one scenario into many tests.',
    'page.getByRole()': 'page.getByRole() locates elements by ARIA role and accessible name. It is the preferred locator for buttons, links, headings, inputs, and other semantic UI.',
    'page.getByLabel()': 'page.getByLabel() locates form controls through their visible label or aria-label. Use it for fields exactly as a user understands them.',
    'page.getByPlaceholder()': 'page.getByPlaceholder() locates inputs by placeholder text. It is useful for search boxes and lightweight inputs, though labels are usually stronger.',
    'page.getByText()': 'page.getByText() locates visible text on the page. Use it for messages and content, and switch to roles or test IDs when text is too broad.',
    'page.getByAltText()': 'page.getByAltText() locates images by their alt text. Use it to verify meaningful images are accessible and present.',
    'page.getByTitle()': 'page.getByTitle() locates elements by the title attribute. Use it when title metadata is the intended user-facing description.',
    'page.getByTestId()': 'page.getByTestId() locates elements through stable test IDs. Use it when semantic locators are not available or would make the test fragile.',
    'page.locator()': 'page.locator() creates a locator from CSS, XPath, or selector engines. Use it when the DOM structure itself is the behavior you need to verify.',
    'locator.filter()': 'locator.filter() narrows an existing locator by text or child locators. Use it to pick the right item from repeated rows or cards.',
    'locator.nth()': 'locator.nth() selects an element by zero-based position. Use it only when order is meaningful, because positional tests can become brittle.',
    'locator.click()': 'locator.click() performs a user-like click after Playwright waits for actionability. Use it for buttons, links, and controls that users activate.',
    'locator.fill()': 'locator.fill() replaces the value of an editable input. Use it for text fields when you care about the final value more than individual key events.',
    'locator.hover()': 'locator.hover() moves the mouse over an element after actionability checks. Use it for hover states, tooltips, and menus.',
    'page.keyboard.press()': 'page.keyboard.press() sends a keyboard key through the page. Use it after focusing an element to test shortcuts and Enter/Escape behavior.',
    'locator.selectOption()': 'locator.selectOption() selects option values in a select element. Use it for dropdowns where the selected value matters.',
    'locator.check()': 'locator.check() checks a checkbox or radio input and waits until it is actionable. Use it for selected states instead of manually clicking labels.',
    'locator.setInputFiles()': 'locator.setInputFiles() assigns one or more files to a file input. Use it for upload flows with fixture files or generated test artifacts.',
    'page.frameLocator()': 'page.frameLocator() scopes future locator calls into an iframe. Use it when the element you need is inside embedded frame content rather than the main page.',
    'expect(page).toHaveTitle()': 'expect(page).toHaveTitle() waits until document.title matches the expected string or regex. Use it for page identity checks after navigation.',
    'expect(page).toHaveURL()': 'expect(page).toHaveURL() waits until the current URL matches the expected value. Use it for navigation, redirects, and hash route checks.',
    'expect(locator).toBeVisible()': 'expect(locator).toBeVisible() waits until an element is attached and visible to users. Use it for content or controls that must be seen.',
    'expect(locator).toBeHidden()': 'expect(locator).toBeHidden() waits until an element is hidden or absent. Use it for collapsed panels, dismissed messages, and loading states.',
    'expect(locator).toBeEnabled()': 'expect(locator).toBeEnabled() checks that a control can be interacted with. Use it before actions that should be available.',
    'expect(locator).toBeDisabled()': 'expect(locator).toBeDisabled() checks that a form control or button is disabled. Use it for locked actions and invalid forms.',
    'expect(locator).toBeEditable()': 'expect(locator).toBeEditable() verifies that an input-like element can accept text. Use it before fill or keyboard entry flows.',
    'expect(locator).toBeChecked()': 'expect(locator).toBeChecked() verifies checkbox or radio selected state. Use it after check, click, or default-state setup.',
    'expect(locator).toBeFocused()': 'expect(locator).toBeFocused() verifies keyboard focus. Use it for accessibility flows, autofocus, and focus management.',
    'expect(locator).toHaveText()': 'expect(locator).toHaveText() waits for exact text content. Use it when the full visible text is the behavior under test.',
    'expect(locator).toContainText()': 'expect(locator).toContainText() waits for partial text content. Use it when only a stable fragment matters.',
    'expect(locator).toHaveValue()': 'expect(locator).toHaveValue() waits for an input value. Use it after fill, typing, selection, or app-driven value updates.',
    'expect(locator).toHaveValues()': 'expect(locator).toHaveValues() verifies selected values in a multi-select control. Use it when more than one option can be selected.',
    'expect(locator).toHaveAttribute()': 'expect(locator).toHaveAttribute() waits for a DOM attribute and optional value. Use it for data attributes, ARIA state, and links.',
    'expect(locator).toHaveClass()': 'expect(locator).toHaveClass() checks class names on an element. Use it when class changes are a meaningful UI state signal.',
    'expect(locator).toHaveCSS()': 'expect(locator).toHaveCSS() checks computed CSS. Use it for visual state that cannot be better expressed through roles, text, or attributes.',
    'expect(locator).toHaveId()': 'expect(locator).toHaveId() verifies an element ID. Use it sparingly when the ID itself is part of the integration contract.',
    'expect(locator).toHaveCount()': 'expect(locator).toHaveCount() waits for a locator to resolve to a specific number of elements. Use it for lists, rows, and filtered results.',
    'expect(locator).toBeEmpty()': 'expect(locator).toBeEmpty() verifies an element has no text or child nodes. Use it for cleared containers and empty slots.',
    'expect(locator).toBeAttached()': 'expect(locator).toBeAttached() verifies an element exists in the DOM. Use it when attachment matters even if visibility does not.',
    'expect(locator).toHaveAccessibleName()': 'expect(locator).toHaveAccessibleName() verifies the name exposed to assistive technology. Use it for accessible controls and landmarks.',
    'expect(locator).toHaveAccessibleDescription()': 'expect(locator).toHaveAccessibleDescription() verifies the accessible description. Use it for aria-describedby and helper text contracts.',
    'expect(locator).toHaveRole()': 'expect(locator).toHaveRole() verifies the computed ARIA role. Use it to confirm semantic markup, not just visual appearance.',
    'expect(locator).toBeInViewport()': 'expect(locator).toBeInViewport() checks whether an element intersects the viewport. Use it for scroll and lazy-rendered content.',
    'expect(value).toBe()': 'expect(value).toBe() checks strict equality for primitive values or object identity. Use it for exact JavaScript results.',
    'expect(value).toContain()': 'expect(value).toContain() checks that an array or string includes a value. Use it for simple membership assertions.',
    'expect(value).toMatchObject()': 'expect(value).toMatchObject() checks that an object contains a subset of expected properties. Use it for API responses and structured state.',
    'expect.poll()': 'expect.poll() repeatedly runs a custom function until its expectation passes. Use it when the value lives outside a normal locator assertion.',
    'expect.soft()': 'expect.soft() records a failed assertion but lets the test continue. Use it when you want to collect multiple related failures in one run.',
    'expect().toPass()': 'expect().toPass() retries a block of expectations until all pass. Use it for multi-step eventual conditions.',
    'expect(locator).toHaveScreenshot()': 'expect(locator).toHaveScreenshot() compares an element screenshot against a baseline. Use it for focused visual regression checks.',
    'request.get()': 'request.get() sends an HTTP GET through Playwright APIRequestContext. Use it to verify backend state or set up data without the UI.',
    'page.waitForResponse()': 'page.waitForResponse() waits for a matching network response. Use it when a UI action must trigger a specific API response.',
    'page.route()': 'page.route() intercepts matching requests from the page. Use it to mock responses, block calls, or inspect request details.',
    'browser.newContext()': 'browser.newContext() creates an isolated browser session. Use it for separate users, permissions, cookies, viewport, and storage state.',
    'context.storageState()': 'context.storageState() serializes cookies and localStorage. Use it to save login state and reuse it in later tests.',
    'page.waitForEvent()': 'page.waitForEvent() waits for a one-time page event such as dialog, download, popup, or request. Start waiting before triggering the event.',
    'page.on("pageerror")': 'page.on("pageerror") subscribes to uncaught errors thrown in the page. Use it to catch client-side failures during a flow.',
    'test.use()': 'test.use() sets fixtures or test options for a file, describe block, or test. Use it for viewport, storageState, locale, permissions, and similar config.',
    'test.setTimeout()': 'test.setTimeout() changes the timeout for the current test or hook. Use it when a scenario legitimately needs more or less time.',
    'test.info()': 'test.info() exposes metadata and attachments for the current test. Use it for output paths, annotations, and report artifacts.',
    'playwright test --ui': 'playwright test --ui opens Playwright UI mode. Use it to browse, run, filter, and debug tests interactively.',
    'trace: on-first-retry': 'trace: on-first-retry records traces only when a test retries for the first time. Use it to keep normal runs light while preserving failure diagnostics.',
    'page.goto()': 'page.goto() navigates the page to a URL and waits for the configured load condition. Use it as the first step for most page flows.',
    'page.reload()': 'page.reload() reloads the current page. Use it to test persistence, cache behavior, or server-rendered state.',
    'page.goBack()': 'page.goBack() navigates backward in browser history. Use it to verify back-button flows and route restoration.',
    'page.goForward()': 'page.goForward() navigates forward in browser history. Use it after goBack when forward navigation behavior matters.',
    'page.waitForURL()': 'page.waitForURL() waits for the page URL to match a string, glob, regex, or predicate. Use it after actions that trigger navigation.',
    'page.waitForLoadState()': 'page.waitForLoadState() waits for load, domcontentloaded, or networkidle. Prefer web assertions when possible, but use it for page lifecycle checks.',
    'locator.dblclick()': 'locator.dblclick() performs a user-like double click after actionability checks. Use it for controls where double activation is the behavior.',
    'locator.press()': 'locator.press() focuses the element and sends a key press. Use it for Enter, Escape, shortcuts, and keyboard-driven controls.',
    'locator.clear()': 'locator.clear() clears an editable field. Use it before typing or to verify empty-input behavior.',
    'locator.focus()': 'locator.focus() moves focus to an element. Use it for keyboard accessibility and focus-dependent behavior.',
    'locator.blur()': 'locator.blur() removes focus from an element. Use it to trigger validation or focus-out behavior.',
    'locator.dragTo()': 'locator.dragTo() drags one locator target to another. Use it for drag-and-drop interactions with actionability handling.',
    'locator.textContent()': 'locator.textContent() reads raw text content including hidden text. Prefer toHaveText for UI assertions that should auto-retry.',
    'locator.innerText()': 'locator.innerText() reads rendered visible text as the browser computes it. Prefer assertions unless you need the string in JavaScript.',
    'locator.inputValue()': 'locator.inputValue() reads the current value of an input, textarea, or select. Prefer toHaveValue when you just need an assertion.',
    'locator.getAttribute()': 'locator.getAttribute() reads a DOM attribute value. Prefer toHaveAttribute when waiting for an attribute to change.',
    'page.screenshot()': 'page.screenshot() captures an image of the page viewport or full page. Use it for debugging artifacts or custom visual checks.',
    'locator.screenshot()': 'locator.screenshot() captures only one element. Use it for focused artifacts where the rest of the page would add noise.',
    'request.post()': 'request.post() sends an HTTP POST through APIRequestContext. Use it to create data, call APIs, or verify server behavior directly.',
    'route.fulfill()': 'route.fulfill() responds to an intercepted request with mocked status, headers, and body. Use it for deterministic API-driven UI tests.',
    'route.abort()': 'route.abort() cancels an intercepted request. Use it to test error handling, offline-like failures, and retry UI.',
    'route.continue()': 'route.continue() lets an intercepted request proceed, optionally with changes. Use it when you need to inspect or modify a request without mocking it.'
  };
  return infos[method];
}

function expectedResultFor(method, title) {
  if (method === 'npx playwright test') {
    return 'The terminal run should complete and print a Playwright summary showing passed, failed, or skipped tests with an HTML report available when configured.';
  }
  if (method.startsWith('expect(') || method.startsWith('expect.')) {
    return `The assertion for ${method} should pass after Playwright waits for the expected condition. If the condition is wrong, the test report should show a clear assertion error.`;
  }
  if (method.startsWith('page.getBy') || method === 'page.locator()' || method.startsWith('locator.') || method.startsWith('frameLocator.') || method.startsWith('frame.')) {
    return `The ${method} sample should find the intended target, perform the focused action or read, and finish with the visible assertion passing.`;
  }
  if (method.startsWith('page.keyboard.') || method.startsWith('page.mouse.') || method.startsWith('page.touchscreen.')) {
    return `The low-level input action should update the practice target status or focused input, proving that ${method} reached the browser page.`;
  }
  if (method.startsWith('page.waitForEvent') || method.startsWith('page.waitFor') || method.startsWith('context.waitForEvent')) {
    return `The wait should be started before the trigger action, then resolve when the matching event or condition occurs without relying on a fixed sleep.`;
  }
  if (method.includes('route') || method.startsWith('route.')) {
    return `The routed request should be intercepted as intended, then mocked, continued, aborted, or inspected, and the page should show the matching network result.`;
  }
  if (method.startsWith('request.') || method.startsWith('response.')) {
    return `The API call or response read should complete successfully and expose the expected status, headers, body, or metadata for assertion.`;
  }
  if (method.startsWith('browser.') || method.startsWith('chromium.') || method.startsWith('firefox.') || method.startsWith('webkit.') || method.startsWith('context.')) {
    return `The browser or context operation should complete without leaking state, and any created page, context, cookie, permission, or artifact should match the sample assertion.`;
  }
  if (method.startsWith('test.') || method === 'test()') {
    return `The Playwright Test runner should apply ${method} to the test structure, setup, metadata, or execution mode exactly as shown in the sample.`;
  }
  if (method.startsWith('dialog.')) {
    return 'The dialog event should be captured, its details should be readable, and the dialog should be accepted or dismissed so the test can continue.';
  }
  if (method.startsWith('download.')) {
    return 'The download should be captured from the user action, then its path, filename, URL, page, failure state, or cleanup action should be available.';
  }
  if (method.startsWith('fileChooser.') || method.includes('filechooser')) {
    return 'The file chooser should be captured before the upload action, and selected files or chooser metadata should match the sample.';
  }
  if (method.startsWith('consoleMessage.')) {
    return 'The console event should be captured and its type, text, arguments, location, or page should be readable for debugging assertions.';
  }
  if (method.startsWith('worker.')) {
    return 'The worker should be created, captured from the page, and the selected worker API should return the expected URL, value, handle, or close behavior.';
  }
  if (method.startsWith('jsHandle.')) {
    return 'The JavaScript handle should expose the browser-side value or property requested, and any handle created for practice should be disposed when finished.';
  }
  if (method.startsWith('elementHandle.')) {
    return 'The element handle should act on the specific DOM element and complete the legacy handle operation shown in the sample.';
  }
  if (method.includes('coverage.')) {
    return 'The Chromium coverage session should start or stop around the page flow and return coverage entries when collection is stopped.';
  }
  if (method.includes('clock.')) {
    return 'The browser clock should move to the requested time state, allowing timer or date-dependent UI to be asserted without real waiting.';
  }
  if (method.includes('accessibility.')) {
    return 'The accessibility snapshot should return the page accessibility tree so roles, names, and structure can be inspected.';
  }
  return `The ${title} lesson should run its focused ${method} sample and end with the expected UI, API, or Playwright object state verified.`;
}

function lesson(group, method, title, goal, steps, target, code, level, info) {
  const id = method.toLowerCase()
    .replace(/expect\((page|locator|value)\)\./g, '')
    .replace(/^(page|locator|route|request|browser|context|test)\./g, '')
    .replace(/[()'"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return { id, group, method, title, goal, steps, target, code, level, info: info || methodInfo(method), expectedResult: expectedResultFor(method, title) };
}

function referenceLessons(group, methods, level = 'Reference') {
  return methods.map((method) => {
    const content = referenceContent(group, method);
    return lesson(
      group,
      method,
      content.title,
      content.goal,
      content.steps,
      content.target,
      content.code,
      level,
      content.info
    );
  });
}

function referenceContent(group, method) {
  const target = (label, extra = '') => `<div class="lesson-box"><p data-testid="reference-method">${method}</p><p>${label}</p>${extra}</div>`;
  const code = (body) => body.trim();
  const base = {
    title: `Practice ${method}`,
    goal: `${method} belongs to ${group}. This page gives you a concrete call pattern and a small target or setup shape.`,
    steps: [
      `Identify the object that owns the method: ${method.split('.')[0] || method}.`,
      'Open the code panel and copy the focused example.',
      'Run the example in a spec, then change one option or assertion to see the behavior.'
    ],
    target: target('Use the code sample below with this course page or the configured Playwright fixture.'),
    code: code(`
      await page.goto('/#course/${method.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}');
      await expect(page.getByTestId('reference-method')).toHaveText('${method}');
    `),
    info: `${method} is a Playwright API from ${group}. The example shows the normal object you call it on and the assertion or setup you can use to prove it worked.`
  };

  const exact = {
    'test.describe.configure()': {
      title: 'Configure a describe block',
      goal: 'Control whether tests in a describe block run in serial, parallel, or default mode.',
      code: "test.describe.configure({ mode: 'serial' });\n\ntest.describe('ordered checkout flow', () => {\n  test('step one', async ({ page }) => {});\n  test('step two', async ({ page }) => {});\n});",
      info: 'test.describe.configure() changes execution mode for tests in a describe block. Use serial for dependent flows and parallel only when tests are isolated.'
    },
    'test.beforeAll()': {
      title: 'Run setup once before all tests',
      goal: 'Prepare shared state once for a test group.',
      code: "test.beforeAll(async () => {\n  console.log('create shared test data once');\n});",
      info: 'test.beforeAll() runs once before the tests in its scope. Use it for expensive shared setup that does not need a fresh page per test.'
    },
    'test.afterAll()': {
      title: 'Run cleanup once after all tests',
      goal: 'Clean shared resources after a test group.',
      code: "test.afterAll(async () => {\n  console.log('delete shared test data once');\n});",
      info: 'test.afterAll() runs once after all tests in its scope finish. Use it to clean shared data created by beforeAll or the group.'
    },
    'test.afterEach()': {
      title: 'Run cleanup after each test',
      goal: 'Collect artifacts or reset state after every test.',
      code: "test.afterEach(async ({ page }, testInfo) => {\n  await testInfo.attach('url', { body: page.url(), contentType: 'text/plain' });\n});",
      info: 'test.afterEach() runs after every test in its scope. Use it for per-test cleanup, attachments, and state reset that must happen even after failures.'
    },
    'test.only()': {
      title: 'Run only one test while debugging',
      goal: 'Temporarily focus a single test during local development.',
      code: "test.only('debug just this test', async ({ page }) => {\n  await page.goto('/');\n});",
      info: 'test.only() focuses one test or group during local debugging. Remove it before committing because it prevents the rest of the suite from running.'
    },
    'test.skip()': {
      title: 'Skip a test intentionally',
      goal: 'Mark a test as skipped with a clear reason.',
      code: "test.skip('waiting for test environment data', async ({ page }) => {\n  await page.goto('/');\n});",
      info: 'test.skip() marks a test as intentionally skipped. Use it with a clear reason when a scenario should not run in the current environment.'
    },
    'test.fixme()': {
      title: 'Mark known broken behavior',
      goal: 'Document a known issue without running the test.',
      code: "test.fixme('known issue: billing export is not implemented yet', async ({ page }) => {});",
      info: 'test.fixme() documents a known broken or unimplemented scenario. It reports as expected-to-be-fixed later instead of silently disappearing.'
    },
    'test.fail()': {
      title: 'Declare expected failure',
      goal: 'Track a failing behavior while keeping the suite honest.',
      code: "test('known failing case', async ({ page }) => {\n  test.fail(true, 'bug ABC-123 is still open');\n  await expect(page.getByText('Fixed behavior')).toBeVisible();\n});",
      info: 'test.fail() marks a test as expected to fail. Use it to track a real bug while making the suite fail if the behavior unexpectedly starts passing.'
    },
    'test.slow()': {
      title: 'Mark a test as slow',
      goal: 'Increase timeout for a legitimately slow test.',
      code: "test('large report export', async ({ page }) => {\n  test.slow();\n  await page.goto('/');\n});",
      info: 'test.slow() marks a test as legitimately slow and increases its timeout. Use it sparingly when the scenario itself is expected to take longer.'
    },
    'test.extend()': {
      title: 'Create custom fixtures',
      goal: 'Add reusable setup to the Playwright fixture system.',
      code: "const base = require('@playwright/test');\nconst test = base.test.extend({\n  signedInPage: async ({ page }, use) => {\n    await page.goto('/');\n    await use(page);\n  }\n});",
      info: 'test.extend() creates custom fixtures on top of Playwright Test. Use it to share setup such as signed-in pages, API clients, or seeded data.'
    },
    'context.tracing.start()': {
      title: 'Start tracing for a context',
      goal: 'Record browser actions, snapshots, and sources for later debugging.',
      steps: ['Create or use a browser context.', 'Start tracing before the flow.', 'Stop tracing and save a trace zip.'],
      target: target('Tracing is a context-level debugging feature. Run this sample in a Playwright test.'),
      code: "await context.tracing.start({ screenshots: true, snapshots: true, sources: true });\nconst page = await context.newPage();\nawait page.goto('/#course/context-tracing-start');\nawait context.tracing.stop({ path: 'trace.zip' });",
      info: 'context.tracing.start() begins collecting trace data for every page in that browser context. Pair it with context.tracing.stop() to save a trace zip.'
    },
    'context.tracing.stop()': {
      title: 'Stop tracing and save a trace',
      goal: 'Finish a trace recording and write it to disk.',
      code: "await context.tracing.start({ screenshots: true, snapshots: true });\nawait page.goto('/');\nawait context.tracing.stop({ path: 'trace.zip' });",
      info: 'context.tracing.stop() ends the active trace recording and writes the trace archive. Use it after the flow you want to debug has completed.'
    },
    'context.tracing.startChunk()': {
      title: 'Start a trace chunk',
      goal: 'Record a smaller section of a longer browser context trace.',
      code: "await context.tracing.start({ screenshots: true, snapshots: true });\nawait context.tracing.startChunk({ title: 'checkout section' });\nawait page.goto('/');\nawait context.tracing.stopChunk({ path: 'checkout-trace.zip' });",
      info: 'context.tracing.startChunk() starts a named section inside an existing trace session. Use chunks when only part of a longer test needs a trace artifact.'
    },
    'context.tracing.stopChunk()': {
      title: 'Stop a trace chunk',
      goal: 'Save only the current trace chunk.',
      code: "await context.tracing.startChunk({ title: 'focused flow' });\nawait page.goto('/');\nawait context.tracing.stopChunk({ path: 'focused-flow.zip' });",
      info: 'context.tracing.stopChunk() finishes the current trace chunk and saves it separately. Pair it with startChunk() around the exact flow you want to inspect.'
    }
  };

  if (exact[method]) {
    return { ...base, ...exact[method], info: exact[method].info || `${method} is used in ${group}. The example is complete enough to paste into a Playwright spec and run with the normal fixtures.` };
  }

  if (method.endsWith('.launch()')) {
    const browserName = method.split('.')[0];
    return { ...base, title: `Launch with ${method}`, goal: 'Start a browser instance directly.', code: code(`const { ${browserName} } = require('playwright');\n\nconst browser = await ${method.replace('()', '({ headless: true })')};\nconst page = await browser.newPage();\nawait page.goto('http://localhost:3100');\nawait browser.close();`), info: `${method} starts a new ${browserName} browser process under Playwright control. Use it in scripts or custom runners when you are not relying on the Playwright Test browser fixture.` };
  }
  if (method.includes('launchPersistentContext')) {
    const browserName = method.split('.')[0];
    return { ...base, title: `Launch persistent context with ${method}`, goal: 'Start a browser with a persistent user data directory.', code: code(`const { ${browserName} } = require('playwright');\n\nconst context = await ${method.replace('()', "('user-data-dir', { headless: true })")};\nconst page = await context.newPage();\nawait page.goto('http://localhost:3100');\nawait context.close();`), info: `${method} launches ${browserName} with a persistent user data directory. Use it when browser profile state should survive across pages in that launched context.` };
  }
  if (method.includes('connect')) {
    const browserName = method.split('.')[0];
    return { ...base, title: `Connect with ${method}`, goal: 'Connect Playwright to an existing browser endpoint.', code: code(`const { ${browserName} } = require('playwright');\n\nconst browser = await ${method.replace('()', "('ws://127.0.0.1:9222')")};\nconsole.log(await browser.version());\nawait browser.close();`), info: `${method} attaches Playwright to an already running browser endpoint. Use it for remote browsers, browser servers, or Chromium debugging endpoints when supported.` };
  }
  if (method.startsWith('browser.')) {
    const name = method.replace('browser.', '').replace('()', '');
    const samples = {
      newPage: "const page = await browser.newPage();\nawait page.goto('http://localhost:3100');",
      contexts: "const contexts = browser.contexts();\nexpect(Array.isArray(contexts)).toBeTruthy();",
      version: "const version = browser.version();\nexpect(version.length).toBeGreaterThan(0);",
      close: "const browser = await chromium.launch();\nawait browser.close();",
      isConnected: "expect(browser.isConnected()).toBeTruthy();",
      browserType: "expect(browser.browserType().name()).toBe('chromium');",
      on: "browser.on('disconnected', () => console.log('browser closed'));",
      off: "const listener = () => {};\nbrowser.on('disconnected', listener);\nbrowser.off('disconnected', listener);",
      once: "browser.once('disconnected', () => console.log('closed once'));"
    };
    const info = {
      newPage: 'browser.newPage() creates a new page in a fresh default context. In Playwright Test, prefer the page fixture unless you need manual browser control.',
      contexts: 'browser.contexts() returns all open browser contexts for that browser. Use it to inspect manually created contexts or ensure cleanup.',
      version: 'browser.version() returns the browser version string. Use it for diagnostics, environment reporting, or browser-specific investigations.',
      close: 'browser.close() closes the browser process and all contexts/pages inside it. Use it when you manually launched a browser.',
      isConnected: 'browser.isConnected() tells whether Playwright is still connected to the browser. Use it around remote connections or disconnect handling.',
      browserType: 'browser.browserType() returns the BrowserType that created the browser. Use it when code needs to know chromium, firefox, or webkit.',
      on: 'browser.on() registers a browser-level event listener such as disconnected. Use it when an event may happen multiple times.',
      off: 'browser.off() removes a browser-level event listener registered with on(). Use it to prevent stale listeners in long-running scripts.',
      once: 'browser.once() handles a browser-level event one time and then removes the listener automatically. Use it for single disconnect or lifecycle events.'
    };
    return { ...base, code: samples[name] || base.code, info: info[name] || base.info };
  }
  if (method.startsWith('context.')) {
    const name = method.replace('context.', '').replace('()', '');
    const info = {
      newPage: 'context.newPage() opens a new page inside the existing isolated browser context. Use it when one test needs multiple tabs that share cookies and permissions.',
      pages: 'context.pages() returns the pages currently open in the context. Use it to inspect tabs created by popups or manual page creation.',
      backgroundPages: 'context.backgroundPages() returns Chromium extension background pages in the context. Use it mainly for extension testing.',
      serviceWorkers: 'context.serviceWorkers() returns service workers registered in the context. Use it when testing service worker lifecycle or background behavior.',
      waitForEvent: 'context.waitForEvent() waits for a one-time context event such as a new page or service worker. Start waiting before the action that triggers the event.',
      close: 'context.close() closes every page in that browser context and releases its isolated session state. Use it when you create extra contexts manually inside a test.',
      cookies: 'context.cookies() reads cookies visible to the browser context, optionally filtered by URL. It is useful for verifying login/session cookies without reading browser internals.',
      addCookies: 'context.addCookies() seeds cookies before a page loads. Use it to create authenticated or personalized state without clicking through the UI.',
      clearCookies: 'context.clearCookies() removes cookies from the context. Use it to verify logout, reset state, or isolate one scenario from the next.',
      grantPermissions: 'context.grantPermissions() allows browser permissions such as geolocation for pages in the context. Use it before testing permission-gated UI.',
      clearPermissions: 'context.clearPermissions() resets permissions that were granted earlier. Use it to verify denied or unavailable permission flows.',
      setDefaultTimeout: 'context.setDefaultTimeout() changes the default timeout for actions and assertions in this context. Use it to tune waits for a specific isolated scenario.',
      setDefaultNavigationTimeout: 'context.setDefaultNavigationTimeout() changes how long navigation operations may wait in this context. Use it for pages with intentionally slow navigations.',
      route: 'context.route() intercepts matching network requests for every page in the context. Use it for broad API mocking shared by multiple pages.',
      routeFromHAR: 'context.routeFromHAR() serves matching requests from a HAR file. Use it to replay captured network traffic while keeping tests deterministic.',
      unroute: 'context.unroute() removes a previously registered context route handler. Use it when only part of a test should be mocked.',
      unrouteAll: 'context.unrouteAll() removes all context-level route handlers. Use it to reset network interception before continuing with real requests.',
      setExtraHTTPHeaders: 'context.setExtraHTTPHeaders() adds headers to every request from pages in the context. Use it for auth tokens, tenant IDs, or test markers.',
      setOffline: 'context.setOffline() toggles network connectivity for the whole context. Use it to test offline and recovery states.',
      addInitScript: 'context.addInitScript() injects JavaScript before page scripts run. Use it to seed localStorage, mock browser APIs, or install test helpers early.',
      exposeBinding: 'context.exposeBinding() exposes a Node-side callback to page JavaScript with Playwright source metadata. Use it when the callback needs page/frame context.',
      exposeFunction: 'context.exposeFunction() exposes a plain Node-side function to page JavaScript. Use it for deterministic helpers such as clocks, IDs, or calculations.',
      clearCache: 'context.clearCache() clears the browser cache for the context. Use it when you need to prove a request is not satisfied by cached resources.',
      clock: 'context.clock provides Playwright clock control for time-dependent browser code. Use it to test timers, dates, and scheduled UI without real waiting.',
      request: 'context.request gives the context an APIRequestContext that shares relevant browser context options. Use it to call APIs alongside UI actions in the same scenario.',
      on: 'context.on() subscribes to browser-context events such as new pages, service workers, or console-like lifecycle events. Use it when the event may happen many times.',
      off: 'context.off() removes a context event listener that was registered with on(). Use it to avoid stale listeners after the part of the test that needed them.',
      once: 'context.once() waits for or handles a context event only one time. Use it for a single popup/page creation without manually cleaning up the listener.'
    };
    const samples = {
      newPage: "const page = await context.newPage();\nawait page.goto('/');",
      pages: "const pages = context.pages();\nexpect(Array.isArray(pages)).toBeTruthy();",
      backgroundPages: "const pages = context.backgroundPages();\nexpect(Array.isArray(pages)).toBeTruthy();",
      serviceWorkers: "const workers = context.serviceWorkers();\nexpect(Array.isArray(workers)).toBeTruthy();",
      waitForEvent: "const pagePromise = context.waitForEvent('page');\nawait context.newPage();\nawait pagePromise;",
      close: "const context = await browser.newContext();\nawait context.close();",
      cookies: "await context.addCookies([{ name: 'lab', value: '1', url: 'http://localhost:3100' }]);\nconst cookies = await context.cookies('http://localhost:3100');\nexpect(cookies.some(cookie => cookie.name === 'lab')).toBeTruthy();",
      addCookies: "await context.addCookies([{ name: 'lab', value: '1', url: 'http://localhost:3100' }]);\nawait page.goto('/#course/addcookies');\nconst cookies = await context.cookies();\nexpect(cookies.find(cookie => cookie.name === 'lab').value).toBe('1');",
      clearCookies: "await context.addCookies([{ name: 'lab', value: '1', url: 'http://localhost:3100' }]);\nawait context.clearCookies();\nconst cookies = await context.cookies();\nexpect(cookies.some(cookie => cookie.name === 'lab')).toBeFalsy();",
      grantPermissions: "await context.grantPermissions(['geolocation']);\nawait context.setGeolocation({ latitude: 12.97, longitude: 77.59 });\nawait page.getByRole('button', { name: 'Read location' }).click();\nawait expect(page.getByRole('status')).toContainText('12.97');",
      clearPermissions: "await context.grantPermissions(['geolocation']);\nawait context.clearPermissions();\nawait page.getByRole('button', { name: 'Read location' }).click();\nawait expect(page.getByRole('status')).toHaveText('Location unavailable');",
      setDefaultTimeout: "context.setDefaultTimeout(5000);\nawait expect(page.getByTestId('reference-method')).toBeVisible();",
      setDefaultNavigationTimeout: "context.setDefaultNavigationTimeout(10000);\nawait page.goto('/#course/setdefaultnavigationtimeout');",
      route: "await context.route('**/api/labs', route => route.fulfill({\n  status: 200,\n  contentType: 'application/json',\n  body: JSON.stringify({ labs: [{ id: 'ctx' }] })\n}));\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toHaveText('1 labs loaded');",
      routeFromHAR: "await context.routeFromHAR('fixtures/app.har', { notFound: 'fallback' });\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toContainText('labs loaded');",
      unroute: "const handler = route => route.fulfill({\n  status: 200,\n  contentType: 'application/json',\n  body: JSON.stringify({ labs: [] })\n});\nawait context.route('**/api/labs', handler);\nawait context.unroute('**/api/labs', handler);\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toContainText('labs loaded');",
      unrouteAll: "await context.route('**/api/labs', route => route.abort());\nawait context.unrouteAll();\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toContainText('labs loaded');",
      setExtraHTTPHeaders: "await context.setExtraHTTPHeaders({ 'x-lab': 'course' });",
      setOffline: "await context.setOffline(true);\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toHaveText('API request failed');\nawait context.setOffline(false);",
      addInitScript: "await context.addInitScript(() => localStorage.setItem('mode', 'course'));\nconst scriptPage = await context.newPage();\nawait scriptPage.goto('http://localhost:3100');\nexpect(await scriptPage.evaluate(() => localStorage.getItem('mode'))).toBe('course');",
      exposeBinding: "await context.exposeBinding('courseBinding', async ({ page }) => page.url());\nconst value = await page.evaluate(() => window.courseBinding());\nexpect(value).toContain('/#course/');",
      exposeFunction: "await context.exposeFunction('courseNow', () => 123);\nconst value = await page.evaluate(() => window.courseNow());\nexpect(value).toBe(123);",
      clearCache: "await context.clearCache();",
      clock: "await context.clock.install();\nawait context.clock.fastForward(1000);",
      request: "const response = await context.request.get('/api/health');\nexpect(response.ok()).toBeTruthy();",
      on: "context.on('page', page => console.log(page.url()));",
      off: "const listener = page => console.log(page.url());\ncontext.on('page', listener);\ncontext.off('page', listener);",
      once: "context.once('page', page => console.log(page.url()));"
    };
    const targets = {
      grantPermissions: '<div class="lesson-box"><button type="button" data-action="read-location">Read location</button><div role="status" id="courseLocationStatus">Location not requested</div></div>',
      clearPermissions: '<div class="lesson-box"><button type="button" data-action="read-location">Read location</button><div role="status" id="courseLocationStatus">Location not requested</div></div>',
      route: '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
      routeFromHAR: '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
      unroute: '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
      unrouteAll: '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
      setOffline: '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>'
    };
    return { ...base, target: targets[name] || base.target, code: samples[name] || base.code, info: info[name] || base.info };
  }
  if (method.startsWith('page.')) {
    return pageReference(base, method);
  }
  if (method.startsWith('locator.')) {
    return locatorReference(base, method);
  }
  if (method.startsWith('frameLocator.')) {
    const call = method.replace('frameLocator.', '');
    return { ...base, target: '<div class="lesson-box"><iframe title="Course approval frame" src="/embedded-frame"></iframe></div>', code: `const frame = page.frameLocator('iframe[title="Course approval frame"]');\nawait frame.${call};` };
  }
  if (method.startsWith('frame.')) {
    const call = method.replace('frame.', '');
    return { ...base, target: '<div class="lesson-box"><iframe title="Course approval frame" src="/embedded-frame"></iframe></div>', code: `const frame = page.frame({ url: /embedded-frame/ });\nawait frame.${call};` };
  }
  if (method.startsWith('expect(value).')) {
    return expectValueReference(base, method);
  }
  if (method.startsWith('expect(locator).')) {
    return { ...base, target: '<div class="lesson-box"><p data-testid="assertion-target">Assertion target</p></div>', code: `const target = page.getByTestId('assertion-target');\nawait ${method.replace('()', "('Assertion target')").replace('expect(locator)', 'expect(target)')};` };
  }
  if (method.startsWith('request.')) {
    return requestReference(base, method);
  }
  if (method.startsWith('response.')) {
    return responseReference(base, method);
  }
  if (method.startsWith('route.')) {
    return routeReference(base, method);
  }
  if (method.startsWith('dialog.')) {
    return { ...base, target: '<div class="lesson-box"><button type="button" data-action="course-alert">Open alert</button></div>', code: `page.once('dialog', async dialog => {\n  console.log(${method.replace('()', '()')});\n  await dialog.accept();\n});\nawait page.getByRole('button', { name: 'Open alert' }).click();` };
  }
  if (method.startsWith('download.')) {
    return { ...base, target: '<div class="lesson-box"><a href="/download/sample-report.csv">Download evidence CSV</a></div>', code: `const downloadPromise = page.waitForEvent('download');\nawait page.getByRole('link', { name: 'Download evidence CSV' }).click();\nconst download = await downloadPromise;\nconsole.log(await ${method.replace('download.', 'download.')});` };
  }
  if (method.startsWith('fileChooser.')) {
    return { ...base, target: '<div class="lesson-box"><input type="file" aria-label="Upload evidence"></div>', code: `const chooserPromise = page.waitForEvent('filechooser');\nawait page.getByLabel('Upload evidence').click();\nconst fileChooser = await chooserPromise;\nawait ${method === 'fileChooser.setFiles()' ? "fileChooser.setFiles('artifact.txt')" : method};` };
  }
  if (method.startsWith('consoleMessage.')) {
    return { ...base, target: '<div class="lesson-box"><button type="button" data-action="course-console">Emit console event</button></div>', code: `const messagePromise = page.waitForEvent('console');\nawait page.getByRole('button', { name: 'Emit console event' }).click();\nconst consoleMessage = await messagePromise;\nconsole.log(${method});` };
  }
  if (method.startsWith('worker.')) {
    return { ...base, code: "const worker = await page.waitForEvent('worker');\n// Then call the worker method you are practicing, for example:\n// await worker.evaluate(() => self.location.href);" };
  }
  if (method.startsWith('jsHandle.')) {
    return { ...base, code: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\n// Practice the selected JSHandle method here.\nawait jsHandle.dispose();" };
  }
  if (method.startsWith('elementHandle.')) {
    return {
      ...base,
      goal: `${method} is a legacy ElementHandle workflow. Practice it against a concrete DOM control, then compare it with the modern Locator equivalent.`,
      steps: ['Find the matching DOM element.', `Create an ElementHandle and call ${method}.`, 'Assert or inspect the result, then prefer Locator APIs in new tests.'],
      target: fallbackTarget({ method, group }),
      code: "const elementHandle = await page.getByRole('button', { name: 'Create workspace' }).elementHandle();\n// Practice the selected ElementHandle method here.\nawait elementHandle.dispose?.();"
    };
  }
  return base;
}

function pageReference(base, method) {
  const name = method.replace('page.', '').replace('()', '');
  if (name.startsWith('mouse.')) {
    return mouseReference(base, method);
  }
  if (name.startsWith('keyboard.')) {
    return keyboardReference(base, method);
  }
  if (name.startsWith('touchscreen.')) {
    return touchReference(base, method);
  }
  const samples = {
    click: "await page.click('text=Create workspace');\nawait expect(page.getByRole('status')).toHaveText('Workspace created');",
    dblclick: "await page.dblclick('#mousePad');\nawait expect(page.getByRole('status')).toHaveText('Mouse double click');",
    fill: "await page.fill('[aria-label=\"Command input\"]', 'deploy');\nawait expect(page.getByLabel('Command input')).toHaveValue('deploy');",
    type: "await page.type('[aria-label=\"Command input\"]', 'deploy');\nawait expect(page.getByLabel('Command input')).toHaveValue('deploy');",
    press: "await page.press('[aria-label=\"Command input\"]', 'Enter');\nawait expect(page.locator('#keyboardStatus')).toHaveText('Keyboard event: Enter');",
    check: "await page.check('[aria-label=\"Email alerts\"]');\nawait expect(page.getByLabel('Email alerts')).toBeChecked();",
    uncheck: "await page.check('[aria-label=\"Email alerts\"]');\nawait page.uncheck('[aria-label=\"Email alerts\"]');\nawait expect(page.getByLabel('Email alerts')).not.toBeChecked();",
    setChecked: "await page.setChecked('[aria-label=\"Email alerts\"]', true);\nawait expect(page.getByLabel('Email alerts')).toBeChecked();",
    selectOption: "await page.selectOption('#courseRegion', 'de');\nawait expect(page.locator('#courseRegion')).toHaveValue('de');",
    setInputFiles: "await page.setInputFiles('[aria-label=\"Upload evidence\"]', 'artifact.txt');\nawait expect(page.getByLabel('Upload evidence')).toHaveJSProperty('files.length', 1);",
    hover: "await page.hover('text=Hover details');\nawait expect(page.getByRole('status')).toHaveText('Hover received');",
    dragAndDrop: "await page.dragAndDrop('[data-testid=\"drag-source\"]', '[data-testid=\"drop-target\"]');",
    title: "const title = await page.title();\nexpect(title).toContain('Playwright');",
    url: "expect(page.url()).toContain('/#course/');",
    content: "const html = await page.content();\nexpect(html).toContain('Playwright');",
    viewportSize: "const size = page.viewportSize();\nexpect(size.width).toBeGreaterThan(0);",
    isClosed: "expect(page.isClosed()).toBeFalsy();",
    evaluate: "const title = await page.evaluate(() => document.title);\nexpect(title).toContain('Playwright');",
    evaluateHandle: "const handle = await page.evaluateHandle(() => document.body);\nawait handle.dispose();",
    addScriptTag: "await page.addScriptTag({ content: 'window.courseScriptLoaded = true;' });\nexpect(await page.evaluate(() => window.courseScriptLoaded)).toBeTruthy();",
    addStyleTag: "await page.addStyleTag({ content: 'body { outline: 0 solid transparent; }' });",
    exposeFunction: "await page.exposeFunction('courseSum', (a, b) => a + b);",
    exposeBinding: "await page.exposeBinding('courseUrl', ({ page }) => page.url());",
    waitForSelector: "await page.waitForSelector('[data-testid=\"reference-method\"]');",
    waitForFunction: "await page.waitForFunction(() => document.readyState === 'complete');",
    waitForRequest: "const requestPromise = page.waitForRequest(/api\\/labs/);",
    waitForTimeout: "await page.waitForTimeout(100); // use sparingly; prefer assertions",
    routeFromHAR: "await page.routeFromHAR('fixtures/app.har');",
    unroute: "const handler = route => route.continue();\nawait page.route('**/api/labs', handler);\nawait page.unroute('**/api/labs', handler);",
    unrouteAll: "await page.unrouteAll();",
    setExtraHTTPHeaders: "await page.setExtraHTTPHeaders({ 'x-lab': 'course' });",
    frame: "const frame = page.frame({ url: /embedded-frame/ });",
    frames: "const frames = page.frames();\nexpect(frames.length).toBeGreaterThan(0);",
    mainFrame: "const frame = page.mainFrame();\nexpect(frame.url()).toContain('localhost');",
    setViewportSize: "await page.setViewportSize({ width: 1280, height: 720 });",
    emulateMedia: "await page.emulateMedia({ colorScheme: 'dark' });",
    pause: "await page.pause(); // run headed or debug mode",
    pdf: "await page.pdf({ path: 'page.pdf' }); // Chromium only",
    video: "const video = page.video();\nif (video) console.log(await video.path());"
  };
  const info = {
    click: 'page.click() clicks an element selected by a selector string. It is an older page-level shortcut; prefer locator.click() for clearer, retryable tests.',
    dblclick: 'page.dblclick() double-clicks an element selected by a selector string. Use it for legacy selector practice, but prefer locator.dblclick() in new tests.',
    fill: 'page.fill() fills an input matched by a selector string. It is useful to understand older codebases, while locator.fill() is the modern style.',
    type: 'page.type() sends key-by-key text input to a selector. Use it when typing behavior matters; otherwise locator.fill() is usually faster and clearer.',
    press: 'page.press() focuses a selector and sends a keyboard key. Use it for shortcut or Enter-key flows when practicing older page-level APIs.',
    check: 'page.check() checks a checkbox or radio matched by a selector. Prefer locator.check() in new tests because the target stays explicit.',
    uncheck: 'page.uncheck() clears a checkbox matched by a selector. Use it to understand page-level form shortcuts and then compare it with locator.uncheck().',
    setChecked: 'page.setChecked() sets checkbox state directly through a selector. It is useful when the desired state matters more than the current state.',
    selectOption: 'page.selectOption() selects option values on a select element matched by a selector. Prefer locator.selectOption() for modern tests.',
    setInputFiles: 'page.setInputFiles() attaches files to a file input selected by a selector. Use it for upload flows, usually with a fixture or testInfo output file.',
    hover: 'page.hover() moves the pointer over a selector target. It is useful for legacy tests, while locator.hover() makes the element relationship clearer.',
    dragAndDrop: 'page.dragAndDrop() drags from one selector target to another. Use it for older selector-based drag flows; locator.dragTo() is the modern equivalent.',
    pdf: 'page.pdf() creates a PDF of the page in Chromium. Use it for print/export validation, and remember it is not available in every browser engine.',
    video: 'page.video() returns the video recorder for the page when video recording is enabled in the context. Use it to inspect or save video artifacts after a test.',
    title: 'page.title() reads document.title once. Use it for custom logic, while expect(page).toHaveTitle() is usually better for retrying assertions.',
    url: 'page.url() returns the current URL string immediately. Use it for custom comparisons, while expect(page).toHaveURL() gives auto-retry behavior.',
    content: 'page.content() returns the full serialized HTML document. Use it for debugging or broad HTML checks, not as a replacement for user-facing locators.',
    viewportSize: 'page.viewportSize() returns the current viewport dimensions or null when no viewport is set. Use it to verify responsive test setup.',
    isClosed: 'page.isClosed() tells whether the page has already been closed. Use it around popup or lifecycle flows before interacting with a page.',
    evaluate: 'page.evaluate() runs JavaScript in the browser page and returns a serializable value. Use it when you must inspect browser-only state that locators cannot expose.',
    evaluateHandle: 'page.evaluateHandle() runs JavaScript in the page and returns a JSHandle for non-serializable objects. Dispose handles when you are done with them.',
    addScriptTag: 'page.addScriptTag() injects a script into the current page. Use it to load helpers or set browser-side state after navigation.'
  };
  const deprecated = ['$', '$$', '$eval', '$$eval', 'innerText', 'textContent', 'innerHTML', 'inputValue', 'isVisible', 'isHidden', 'isEnabled', 'isDisabled', 'isChecked'];
  if (deprecated.includes(name)) {
    return { ...base, code: `// Older style API. Prefer locator methods when possible.\nconst result = await page.${name}('[data-testid="reference-method"]');\nconsole.log(result);`, info: info[name] || base.info };
  }
  const actionTargets = {
    click: '<div class="lesson-box"><button type="button" data-action="create-workspace">Create workspace</button><div role="status" id="courseRoleStatus">Waiting for workspace</div></div>',
    dblclick: mouseTarget(method),
    fill: keyboardTarget(method),
    type: keyboardTarget(method),
    press: keyboardTarget(method),
    check: '<div class="lesson-box"><label><input type="checkbox" aria-label="Email alerts"> Email alerts</label></div>',
    uncheck: '<div class="lesson-box"><label><input type="checkbox" aria-label="Email alerts"> Email alerts</label></div>',
    setChecked: '<div class="lesson-box"><label><input type="checkbox" aria-label="Email alerts"> Email alerts</label></div>',
    selectOption: '<div class="lesson-box"><label for="courseRegion">Region</label><select id="courseRegion"><option value="in">India</option><option value="de">Germany</option></select></div>',
    setInputFiles: '<div class="lesson-box"><input type="file" aria-label="Upload evidence"></div>',
    hover: '<div class="lesson-box"><button type="button" data-action="hover-details">Hover details</button><div role="status" id="courseActionStatus">No action yet</div></div>',
    dragAndDrop: '<div class="lesson-box"><div draggable="true" data-testid="drag-source">Drag source</div><div data-testid="drop-target" class="drop-zone">Drop target</div></div>'
  };
  return { ...base, target: actionTargets[name] || base.target, code: samples[name] || base.code, info: info[name] || base.info };
}

function mouseTarget(method) {
  return `<div class="lesson-box"><div id="mousePad" class="interaction-pad">${method}</div><div role="status" id="mouseStatus">Mouse idle</div></div>`;
}

function keyboardTarget(method) {
  return `<div class="lesson-box"><input id="keyboardInput" aria-label="Command input"><div role="status" id="keyboardStatus">Keyboard idle</div><p data-testid="reference-method">${method}</p></div>`;
}

function touchTarget(method) {
  return `<div class="lesson-box"><div id="touchPad" class="interaction-pad">${method}</div><div role="status" id="touchStatus">Touch idle</div></div>`;
}

function mouseReference(base, method) {
  const name = method.replace('page.mouse.', '').replace('()', '');
  const samples = {
    click: "const box = await page.locator('#mousePad').boundingBox();\nawait page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);\nawait expect(page.getByRole('status')).toContainText('Mouse click');",
    dblclick: "const box = await page.locator('#mousePad').boundingBox();\nawait page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);\nawait expect(page.getByRole('status')).toHaveText('Mouse double click');",
    move: "const box = await page.locator('#mousePad').boundingBox();\nawait page.mouse.move(box.x + 20, box.y + 20);\nawait page.mouse.down();\nawait page.mouse.move(box.x + 120, box.y + 80);\nawait page.mouse.up();\nawait expect(page.getByRole('status')).toContainText('Mouse');",
    down: "const box = await page.locator('#mousePad').boundingBox();\nawait page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);\nawait page.mouse.down();\nawait expect(page.getByRole('status')).toHaveText('Mouse down');\nawait page.mouse.up();",
    up: "const box = await page.locator('#mousePad').boundingBox();\nawait page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);\nawait page.mouse.down();\nawait page.mouse.up();\nawait expect(page.getByRole('status')).toHaveText('Mouse up');",
    wheel: "const box = await page.locator('#mousePad').boundingBox();\nawait page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);\nawait page.mouse.wheel(0, 120);\nawait expect(page.getByRole('status')).toContainText('Mouse wheel')"
  };
  return {
    ...base,
    title: `Practice ${method}`,
    goal: `Use ${method} against an actual mouse interaction pad and verify the UI event it causes.`,
    steps: ['Locate the interaction pad.', `Call ${method} with coordinates or after mouse movement.`, 'Assert the status text produced by the real mouse event.'],
    target: mouseTarget(method),
    code: samples[name] || base.code,
    info: `${method} drives the low-level mouse device. It is useful when locator.click() is too high-level or when you need exact coordinates, drag gestures, or wheel movement.`
  };
}

function keyboardReference(base, method) {
  const name = method.replace('page.keyboard.', '').replace('()', '');
  const samples = {
    type: "await page.getByLabel('Command input').focus();\nawait page.keyboard.type('deploy');\nawait expect(page.getByLabel('Command input')).toHaveValue('deploy');",
    press: "await page.getByLabel('Command input').focus();\nawait page.keyboard.press('Enter');\nawait expect(page.getByRole('status')).toHaveText('Keyboard event: Enter');",
    down: "await page.getByLabel('Command input').focus();\nawait page.keyboard.down('Shift');\nawait page.keyboard.press('KeyA');\nawait page.keyboard.up('Shift');",
    up: "await page.getByLabel('Command input').focus();\nawait page.keyboard.down('Shift');\nawait page.keyboard.up('Shift');",
    insertText: "await page.getByLabel('Command input').focus();\nawait page.keyboard.insertText('direct text');\nawait expect(page.getByLabel('Command input')).toHaveValue('direct text');"
  };
  return {
    ...base,
    title: `Practice ${method}`,
    goal: `Use ${method} against a real focused input and verify keyboard behavior.`,
    steps: ['Focus the input.', `Call ${method}.`, 'Assert the input value or keyboard status.'],
    target: keyboardTarget(method),
    code: samples[name] || base.code,
    info: `${method} operates the low-level keyboard. Use it for shortcuts, modifier keys, and text entry that must behave like real keyboard input.`
  };
}

function touchReference(base, method) {
  return {
    ...base,
    title: `Practice ${method}`,
    goal: `Use ${method} against a real touch target in a mobile-capable project.`,
    steps: ['Run with a mobile project or touch-enabled context.', 'Tap the touch target coordinates.', 'Assert the touch status changes.'],
    target: touchTarget(method),
    code: "const box = await page.locator('#touchPad').boundingBox();\nawait page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);\nawait expect(page.getByRole('status')).toHaveText('Touch tap received');",
    info: `${method} sends a touchscreen tap. It is most useful in mobile projects or contexts that support touch.`
  };
}

function locatorReference(base, method) {
  const name = method.replace('locator.', '').replace('()', '');
  const samples = {
    type: "await page.getByLabel('Command input').type('deploy');",
    uncheck: "await page.getByLabel('Email alerts').uncheck();",
    setChecked: "await page.getByLabel('Email alerts').setChecked(true);",
    tap: "await page.getByRole('button', { name: 'Create workspace' }).tap();",
    isVisible: "expect(await page.getByTestId('reference-method').isVisible()).toBeTruthy();",
    isHidden: "expect(await page.locator('#missing-target').isHidden()).toBeTruthy();",
    isEnabled: "expect(await page.getByRole('button').first().isEnabled()).toBeTruthy();",
    isDisabled: "expect(await page.locator('button:disabled').isDisabled()).toBeTruthy();",
    isEditable: "expect(await page.getByLabel('Command input').isEditable()).toBeTruthy();",
    isChecked: "expect(await page.getByLabel('Email alerts').isChecked()).toBeFalsy();",
    innerHTML: "const html = await page.getByTestId('reference-method').innerHTML();\nexpect(html).toContain('locator.innerHTML');",
    count: "const count = await page.locator('p').count();\nexpect(count).toBeGreaterThan(0);",
    first: "await expect(page.locator('p').first()).toBeVisible();",
    last: "await expect(page.locator('p').last()).toBeVisible();",
    and: "const button = page.getByRole('button').and(page.getByText('Create workspace'));",
    or: "const target = page.getByText('Primary').or(page.getByText('Fallback'));",
    locator: "await expect(page.locator('.lesson-box').locator('p')).toBeVisible();",
    waitFor: "await page.getByTestId('reference-method').waitFor({ state: 'visible' });",
    boundingBox: "const box = await page.getByTestId('reference-method').boundingBox();\nexpect(box).not.toBeNull();",
    evaluate: "const text = await page.getByTestId('reference-method').evaluate(el => el.textContent);",
    evaluateAll: "const texts = await page.locator('p').evaluateAll(nodes => nodes.map(node => node.textContent));",
    evaluateHandle: "const handle = await page.getByTestId('reference-method').evaluateHandle(el => el);",
    highlight: "await page.getByTestId('reference-method').highlight();",
    contentFrame: "const frame = await page.locator('iframe').contentFrame();"
  };
  return { ...base, target: '<div class="lesson-box"><label><input type="checkbox" aria-label="Email alerts"> Email alerts</label><input aria-label="Command input"><p data-testid="reference-method">' + method + '</p><button type="button">Create workspace</button></div>', code: samples[name] || base.code };
}

function expectValueReference(base, method) {
  const name = method.match(/\.([a-zA-Z]+)\(\)$/)?.[1];
  const samples = {
    toEqual: "expect({ plan: 'Pro' }).toEqual({ plan: 'Pro' });",
    toContainEqual: "expect([{ id: 1 }]).toContainEqual({ id: 1 });",
    toBeTruthy: "expect(true).toBeTruthy();",
    toBeFalsy: "expect(false).toBeFalsy();",
    toBeNull: "expect(null).toBeNull();",
    toBeUndefined: "expect(undefined).toBeUndefined();",
    toBeDefined: "expect('value').toBeDefined();",
    toBeGreaterThan: "expect(12).toBeGreaterThan(10);",
    toBeGreaterThanOrEqual: "expect(12).toBeGreaterThanOrEqual(12);",
    toBeLessThan: "expect(8).toBeLessThan(10);",
    toBeLessThanOrEqual: "expect(8).toBeLessThanOrEqual(8);",
    toMatch: "expect('Enterprise plan').toMatch(/Enterprise/);",
    toHaveLength: "expect(['auth', 'reports']).toHaveLength(2);",
    toHaveProperty: "expect({ plan: 'Pro' }).toHaveProperty('plan', 'Pro');",
    toThrow: "expect(() => { throw new Error('boom'); }).toThrow('boom');"
  };
  return { ...base, code: samples[name] || base.code };
}

function requestReference(base, method) {
  const verb = method.replace('request.', '').replace('()', '');
  const samples = {
    put: "const response = await request.put('/api/checkout', { data: { plan: 'Pro', amount: 24 } });",
    patch: "const response = await request.patch('/api/checkout', { data: { plan: 'Pro', amount: 24 } });",
    delete: "const response = await request.delete('/api/labs/example');",
    head: "const response = await request.head('/api/health');",
    fetch: "const response = await request.fetch('/api/health');",
    dispose: "await request.dispose();",
    storageState: "await request.storageState({ path: 'api-storage.json' });"
  };
  return { ...base, code: samples[verb] || base.code };
}

function responseReference(base, method) {
  const call = method.replace('response.', '');
  return { ...base, code: `const response = await request.get('/api/health');\nconst value = await response.${call};\nconsole.log(value);` };
}

function routeReference(base, method) {
  const name = method.replace('route.', '').replace('()', '');
  const samples = {
    fallback: "await page.route('**/api/labs', route => route.fallback());",
    fetch: "await page.route('**/api/labs', async route => {\n  const response = await route.fetch();\n  await route.fulfill({ response });\n});",
    request: "await page.route('**/api/labs', route => {\n  console.log(route.request().url());\n  return route.continue();\n});"
  };
  return { ...base, code: samples[name] || base.code };
}

window.PLAYWRIGHT_COURSE = [
  lesson(
    'Getting Started',
    'npx playwright test',
    'Run a Playwright test',
    'Learn the basic command used to execute this course.',
    ['Start the app with npm start.', 'Open a second terminal.', 'Run the Playwright test command and read the passed/failed output.'],
    '<div class="lesson-box"><p data-testid="run-status">Ready to run Playwright</p><p>This lesson is a terminal command lesson, not a browser API call.</p></div>',
    "npx playwright test\nnpx playwright test tests/00-course-pages.spec.js --project=chromium\nnpm test",
    'Beginner',
    'npx playwright test is the command-line entry point for running Playwright Test. Use it from the project root to execute specs, choose projects, and generate reports.'
  ),
  lesson(
    'Getting Started',
    'test()',
    'Create a test case',
    'Practice the smallest Playwright Test unit.',
    ['Create a named test.', 'Use the page fixture.', 'Assert one visible target.'],
    '<div class="lesson-box"><p data-testid="test-target">Single test target</p></div>',
    "test('single test', async ({ page }) => {\n  await page.goto('/#course/test');\n  await expect(page.getByTestId('test-target')).toBeVisible();\n});",
    'Beginner'
  ),
  lesson(
    'Getting Started',
    'test.describe()',
    'Group related tests',
    'Use describe blocks to organize tests by feature.',
    ['Group tests under one feature name.', 'Keep setup close to that group.', 'Run the file and inspect report grouping.'],
    '<div class="lesson-box"><h4>Grouped feature target</h4></div>',
    "test.describe('billing feature', () => {\n  test('loads target', async ({ page }) => {\n    await page.goto('/#course/describe');\n    await expect(page.getByRole('heading', { name: 'Group related tests' })).toBeVisible();\n  });\n});",
    'Beginner'
  ),
  lesson(
    'Getting Started',
    'test.beforeEach()',
    'Run setup before each test',
    'Use beforeEach for repeated navigation or state setup.',
    ['Move page.goto into beforeEach.', 'Keep each test focused on one assertion.', 'Avoid hiding important test intent.'],
    '<div class="lesson-box"><p data-testid="setup-target">Setup target loaded</p></div>',
    "test.beforeEach(async ({ page }) => {\n  await page.goto('/#course/beforeeach');\n});\n\ntest('uses shared setup', async ({ page }) => {\n  await expect(page.getByTestId('setup-target')).toBeVisible();\n});",
    'Beginner'
  ),
  lesson(
    'Getting Started',
    'test.step()',
    'Name important test steps',
    'Make reports easier to read by splitting a journey into named steps.',
    ['Create a step for opening the page.', 'Create a step for asserting the target.', 'Open the HTML report to see step names.'],
    '<div class="lesson-box"><p data-testid="step-target">Step target ready</p></div>',
    "await test.step('verify target', async () => {\n  await expect(page.getByTestId('step-target')).toBeVisible();\n});",
    'Beginner'
  ),

  lesson(
    'Locators',
    'page.getByRole()',
    'Find elements by ARIA role',
    'Practice the recommended locator for user-facing controls.',
    ['Find the button by role and accessible name.', 'Click it.', 'Assert the status role changes.'],
    '<div class="lesson-box"><button type="button" data-action="create-workspace">Create workspace</button><div role="status" id="courseRoleStatus">Waiting for workspace</div></div>',
    "await page.getByRole('button', { name: 'Create workspace' }).click();\nawait expect(page.getByRole('status')).toHaveText('Workspace created');",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.getByLabel()',
    'Find form fields by label',
    'Practice labels that mirror how users understand forms.',
    ['Fill the Work email field.', 'Assert the input value.', 'Notice the label is connected to the input.'],
    '<div class="lesson-box"><label for="workEmail">Work email</label><input id="workEmail" type="email"></div>',
    "await page.getByLabel('Work email').fill('qa@example.com');\nawait expect(page.getByLabel('Work email')).toHaveValue('qa@example.com');",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.getByPlaceholder()',
    'Find inputs by placeholder',
    'Use placeholder locators for search boxes and lightweight inputs.',
    ['Fill the search field.', 'Assert the value.', 'Prefer labels when a real label exists.'],
    '<div class="lesson-box"><input type="search" placeholder="Search customers"></div>',
    "await page.getByPlaceholder('Search customers').fill('Globex');\nawait expect(page.getByPlaceholder('Search customers')).toHaveValue('Globex');",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.getByText()',
    'Find visible text',
    'Use visible text for messages, labels, and content checks.',
    ['Locate the trial text.', 'Assert it is visible.', 'Try exact matching if needed.'],
    '<div class="lesson-box"><p>Trial expires in 14 days</p></div>',
    "await expect(page.getByText('Trial expires in 14 days')).toBeVisible();",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.getByAltText()',
    'Find images by alternative text',
    'Practice accessible image targeting.',
    ['Find the avatar image by alt text.', 'Assert it is visible.', 'Inspect the underlying img alt attribute.'],
    '<div class="lesson-box"><img class="avatar" src="/images/avatar.svg" alt="Avery Morgan profile avatar"></div>',
    "await expect(page.getByAltText('Avery Morgan profile avatar')).toBeVisible();",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.getByTitle()',
    'Find elements by title',
    'Practice title-based targeting for controls with title metadata.',
    ['Find the archive button by title.', 'Assert it is visible.', 'Prefer role/name when possible.'],
    '<div class="lesson-box"><button type="button" title="Archive customer">Archive</button></div>',
    "await expect(page.getByTitle('Archive customer')).toBeVisible();",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.getByTestId()',
    'Find stable automation hooks',
    'Use test IDs for elements that do not have a strong user-facing locator.',
    ['Find the billing total by test ID.', 'Assert text.', 'Use test IDs sparingly and deliberately.'],
    '<div class="lesson-box"><strong data-testid="billing-total">$480.00</strong></div>',
    "await expect(page.getByTestId('billing-total')).toHaveText('$480.00');",
    'Beginner'
  ),
  lesson(
    'Locators',
    'page.locator()',
    'Use CSS or XPath locators',
    'Practice locator for DOM-specific targets.',
    ['Count the list items.', 'Use a CSS selector.', 'Prefer user-facing locators first.'],
    '<ul class="lesson-box customer-list"><li>Acme</li><li>Globex</li><li>Initech</li></ul>',
    "await expect(page.locator('.customer-list li')).toHaveCount(3);",
    'Beginner'
  ),
  lesson(
    'Locators',
    'locator.filter()',
    'Filter repeated elements',
    'Practice narrowing a list by text or child locator.',
    ['Locate all customer rows.', 'Filter to the Enterprise row.', 'Assert the row attribute.'],
    '<ul class="lesson-box customer-list"><li data-tier="starter">Acme Starter</li><li data-tier="enterprise">Initech Enterprise</li></ul>',
    "const rows = page.locator('.customer-list li');\nawait expect(rows.filter({ hasText: 'Enterprise' })).toHaveAttribute('data-tier', 'enterprise');",
    'Beginner'
  ),
  lesson(
    'Locators',
    'locator.nth()',
    'Pick an element by position',
    'Practice positional targeting when order is the behavior under test.',
    ['Locate all rows.', 'Pick the second row.', 'Assert the text.'],
    '<ul class="lesson-box customer-list"><li>First row</li><li>Second row</li><li>Third row</li></ul>',
    "await expect(page.locator('.customer-list li').nth(1)).toHaveText('Second row');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.click()',
    'Click an element',
    'Practice clicking an actionable control.',
    ['Click the create button.', 'Let Playwright auto-wait for actionability.', 'Assert the status update.'],
    '<div class="lesson-box"><button type="button" data-action="create-workspace">Create workspace</button><div role="status" id="courseRoleStatus">Waiting for workspace</div></div>',
    "await page.getByRole('button', { name: 'Create workspace' }).click();\nawait expect(page.getByRole('status')).toHaveText('Workspace created');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.fill()',
    'Fill an input',
    'Practice replacing input text.',
    ['Fill the command input.', 'Assert the new value.', 'Use fill for text-like inputs.'],
    '<div class="lesson-box"><input aria-label="Command input"></div>',
    "await page.getByLabel('Command input').fill('deploy');\nawait expect(page.getByLabel('Command input')).toHaveValue('deploy');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.hover()',
    'Hover over a control',
    'Practice pointer hover behavior.',
    ['Hover the details button.', 'Assert the status text changes.', 'Use hover only when hover is meaningful behavior.'],
    '<div class="lesson-box"><button type="button" data-action="hover-details">Hover details</button><div role="status" id="courseActionStatus">No action yet</div></div>',
    "await page.getByRole('button', { name: 'Hover details' }).hover();\nawait expect(page.getByRole('status')).toHaveText('Hover received');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'page.keyboard.press()',
    'Press a keyboard key',
    'Practice keyboard interactions after focusing an input.',
    ['Focus the command input.', 'Press Enter.', 'Assert keydown status.'],
    '<div class="lesson-box"><input aria-label="Command input"><div role="status" id="courseActionStatus">No action yet</div></div>',
    "await page.getByLabel('Command input').focus();\nawait page.keyboard.press('Enter');\nawait expect(page.getByRole('status')).toHaveText('Key pressed: Enter');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.selectOption()',
    'Select an option',
    'Practice dropdown selection.',
    ['Select Germany.', 'Assert selected value.', 'Use labels for form controls.'],
    '<div class="lesson-box"><label for="courseRegion">Region</label><select id="courseRegion"><option value="in">India</option><option value="de">Germany</option></select></div>',
    "await page.getByLabel('Region').selectOption('de');\nawait expect(page.getByLabel('Region')).toHaveValue('de');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.check()',
    'Check a checkbox or radio',
    'Practice selecting checkboxes and radio buttons.',
    ['Check Email alerts.', 'Assert checked state.', 'Use uncheck for checkboxes when needed.'],
    '<div class="lesson-box"><label><input type="checkbox" aria-label="Email alerts"> Email alerts</label></div>',
    "await page.getByLabel('Email alerts').check();\nawait expect(page.getByLabel('Email alerts')).toBeChecked();",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.setInputFiles()',
    'Upload a file',
    'Practice attaching a file to a file input.',
    ['Create a small fixture file in test output.', 'Set it on the file input.', 'Assert one file is selected.'],
    '<div class="lesson-box"><input type="file" aria-label="Upload evidence"></div>',
    "const filePath = testInfo.outputPath('artifact.txt');\nawait fs.promises.writeFile(filePath, 'course upload artifact');\nawait page.getByLabel('Upload evidence').setInputFiles(filePath);\nawait expect(page.getByLabel('Upload evidence')).toHaveJSProperty('files.length', 1);",
    'Intermediate'
  ),

  lesson(
    'Frames',
    'page.frameLocator()',
    'Target iframe content',
    'Practice locating controls inside an iframe after you understand ordinary locators and actions.',
    ['Create a frame locator.', 'Find the approval button inside it.', 'Click the frame button.'],
    '<div class="lesson-box"><iframe title="Course approval frame" src="/embedded-frame"></iframe></div>',
    "const frame = page.frameLocator('iframe[title=\"Course approval frame\"]');\nawait frame.getByRole('button', { name: 'Approve embedded request' }).click();",
    'Intermediate',
    'page.frameLocator() scopes future locator calls into an iframe. Use it when the element you need is inside embedded frame content rather than the main page.'
  ),

  lesson(
    'Page Assertions',
    'expect(page).toHaveTitle()',
    'Assert the page title',
    'Practice checking document.title.',
    ['Open this lesson.', 'Assert the title includes this method.', 'Use regex when the title has suffixes.'],
    '<div class="lesson-box"><p data-testid="title-target">The app updates document.title for each lesson.</p></div>',
    "await page.goto('/#course/tohavetitle');\nawait expect(page).toHaveTitle(/Assert the page title/);",
    'Assertions'
  ),
  lesson(
    'Page Assertions',
    'expect(page).toHaveURL()',
    'Assert the current URL',
    'Practice checking navigation or hash state.',
    ['Open this lesson by hash.', 'Assert the URL includes the method slug.', 'Use regex for dynamic origins.'],
    '<div class="lesson-box"><p data-testid="url-target">URL assertion target</p></div>',
    "await page.goto('/#course/tohaveurl');\nawait expect(page).toHaveURL(/tohaveurl/);",
    'Assertions'
  ),

  lesson(
    'Locator Assertions',
    'expect(locator).toBeVisible()',
    'Assert visibility',
    'Practice checking that the user can see an element.',
    ['Assert the visible message.', 'Use this for UI content users must see.', 'Do not use it for hidden DOM nodes.'],
    '<div class="lesson-box"><p>Visible billing message</p></div>',
    "await expect(page.getByText('Visible billing message')).toBeVisible();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeHidden()',
    'Assert hidden state',
    'Practice checking an element is hidden.',
    ['Assert the hidden target is hidden.', 'Use this for elements intentionally not visible to users.', 'Pair with toBeVisible in a separate show/hide flow when needed.'],
    '<div class="lesson-box"><p id="hiddenTarget" hidden>Hidden message</p></div>',
    "await expect(page.getByText('Hidden message')).toBeHidden();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeEnabled()',
    'Assert enabled state',
    'Practice checking an enabled control.',
    ['Find the enabled button.', 'Assert it is enabled.', 'Use before clicking important controls.'],
    '<div class="lesson-box"><button id="enabledTarget" type="button">Enabled action</button></div>',
    "await expect(page.getByRole('button', { name: 'Enabled action' })).toBeEnabled();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeDisabled()',
    'Assert disabled state',
    'Practice checking a disabled control.',
    ['Find the disabled button.', 'Assert it is disabled.', 'Use for locked actions or invalid forms.'],
    '<div class="lesson-box"><button id="disabledTarget" type="button" disabled>Disabled action</button></div>',
    "await expect(page.getByRole('button', { name: 'Disabled action' })).toBeDisabled();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeEditable()',
    'Assert editable input state',
    'Practice checking text entry readiness.',
    ['Find the editable note.', 'Assert it is editable.', 'Then fill it.'],
    '<div class="lesson-box"><input aria-label="Editable note" value="Ready"></div>',
    "await expect(page.getByLabel('Editable note')).toBeEditable();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeChecked()',
    'Assert checked state',
    'Practice checking selected controls.',
    ['Check the approval checkbox.', 'Assert it is checked.', 'Use for checkboxes and radios.'],
    '<div class="lesson-box"><label><input type="checkbox" aria-label="Approve release"> Approve release</label></div>',
    "await page.getByLabel('Approve release').check();\nawait expect(page.getByLabel('Approve release')).toBeChecked();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeFocused()',
    'Assert focus',
    'Practice keyboard focus checks.',
    ['Focus the reviewer input.', 'Assert it is focused.', 'Use this for keyboard accessibility flows.'],
    '<div class="lesson-box"><input aria-label="Reviewer name"></div>',
    "await page.getByLabel('Reviewer name').focus();\nawait expect(page.getByLabel('Reviewer name')).toBeFocused();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveText()',
    'Assert exact text',
    'Practice exact text assertions.',
    ['Find invoice status.', 'Assert exact text.', 'Use arrays for multiple elements.'],
    '<div class="lesson-box"><p data-testid="invoice-status">Invoice paid</p></div>',
    "await expect(page.getByTestId('invoice-status')).toHaveText('Invoice paid');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toContainText()',
    'Assert partial text',
    'Practice substring text assertions.',
    ['Find the billing banner.', 'Assert it contains dynamic-friendly text.', 'Use regex when useful.'],
    '<div class="lesson-box"><p data-testid="billing-banner">Enterprise billing cycle renews in 14 days</p></div>',
    "await expect(page.getByTestId('billing-banner')).toContainText('renews in 14 days');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveValue()',
    'Assert input value',
    'Practice checking text input values.',
    ['Fill the workspace name.', 'Assert its value.', 'Use for input, textarea, and select values.'],
    '<div class="lesson-box"><input aria-label="Workspace name" value="Northstar"></div>',
    "await page.getByLabel('Workspace name').fill('Launch QA');\nawait expect(page.getByLabel('Workspace name')).toHaveValue('Launch QA');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveValues()',
    'Assert multi-select values',
    'Practice checking selected values in multi-select controls.',
    ['Select Auth and Reports.', 'Assert both selected values.', 'Use values, not visible labels.'],
    '<div class="lesson-box"><label for="moduleSelect">Modules</label><select id="moduleSelect" multiple><option value="auth">Auth</option><option value="billing">Billing</option><option value="reports">Reports</option></select></div>',
    "await page.getByLabel('Modules').selectOption(['auth', 'reports']);\nawait expect(page.getByLabel('Modules')).toHaveValues(['auth', 'reports']);",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveAttribute()',
    'Assert an attribute',
    'Practice checking DOM attributes.',
    ['Find the plan badge.', 'Assert data-plan.', 'Use this for stable semantic attributes.'],
    '<div class="lesson-box"><span id="planBadge" data-plan="enterprise">Enterprise active</span></div>',
    "await expect(page.locator('#planBadge')).toHaveAttribute('data-plan', 'enterprise');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveClass()',
    'Assert class names',
    'Practice class assertions when class is meaningful behavior.',
    ['Find the status pill.', 'Assert it has active class.', 'Prefer user-visible state when possible.'],
    '<div class="lesson-box"><span class="status-pill active">Enterprise active</span></div>',
    "await expect(page.locator('.status-pill')).toHaveClass(/active/);",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveCSS()',
    'Assert computed CSS',
    'Practice style assertions for meaningful visual state.',
    ['Find the green badge.', 'Assert computed color.', 'Avoid over-testing decorative CSS.'],
    '<div class="lesson-box"><span id="greenBadge" style="color: rgb(9, 107, 97)">Green status</span></div>',
    "await expect(page.locator('#greenBadge')).toHaveCSS('color', 'rgb(9, 107, 97)');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveId()',
    'Assert element ID',
    'Practice ID assertions for generated or contract-based IDs.',
    ['Find the badge.', 'Assert its ID.', 'Use sparingly.'],
    '<div class="lesson-box"><span id="planBadge">Enterprise active</span></div>',
    "await expect(page.locator('#planBadge')).toHaveId('planBadge');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveCount()',
    'Assert collection count',
    'Practice list count assertions.',
    ['Find queue list items.', 'Assert there are three.', 'Use for repeated UI.'],
    '<ul class="lesson-box"><li>Build</li><li>Test</li><li>Ship</li></ul>',
    "await expect(page.getByRole('listitem')).toHaveCount(3);",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeEmpty()',
    'Assert empty content',
    'Practice checking that a container is empty.',
    ['Click Empty target.', 'Assert the target is empty.', 'Use for cleared messages or containers.'],
    '<div class="lesson-box"><div id="emptyTarget">Clear me</div><button type="button" data-action="empty-target">Empty target</button></div>',
    "await page.getByRole('button', { name: 'Empty target' }).click();\nawait expect(page.locator('#emptyTarget')).toBeEmpty();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeAttached()',
    'Assert DOM attachment',
    'Practice checking that an element exists in the DOM.',
    ['Click Attach target.', 'Assert the new element is attached.', 'Use visible when user visibility matters.'],
    '<div class="lesson-box"><div id="attachmentHost"></div><button type="button" data-action="attach-target">Attach target</button></div>',
    "await page.getByRole('button', { name: 'Attach target' }).click();\nawait expect(page.getByTestId('attached-target')).toBeAttached();",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveAccessibleName()',
    'Assert accessible name',
    'Practice accessibility contract assertions.',
    ['Find the archive button.', 'Assert accessible name.', 'Pair with role locators.'],
    '<div class="lesson-box"><button type="button" aria-label="Archive customer">Archive</button></div>',
    "await expect(page.getByRole('button', { name: 'Archive customer' })).toHaveAccessibleName('Archive customer');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveAccessibleDescription()',
    'Assert accessible description',
    'Practice description assertions with aria-describedby.',
    ['Find the archive button.', 'Assert its description.', 'Use for helper text contracts.'],
    '<div class="lesson-box"><p id="archiveHelp">Moves customer to archive</p><button type="button" aria-label="Archive customer" aria-describedby="archiveHelp">Archive</button></div>',
    "await expect(page.getByRole('button', { name: 'Archive customer' })).toHaveAccessibleDescription('Moves customer to archive');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toHaveRole()',
    'Assert ARIA role',
    'Practice role assertions for accessibility behavior.',
    ['Find the status region.', 'Assert role is status.', 'Prefer role locators for finding.'],
    '<div class="lesson-box"><div role="status">System ready</div></div>',
    "await expect(page.getByRole('status')).toHaveRole('status');",
    'Assertions'
  ),
  lesson(
    'Locator Assertions',
    'expect(locator).toBeInViewport()',
    'Assert viewport visibility',
    'Practice checking that an element intersects the viewport.',
    ['Find the viewport card.', 'Assert it is in the viewport.', 'Use for lazy loading and scroll flows.'],
    '<div class="lesson-box visual-target"><p>Viewport card</p></div>',
    "await expect(page.locator('.visual-target')).toBeInViewport();",
    'Assertions'
  ),
  lesson(
    'Generic Assertions',
    'expect(value).toBe()',
    'Assert strict equality',
    'Practice exact primitive checks.',
    ['Read JSON from the target.', 'Assert exact plan name.', 'Use for non-DOM values.'],
    '<script type="application/json" id="genericData">{"plan":"Enterprise","seats":12,"features":["auth","reports"]}</script><div class="lesson-box"><p>Generic data target</p></div>',
    "const data = JSON.parse(await page.locator('#genericData').textContent());\nexpect(data.plan).toBe('Enterprise');",
    'Beginner'
  ),
  lesson(
    'Generic Assertions',
    'expect(value).toContain()',
    'Assert array or string containment',
    'Practice containment on plain JavaScript values.',
    ['Read features array.', 'Assert auth is present.', 'Use this outside locator assertions.'],
    '<script type="application/json" id="genericData">{"features":["auth","reports"]}</script><div class="lesson-box"><p>Generic contains target</p></div>',
    "const data = JSON.parse(await page.locator('#genericData').textContent());\nexpect(data.features).toContain('auth');",
    'Beginner'
  ),
  lesson(
    'Generic Assertions',
    'expect(value).toMatchObject()',
    'Assert object shape',
    'Practice partial object assertions.',
    ['Read JSON object.', 'Assert only important fields.', 'Avoid over-specifying irrelevant data.'],
    '<script type="application/json" id="genericData">{"plan":"Enterprise","seats":12}</script><div class="lesson-box"><p>Generic object target</p></div>',
    "const data = JSON.parse(await page.locator('#genericData').textContent());\nexpect(data).toMatchObject({ plan: 'Enterprise' });",
    'Beginner'
  ),
  lesson(
    'Generic Assertions',
    'expect.poll()',
    'Retry a custom assertion',
    'Practice polling any async value.',
    ['Read text through a function.', 'Poll until it equals ready.', 'Use when no locator assertion fits.'],
    '<div class="lesson-box"><p data-testid="eventual-status">ready</p></div>',
    "await expect.poll(async () => {\n  return await page.getByTestId('eventual-status').textContent();\n}).toBe('ready');",
    'Advanced'
  ),
  lesson(
    'Generic Assertions',
    'expect.soft()',
    'Continue after an assertion failure',
    'Practice soft assertions for collecting multiple failures.',
    ['Use soft for report checks.', 'Keep critical assertions hard.', 'Inspect the report output.'],
    '<div class="lesson-box"><p data-testid="soft-target">soft ready</p></div>',
    "await expect.soft(page.getByTestId('soft-target')).toHaveText('soft ready');",
    'Advanced'
  ),
  lesson(
    'Generic Assertions',
    'expect().toPass()',
    'Retry a block of expectations',
    'Practice retrying a custom assertion block.',
    ['Wrap expectations in a function.', 'Let Playwright retry the block.', 'Use for eventually consistent flows.'],
    '<div class="lesson-box"><p data-testid="pass-target">ready</p></div>',
    "await expect(async () => {\n  await expect(page.getByTestId('pass-target')).toHaveText('ready');\n}).toPass();",
    'Advanced'
  ),

  lesson(
    'Visual Assertions',
    'expect(locator).toHaveScreenshot()',
    'Assert element screenshot',
    'Practice visual comparison on stable UI after you understand locator and value assertions.',
    ['Find the stable visual target.', 'Call toHaveScreenshot.', 'Use only for stable layouts.'],
    '<div class="lesson-box visual-target"><strong>Stable visual target</strong><p>Screenshot practice card.</p></div>',
    "await expect(page.locator('.visual-target')).toHaveScreenshot('visual-target.png');",
    'Advanced'
  ),

  lesson(
    'Network and API',
    'request.get()',
    'Call an API endpoint',
    'Practice backend API testing without browser UI.',
    ['Call /api/labs.', 'Assert response is OK.', 'Validate JSON shape.'],
    '<div class="lesson-box"><p data-testid="api-contract">Endpoint: /api/labs</p></div>',
    "const response = await request.get('/api/labs');\nawait expect(response).toBeOK();",
    'Intermediate'
  ),
  lesson(
    'Network and API',
    'page.waitForResponse()',
    'Wait for a network response',
    'Practice creating the wait before triggering the request.',
    ['Create response promise.', 'Click Load course API.', 'Assert status text.'],
    '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
    "const responsePromise = page.waitForResponse(/\\/api\\/labs/);\nawait page.getByRole('button', { name: 'Load course API' }).click();\nexpect((await responsePromise).ok()).toBeTruthy();",
    'Intermediate'
  ),
  lesson(
    'Network and API',
    'page.route()',
    'Intercept browser requests',
    'Practice routing requests for mock or failure cases.',
    ['Register the route before navigation or action.', 'Fulfill with controlled JSON.', 'Assert mocked behavior.'],
    '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
    "await page.route('**/api/labs', route => route.fulfill({\n  status: 200,\n  contentType: 'application/json',\n  body: JSON.stringify({ labs: [], totalFeatures: 0 })\n}));\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toHaveText('0 labs loaded');",
    'Intermediate'
  ),

  lesson(
    'Browser Context',
    'browser.newContext()',
    'Create an isolated browser context',
    'Practice isolated sessions and permissions.',
    ['Create a new context.', 'Set geolocation permission.', 'Open a page in that context.'],
    '<div class="lesson-box"><button type="button" data-action="read-location">Read location</button><div role="status" id="courseLocationStatus">Location not requested</div></div>',
    "const context = await browser.newContext({\n  geolocation: { latitude: 13.0827, longitude: 80.2707 },\n  permissions: ['geolocation']\n});",
    'Intermediate'
  ),
  lesson(
    'Browser Context',
    'context.storageState()',
    'Save authenticated state',
    'Practice saving cookies and localStorage after login.',
    ['Open the login dialog.', 'Sign in.', 'Save storage state.'],
    '<div class="lesson-box"><button type="button" data-action="open-login">Open sign in</button><p>Use learner@playwrightlab.dev / playwright</p></div>',
    "await page.getByRole('button', { name: 'Open sign in' }).click();\nawait page.getByLabel('Email', { exact: true }).fill('learner@playwrightlab.dev');\nawait page.getByLabel('Password').fill('playwright');\nawait page.getByRole('button', { name: 'Continue' }).click();\nawait page.context().storageState({ path: 'playwright/.auth/user.json' });",
    'Intermediate'
  ),
  lesson(
    'Browser Events',
    'page.waitForEvent()',
    'Wait for browser events',
    'Practice event promises for popups, downloads, dialogs, and console logs.',
    ['Create the event promise first.', 'Trigger the event second.', 'Await the event third.'],
    '<div class="lesson-box"><button type="button" data-action="course-console">Emit console event</button></div>',
    "const consolePromise = page.waitForEvent('console');\nawait page.getByRole('button', { name: 'Emit console event' }).click();\nexpect((await consolePromise).text()).toContain('Course console event');",
    'Intermediate'
  ),
  lesson(
    'Browser Events',
    'page.on("pageerror")',
    'Capture page errors',
    'Practice frontend error detection.',
    ['Wait for pageerror.', 'Trigger the error.', 'Assert the error message.'],
    '<div class="lesson-box"><button type="button" data-action="course-page-error">Trigger page error</button></div>',
    "const errorPromise = page.waitForEvent('pageerror');\nawait page.getByRole('button', { name: 'Trigger page error' }).click();\nexpect((await errorPromise).message).toContain('Course page error');",
    'Intermediate'
  ),

  lesson(
    'Debug and Runtime',
    'test.use()',
    'Set test options',
    'Practice per-file or per-describe test options.',
    ['Set viewport or colorScheme.', 'Run the test.', 'Observe the environment change.'],
    '<div class="lesson-box"><p data-testid="use-target">test.use target</p></div>',
    "test.use({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });",
    'Intermediate'
  ),
  lesson(
    'Debug and Runtime',
    'test.setTimeout()',
    'Change test timeout',
    'Practice setting time limits intentionally.',
    ['Set a timeout for the test.', 'Keep waits meaningful.', 'Avoid masking slow product behavior.'],
    '<div class="lesson-box"><p data-testid="timeout-target">Timeout target</p></div>',
    "test.setTimeout(45_000);",
    'Intermediate'
  ),
  lesson(
    'Debug and Runtime',
    'test.info()',
    'Use test metadata',
    'Practice annotations and attachments.',
    ['Add an annotation.', 'Attach a note.', 'Open the HTML report.'],
    '<div class="lesson-box"><p data-testid="report-target">Report metadata target</p></div>',
    "test.info().annotations.push({ type: 'feature', description: 'course reports' });\nawait testInfo.attach('note', { body: 'debug note', contentType: 'text/plain' });",
    'Intermediate'
  ),
  lesson(
    'Debug and Runtime',
    'playwright test --ui',
    'Use UI mode',
    'Practice debugging tests interactively.',
    ['Run npm run test:ui.', 'Select a lesson test.', 'Inspect steps and locator actions.'],
    '<div class="lesson-box"><p data-testid="debug-target">Debug me with UI mode</p></div>',
    "npm run test:ui",
    'Advanced'
  ),
  lesson(
    'Debug and Runtime',
    'trace: on-first-retry',
    'Use Trace Viewer',
    'Practice trace-based debugging.',
    ['Keep trace enabled in config.', 'Run a failing test or retry.', 'Open the HTML report and inspect the trace.'],
    '<div class="lesson-box"><p data-testid="trace-target">Trace viewer target</p></div>',
    "use: { trace: 'on-first-retry' }",
    'Advanced'
  ),

  lesson(
    'Page Navigation',
    'page.goto()',
    'Navigate to a URL',
    'Practice opening a page directly.',
    ['Call page.goto with this lesson hash.', 'Assert the method badge is visible.', 'Use baseURL paths for app routes.'],
    '<div class="lesson-box"><p data-testid="goto-target">Navigation target loaded</p></div>',
    "await page.goto('/#course/goto');\nawait expect(page.getByTestId('goto-target')).toBeVisible();",
    'Beginner'
  ),
  lesson(
    'Page Navigation',
    'page.reload()',
    'Reload the current page',
    'Practice reloading and asserting the same state returns.',
    ['Open this lesson.', 'Reload the page.', 'Assert the target still appears.'],
    '<div class="lesson-box"><p data-testid="reload-target">Reload-safe target</p></div>',
    "await page.reload();\nawait expect(page.getByTestId('reload-target')).toBeVisible();",
    'Beginner'
  ),
  lesson(
    'Page Navigation',
    'page.goBack()',
    'Navigate backward',
    'Practice browser history navigation.',
    ['Navigate from one lesson to another.', 'Call goBack.', 'Assert the previous lesson URL.'],
    '<div class="lesson-box"><a href="#course/goforward">Go forward lesson</a></div>',
    "await page.goto('/#course/goback');\nawait page.getByRole('link', { name: 'Go forward lesson' }).click();\nawait page.goBack();\nawait expect(page).toHaveURL(/goback/);",
    'Intermediate'
  ),
  lesson(
    'Page Navigation',
    'page.goForward()',
    'Navigate forward',
    'Practice moving forward after going back.',
    ['Create browser history.', 'Call goBack.', 'Call goForward.', 'Assert current URL.'],
    '<div class="lesson-box"><p data-testid="forward-target">Forward navigation target</p></div>',
    "await page.goForward();\nawait expect(page).toHaveURL(/goforward/);",
    'Intermediate'
  ),
  lesson(
    'Page Navigation',
    'page.waitForURL()',
    'Wait for a URL change',
    'Practice waiting for client-side navigation.',
    ['Create waitForURL before clicking.', 'Click the lesson link.', 'Await the URL match.'],
    '<div class="lesson-box"><a href="#course/waitforurl-done">Navigate after wait</a></div>',
    "const urlPromise = page.waitForURL(/waitforurl-done/);\nawait page.getByRole('link', { name: 'Navigate after wait' }).click();\nawait urlPromise;",
    'Intermediate'
  ),
  lesson(
    'Page Navigation',
    'page.waitForLoadState()',
    'Wait for page load state',
    'Practice waiting for load, domcontentloaded, or networkidle when appropriate.',
    ['Navigate to the page.', 'Wait for domcontentloaded.', 'Assert visible target.'],
    '<div class="lesson-box"><p data-testid="load-state-target">Load state target</p></div>',
    "await page.goto('/#course/waitforloadstate');\nawait page.waitForLoadState('domcontentloaded');\nawait expect(page.getByTestId('load-state-target')).toBeVisible();",
    'Intermediate'
  ),

  lesson(
    'Actions',
    'locator.dblclick()',
    'Double-click an element',
    'Practice double-click behavior.',
    ['Double-click the target button.', 'Use this only for controls that require it.', 'Assert the target remains actionable.'],
    '<div class="lesson-box"><button type="button">Double-click target</button></div>',
    "await page.getByRole('button', { name: 'Double-click target' }).dblclick();",
    'Intermediate'
  ),
  lesson(
    'Actions',
    'locator.press()',
    'Press a key on a locator',
    'Practice key presses scoped to a focused element.',
    ['Fill the command input.', 'Press Control+A.', 'Press Backspace.', 'Assert the value is empty.'],
    '<div class="lesson-box"><input aria-label="Command input" value="deploy"></div>',
    "const input = page.getByLabel('Command input');\nawait input.press('Control+A');\nawait input.press('Backspace');\nawait expect(input).toHaveValue('');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.clear()',
    'Clear an input',
    'Practice clearing text-like fields.',
    ['Find the workspace input.', 'Clear it.', 'Assert the empty value.'],
    '<div class="lesson-box"><input aria-label="Workspace name" value="Northstar"></div>',
    "await page.getByLabel('Workspace name').clear();\nawait expect(page.getByLabel('Workspace name')).toHaveValue('');",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.focus()',
    'Focus an element',
    'Practice moving keyboard focus to a control.',
    ['Focus the reviewer input.', 'Assert it is focused.', 'Continue with keyboard actions.'],
    '<div class="lesson-box"><input aria-label="Reviewer name"></div>',
    "await page.getByLabel('Reviewer name').focus();\nawait expect(page.getByLabel('Reviewer name')).toBeFocused();",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.blur()',
    'Remove focus from an element',
    'Practice blur behavior.',
    ['Focus the input.', 'Blur it.', 'Assert it is no longer focused.'],
    '<div class="lesson-box"><input aria-label="Reviewer name"></div>',
    "const input = page.getByLabel('Reviewer name');\nawait input.focus();\nawait input.blur();\nawait expect(input).not.toBeFocused();",
    'Beginner'
  ),
  lesson(
    'Actions',
    'locator.dragTo()',
    'Drag one element to another',
    'Practice drag and drop interactions.',
    ['Drag the source item to the drop zone.', 'Use dragTo for pointer-based drag behavior.', 'Assert the action completes when app state supports it.'],
    '<div class="lesson-box"><div draggable="true" data-testid="drag-source">Drag source</div><div data-testid="drop-target" class="drop-zone">Drop target</div></div>',
    "await page.getByTestId('drag-source').dragTo(page.getByTestId('drop-target'));",
    'Intermediate'
  ),

  lesson(
    'Locator Read Methods',
    'locator.textContent()',
    'Read text content',
    'Practice reading text into JavaScript for custom assertions.',
    ['Read the status text.', 'Assert the returned value.', 'Prefer toHaveText for ordinary UI checks.'],
    '<div class="lesson-box"><p data-testid="read-text">Readable text</p></div>',
    "const text = await page.getByTestId('read-text').textContent();\nexpect(text).toBe('Readable text');",
    'Intermediate'
  ),
  lesson(
    'Locator Read Methods',
    'locator.innerText()',
    'Read rendered inner text',
    'Practice reading user-visible rendered text.',
    ['Read innerText.', 'Compare it with expected visible text.', 'Prefer assertions when possible.'],
    '<div class="lesson-box"><p data-testid="inner-text">Rendered text</p></div>',
    "const text = await page.getByTestId('inner-text').innerText();\nexpect(text).toBe('Rendered text');",
    'Intermediate'
  ),
  lesson(
    'Locator Read Methods',
    'locator.inputValue()',
    'Read an input value',
    'Practice reading current field values.',
    ['Read the input value.', 'Assert the JavaScript value.', 'Prefer toHaveValue for retrying checks.'],
    '<div class="lesson-box"><input aria-label="Workspace name" value="Northstar"></div>',
    "const value = await page.getByLabel('Workspace name').inputValue();\nexpect(value).toBe('Northstar');",
    'Intermediate'
  ),
  lesson(
    'Locator Read Methods',
    'locator.getAttribute()',
    'Read an attribute',
    'Practice reading DOM attributes.',
    ['Read the data-plan attribute.', 'Assert the returned string.', 'Prefer toHaveAttribute for retrying checks.'],
    '<div class="lesson-box"><span id="planBadge" data-plan="enterprise">Enterprise active</span></div>',
    "const plan = await page.locator('#planBadge').getAttribute('data-plan');\nexpect(plan).toBe('enterprise');",
    'Intermediate'
  ),

  lesson(
    'Screenshots and Media',
    'page.screenshot()',
    'Capture a page screenshot',
    'Practice full-page and viewport screenshots.',
    ['Call page.screenshot.', 'Attach or save the image in test output.', 'Use for debugging or artifacts.'],
    '<div class="lesson-box visual-target"><p>Page screenshot target</p></div>',
    "await page.screenshot({ fullPage: true });",
    'Intermediate'
  ),
  lesson(
    'Screenshots and Media',
    'locator.screenshot()',
    'Capture an element screenshot',
    'Practice capturing a single stable element.',
    ['Find the visual target.', 'Capture its screenshot.', 'Prefer locator screenshots for focused artifacts.'],
    '<div class="lesson-box visual-target"><p>Element screenshot target</p></div>',
    "await page.locator('.visual-target').screenshot();",
    'Intermediate'
  ),

  lesson(
    'Network and API',
    'request.post()',
    'Send POST requests',
    'Practice creating data through APIRequestContext.',
    ['Post to /api/checkout.', 'Assert response OK.', 'Validate returned status.'],
    '<div class="lesson-box"><p data-testid="post-target">POST endpoint: /api/checkout</p></div>',
    "const response = await request.post('/api/checkout', {\n  data: { plan: 'Pro', amount: 24 }\n});\nawait expect(response).toBeOK();",
    'Intermediate'
  ),
  lesson(
    'Network and API',
    'route.fulfill()',
    'Mock a response',
    'Practice fulfilling a routed request.',
    ['Register page.route.', 'Call route.fulfill.', 'Assert UI reads mocked response.'],
    '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
    "await page.route('**/api/labs', route => route.fulfill({\n  status: 200,\n  contentType: 'application/json',\n  body: JSON.stringify({ labs: [], totalFeatures: 0 })\n}));\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toHaveText('0 labs loaded');",
    'Intermediate'
  ),
  lesson(
    'Network and API',
    'route.abort()',
    'Simulate a network failure',
    'Practice aborting requests to test error paths.',
    ['Register a route.', 'Abort the matching request.', 'Assert the app handles failure state.'],
    '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
    "await page.route('**/api/labs', route => route.abort());\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toHaveText('API request failed');",
    'Advanced'
  ),
  lesson(
    'Network and API',
    'route.continue()',
    'Continue a routed request',
    'Practice observing or modifying a request before allowing it through.',
    ['Register page.route.', 'Inspect the request.', 'Continue it and assert the real response.'],
    '<div class="lesson-box"><button type="button" data-action="load-course-api">Load course API</button><div id="courseApiResult" role="status">No API loaded</div></div>',
    "await page.route('**/api/labs', route => route.continue());\nawait page.getByRole('button', { name: 'Load course API' }).click();\nawait expect(page.getByRole('status')).toContainText('labs loaded');",
    'Intermediate'
  ),

  ...referenceLessons('Test Runner / Control', [
    'test.describe.configure()',
    'test.beforeAll()',
    'test.afterAll()',
    'test.afterEach()',
    'test.only()',
    'test.skip()',
    'test.fixme()',
    'test.fail()',
    'test.slow()',
    'test.extend()'
  ], 'Intermediate'),

  ...referenceLessons('Browser Launch Methods', [
    'chromium.launch()',
    'firefox.launch()',
    'webkit.launch()',
    'chromium.launchPersistentContext()',
    'firefox.launchPersistentContext()',
    'webkit.launchPersistentContext()',
    'chromium.connect()',
    'chromium.connectOverCDP()'
  ], 'Advanced'),

  ...referenceLessons('Browser Object', [
    'browser.newPage()',
    'browser.contexts()',
    'browser.version()',
    'browser.close()',
    'browser.isConnected()',
    'browser.browserType()',
    'browser.on()',
    'browser.off()',
    'browser.once()'
  ], 'Advanced'),

  ...referenceLessons('Browser Context / Page Handling', [
    'context.newPage()',
    'context.pages()',
    'context.backgroundPages()',
    'context.serviceWorkers()',
    'context.waitForEvent()',
    'context.close()'
  ], 'Intermediate'),

  ...referenceLessons('Browser Context / Cookies and Storage', [
    'context.cookies()',
    'context.addCookies()',
    'context.clearCookies()'
  ], 'Intermediate'),

  ...referenceLessons('Browser Context / Permissions', [
    'context.grantPermissions()',
    'context.clearPermissions()'
  ], 'Intermediate'),

  ...referenceLessons('Browser Context / Timeouts', [
    'context.setDefaultTimeout()',
    'context.setDefaultNavigationTimeout()'
  ], 'Intermediate'),

  ...referenceLessons('Browser Context / Network', [
    'context.route()',
    'context.routeFromHAR()',
    'context.unroute()',
    'context.unrouteAll()',
    'context.setExtraHTTPHeaders()',
    'context.setOffline()'
  ], 'Advanced'),

  ...referenceLessons('Browser Context / Scripts and Bindings', [
    'context.addInitScript()',
    'context.exposeBinding()',
    'context.exposeFunction()'
  ], 'Advanced'),

  ...referenceLessons('Browser Context / Tracing and Other', [
    'context.tracing.start()',
    'context.tracing.stop()',
    'context.tracing.startChunk()',
    'context.tracing.stopChunk()',
    'context.clearCache()',
    'context.clock',
    'context.request',
    'context.on()',
    'context.off()',
    'context.once()'
  ], 'Advanced'),

  ...referenceLessons('Page Actions / Older Style', [
    'page.click()',
    'page.dblclick()',
    'page.fill()',
    'page.type()',
    'page.press()',
    'page.check()',
    'page.uncheck()',
    'page.setChecked()',
    'page.selectOption()',
    'page.setInputFiles()',
    'page.hover()',
    'page.dragAndDrop()'
  ], 'Reference'),

  ...referenceLessons('Page Keyboard', [
    'page.keyboard.type()',
    'page.keyboard.down()',
    'page.keyboard.up()',
    'page.keyboard.insertText()'
  ], 'Intermediate'),

  ...referenceLessons('Page Mouse and Touchscreen', [
    'page.mouse.click()',
    'page.mouse.dblclick()',
    'page.mouse.move()',
    'page.mouse.down()',
    'page.mouse.up()',
    'page.mouse.wheel()',
    'page.touchscreen.tap()'
  ], 'Intermediate'),

  ...referenceLessons('Page Screenshots / PDF / Video', [
    'page.pdf()',
    'page.video()'
  ], 'Advanced'),

  ...referenceLessons('Page Info', [
    'page.title()',
    'page.url()',
    'page.content()',
    'page.viewportSize()',
    'page.isClosed()'
  ], 'Intermediate'),

  ...referenceLessons('Page DOM / JavaScript Execution', [
    'page.evaluate()',
    'page.evaluateHandle()',
    'page.addScriptTag()',
    'page.addStyleTag()',
    'page.exposeFunction()',
    'page.exposeBinding()'
  ], 'Advanced'),

  ...referenceLessons('Page Waits', [
    'page.waitForSelector()',
    'page.waitForFunction()',
    'page.waitForEvent()',
    'page.waitForRequest()',
    'page.waitForTimeout()'
  ], 'Intermediate'),

  ...referenceLessons('Page Network', [
    'page.routeFromHAR()',
    'page.unroute()',
    'page.unrouteAll()',
    'page.setExtraHTTPHeaders()'
  ], 'Advanced'),

  ...referenceLessons('Page Frames', [
    'page.frame()',
    'page.frames()',
    'page.mainFrame()'
  ], 'Intermediate'),

  ...referenceLessons('Page Dialogs / Downloads / Popups', [
    "page.waitForEvent('dialog')",
    "page.waitForEvent('download')",
    "page.waitForEvent('popup')"
  ], 'Intermediate'),

  ...referenceLessons('Page Emulation and Debug', [
    'page.setViewportSize()',
    'page.emulateMedia()',
    'page.pause()'
  ], 'Intermediate'),

  ...referenceLessons('Page Deprecated / ElementHandle Entry Points', [
    'page.$()',
    'page.$$()',
    'page.$eval()',
    'page.$$eval()',
    'page.innerText()',
    'page.textContent()',
    'page.innerHTML()',
    'page.inputValue()',
    'page.isVisible()',
    'page.isHidden()',
    'page.isEnabled()',
    'page.isDisabled()',
    'page.isChecked()'
  ], 'Reference'),

  ...referenceLessons('Locator Actions', [
    'locator.type()',
    'locator.uncheck()',
    'locator.setChecked()',
    'locator.tap()'
  ], 'Beginner'),

  ...referenceLessons('Locator State', [
    'locator.isVisible()',
    'locator.isHidden()',
    'locator.isEnabled()',
    'locator.isDisabled()',
    'locator.isEditable()',
    'locator.isChecked()'
  ], 'Intermediate'),

  ...referenceLessons('Locator Text / Values', [
    'locator.innerHTML()'
  ], 'Intermediate'),

  ...referenceLessons('Locator Count / Position', [
    'locator.count()',
    'locator.first()',
    'locator.last()'
  ], 'Beginner'),

  ...referenceLessons('Locator Filtering and Composition', [
    'locator.and()',
    'locator.or()',
    'locator.locator()'
  ], 'Intermediate'),

  ...referenceLessons('Locator Waiting / Geometry / Evaluation', [
    'locator.waitFor()',
    'locator.boundingBox()',
    'locator.evaluate()',
    'locator.evaluateAll()',
    'locator.evaluateHandle()',
    'locator.highlight()',
    'locator.contentFrame()'
  ], 'Advanced'),

  ...referenceLessons('FrameLocator Methods', [
    'frameLocator.locator()',
    'frameLocator.getByRole()',
    'frameLocator.getByText()',
    'frameLocator.getByLabel()',
    'frameLocator.getByPlaceholder()',
    'frameLocator.getByTestId()',
    'frameLocator.first()',
    'frameLocator.last()',
    'frameLocator.nth()'
  ], 'Intermediate'),

  ...referenceLessons('Frame Methods', [
    'frame.goto()',
    'frame.locator()',
    'frame.getByRole()',
    'frame.getByText()',
    'frame.getByLabel()',
    'frame.getByPlaceholder()',
    'frame.getByTestId()',
    'frame.waitForURL()',
    'frame.waitForLoadState()',
    'frame.waitForSelector()',
    'frame.evaluate()',
    'frame.evaluateHandle()',
    'frame.content()',
    'frame.title()',
    'frame.url()',
    'frame.name()',
    'frame.parentFrame()',
    'frame.childFrames()',
    'frame.isDetached()'
  ], 'Intermediate'),

  ...referenceLessons('Generic Assertions / Jest Matchers', [
    'expect(value).toEqual()',
    'expect(value).toContainEqual()',
    'expect(value).toBeTruthy()',
    'expect(value).toBeFalsy()',
    'expect(value).toBeNull()',
    'expect(value).toBeUndefined()',
    'expect(value).toBeDefined()',
    'expect(value).toBeGreaterThan()',
    'expect(value).toBeGreaterThanOrEqual()',
    'expect(value).toBeLessThan()',
    'expect(value).toBeLessThanOrEqual()',
    'expect(value).toMatch()',
    'expect(value).toHaveLength()',
    'expect(value).toHaveProperty()',
    'expect(value).toThrow()'
  ], 'Assertions'),

  ...referenceLessons('Locator Assertions / Additional', [
    'expect(locator).toHaveJSProperty()'
  ], 'Assertions'),

  ...referenceLessons('Page Assertions / Visual', [
    'expect(page).toHaveScreenshot()'
  ], 'Advanced'),

  ...referenceLessons('API Request Methods', [
    'request.put()',
    'request.patch()',
    'request.delete()',
    'request.head()',
    'request.fetch()',
    'request.dispose()',
    'request.storageState()'
  ], 'Intermediate'),

  ...referenceLessons('API Response Methods', [
    'response.status()',
    'response.statusText()',
    'response.ok()',
    'response.headers()',
    'response.headersArray()',
    'response.body()',
    'response.text()',
    'response.json()',
    'response.url()',
    'response.dispose()'
  ], 'Intermediate'),

  ...referenceLessons('Route Methods', [
    'route.fallback()',
    'route.fetch()',
    'route.request()'
  ], 'Advanced'),

  ...referenceLessons('Network Request Methods', [
    'request.url()',
    'request.method()',
    'request.headers()',
    'request.postData()',
    'request.postDataJSON()',
    'request.resourceType()',
    'request.frame()',
    'request.isNavigationRequest()',
    'request.redirectedFrom()',
    'request.redirectedTo()',
    'request.failure()',
    'request.response()',
    'request.timing()',
    'request.sizes()'
  ], 'Advanced'),

  ...referenceLessons('Network Response Methods', [
    'response.url()',
    'response.status()',
    'response.statusText()',
    'response.ok()',
    'response.headers()',
    'response.headersArray()',
    'response.request()',
    'response.frame()',
    'response.finished()',
    'response.body()',
    'response.text()',
    'response.json()',
    'response.serverAddr()',
    'response.securityDetails()'
  ], 'Advanced'),

  ...referenceLessons('Dialog Methods', [
    'dialog.type()',
    'dialog.message()',
    'dialog.defaultValue()',
    'dialog.accept()',
    'dialog.dismiss()',
    'dialog.page()'
  ], 'Intermediate'),

  ...referenceLessons('Download Methods', [
    'download.path()',
    'download.saveAs()',
    'download.suggestedFilename()',
    'download.url()',
    'download.page()',
    'download.failure()',
    'download.cancel()',
    'download.delete()'
  ], 'Intermediate'),

  ...referenceLessons('FileChooser Methods', [
    'fileChooser.setFiles()',
    'fileChooser.element()',
    'fileChooser.isMultiple()',
    "page.waitForEvent('filechooser')"
  ], 'Intermediate'),

  ...referenceLessons('ConsoleMessage Methods', [
    'consoleMessage.type()',
    'consoleMessage.text()',
    'consoleMessage.args()',
    'consoleMessage.location()',
    'consoleMessage.page()'
  ], 'Intermediate'),

  ...referenceLessons('Worker Methods', [
    'worker.url()',
    'worker.evaluate()',
    'worker.evaluateHandle()',
    'worker.close()'
  ], 'Advanced'),

  ...referenceLessons('JSHandle Methods', [
    'jsHandle.evaluate()',
    'jsHandle.evaluateHandle()',
    'jsHandle.getProperty()',
    'jsHandle.getProperties()',
    'jsHandle.jsonValue()',
    'jsHandle.asElement()',
    'jsHandle.dispose()'
  ], 'Advanced'),

  ...referenceLessons('ElementHandle Methods', [
    'elementHandle.click()',
    'elementHandle.dblclick()',
    'elementHandle.fill()',
    'elementHandle.check()',
    'elementHandle.uncheck()',
    'elementHandle.selectOption()',
    'elementHandle.setInputFiles()',
    'elementHandle.hover()',
    'elementHandle.focus()',
    'elementHandle.press()',
    'elementHandle.screenshot()',
    'elementHandle.boundingBox()',
    'elementHandle.contentFrame()',
    'elementHandle.ownerFrame()',
    'elementHandle.waitForElementState()',
    'elementHandle.$()',
    'elementHandle.$$()',
    'elementHandle.$eval()',
    'elementHandle.$$eval()'
  ], 'Reference'),

  ...referenceLessons('Accessibility', [
    'page.accessibility.snapshot()'
  ], 'Advanced'),

  ...referenceLessons('Coverage / Chromium', [
    'page.coverage.startJSCoverage()',
    'page.coverage.stopJSCoverage()',
    'page.coverage.startCSSCoverage()',
    'page.coverage.stopCSSCoverage()'
  ], 'Advanced'),

  ...referenceLessons('Clock / Time Control', [
    'page.clock.install()',
    'page.clock.fastForward()',
    'page.clock.pauseAt()',
    'page.clock.resume()',
    'page.clock.runFor()',
    'page.clock.setFixedTime()',
    'page.clock.setSystemTime()'
  ], 'Advanced')
];

function hasGenericInfoText(info) {
  return !info
    || info.includes('The example shows the normal object')
    || info.includes('complete enough to paste')
    || info.includes('is practiced on this page');
}

function hasGenericTargetText(target) {
  return !target || target.includes('Use the code sample below with this course page');
}

function hasPlaceholderCode(code) {
  return !code
    || code.includes('Practice the selected')
    || code.includes('Then call')
    || code.includes('Replace the placeholder');
}

function fallbackMethodInfo(item) {
  const method = item.method;
  if (method.startsWith('frameLocator.')) {
    return `${method} works inside an iframe through a FrameLocator. Use it to keep frame targeting explicit while still using normal locator-style calls.`;
  }
  if (method.startsWith('frame.')) {
    return `${method} operates on a resolved Frame object. Use it when you already have the frame and need navigation, locators, evaluation, or frame metadata.`;
  }
  if (method.startsWith('expect(value).')) {
    return `${method} is a value assertion for JavaScript data, API payloads, or computed state. Use it when the thing under test is not a DOM locator.`;
  }
  if (method.startsWith('expect(locator).')) {
    return `${method} is a locator assertion with Playwright auto-retry behavior. Use it when the browser UI should eventually reach the expected state.`;
  }
  if (method.startsWith('expect(page).')) {
    return `${method} is a page-level assertion. Use it for page state such as URL, title, or full-page visual output.`;
  }
  if (method.startsWith('request.')) {
    return `${method} works with APIRequestContext request data. Use it to create, inspect, or dispose HTTP API calls outside the browser UI.`;
  }
  if (method.startsWith('response.')) {
    return `${method} reads data from an APIResponse or network Response. Use it to verify status, headers, body, and response metadata.`;
  }
  if (method.startsWith('route.')) {
    return `${method} controls a routed browser request. Use it while intercepting network traffic to mock, continue, inspect, or fetch responses.`;
  }
  if (method.startsWith('dialog.')) {
    return `${method} reads or controls a browser dialog. Use it inside a dialog event handler before accepting or dismissing the alert, confirm, or prompt.`;
  }
  if (method.startsWith('download.')) {
    return `${method} reads or controls a browser download. Use it after waiting for the download event triggered by a user action.`;
  }
  if (method.startsWith('fileChooser.')) {
    return `${method} works with the file chooser emitted by a file input. Use it when uploads are opened through a chooser flow.`;
  }
  if (method.startsWith('consoleMessage.')) {
    return `${method} reads browser console event details. Use it after waiting for or subscribing to the page console event.`;
  }
  if (method.startsWith('worker.')) {
    return `${method} works with a WebWorker created by the page. Use it after waiting for the worker event and then inspect or evaluate worker state.`;
  }
  if (method.startsWith('jsHandle.')) {
    return `${method} works with a JavaScript object handle from the browser process. Use it for non-serializable values and dispose handles when finished.`;
  }
  if (method.startsWith('elementHandle.')) {
    return `${method} is an ElementHandle API for a specific DOM element. Prefer Locator APIs for new tests, but use this to understand legacy handle workflows.`;
  }
  if (method.includes('coverage.')) {
    return `${method} is a Chromium coverage API. Use it to start or stop JavaScript/CSS coverage collection around a page flow.`;
  }
  if (method.includes('clock.')) {
    return `${method} controls browser time. Use it to test timers, dates, and scheduled UI behavior without real waiting.`;
  }
  if (method.includes('accessibility.')) {
    return `${method} captures the accessibility tree. Use it for diagnostics when validating how UI is exposed to assistive technologies.`;
  }
  if (method.startsWith('page.')) {
    return `${method} is a page-level API for ${item.group}. Use it when the operation belongs to the whole page rather than one specific locator.`;
  }
  if (method.startsWith('locator.')) {
    return `${method} works on a Locator and keeps Playwright auto-waiting tied to the target element. Use it for element-specific practice.`;
  }
  return `${method} belongs to ${item.group}. Use the focused target and code sample to practice its real Playwright call pattern.`;
}

function fallbackTarget(item) {
  return `<div class="lesson-box"><p data-testid="reference-method">${item.method}</p><p data-testid="practice-purpose">Practice ${item.method} in ${item.group} with the focused code sample for this lesson.</p><button type="button" data-action="create-workspace">Create workspace</button><div role="status" id="courseRoleStatus">Waiting for workspace</div><div id="mousePad" class="interaction-pad">${item.method}</div><input aria-label="Command input"><label><input type="checkbox" aria-label="Email alerts"> Email alerts</label><label for="courseRegion">Region</label><select id="courseRegion"><option value="in">India</option><option value="de">Germany</option></select><input type="file" aria-label="Upload evidence"><iframe title="Course approval frame" src="/embedded-frame"></iframe></div>`;
}

function fallbackCode(item) {
  const method = item.method;
  const call = method.replace(/^[^.]+\./, '').replace('()', '');
  if (method.startsWith('worker.')) {
    const samples = {
      url: "const workerPromise = page.waitForEvent('worker');\nawait page.evaluate(() => new Worker(URL.createObjectURL(new Blob(['self.postMessage(\"ready\")'], { type: 'text/javascript' }))));\nconst worker = await workerPromise;\nexpect(worker.url()).toContain('blob:');",
      evaluate: "const workerPromise = page.waitForEvent('worker');\nawait page.evaluate(() => new Worker(URL.createObjectURL(new Blob(['self.answer = 42'], { type: 'text/javascript' }))));\nconst worker = await workerPromise;\nexpect(await worker.evaluate(() => self.answer)).toBe(42);",
      evaluateHandle: "const workerPromise = page.waitForEvent('worker');\nawait page.evaluate(() => new Worker(URL.createObjectURL(new Blob(['self.answer = 42'], { type: 'text/javascript' }))));\nconst worker = await workerPromise;\nconst handle = await worker.evaluateHandle(() => self.answer);\nexpect(await handle.jsonValue()).toBe(42);",
      close: "const workerPromise = page.waitForEvent('worker');\nawait page.evaluate(() => new Worker(URL.createObjectURL(new Blob(['self.answer = 42'], { type: 'text/javascript' }))));\nconst worker = await workerPromise;\nawait worker.close();"
    };
    return samples[call] || item.code;
  }
  if (method.startsWith('jsHandle.')) {
    const samples = {
      evaluate: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\nconst plan = await jsHandle.evaluate(value => value.plan);\nexpect(plan).toBe('Enterprise');",
      evaluateHandle: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\nconst planHandle = await jsHandle.evaluateHandle(value => value.plan);\nexpect(await planHandle.jsonValue()).toBe('Enterprise');",
      getProperty: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\nconst property = await jsHandle.getProperty('plan');\nexpect(await property.jsonValue()).toBe('Enterprise');",
      getProperties: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\nconst properties = await jsHandle.getProperties();\nexpect(properties.has('plan')).toBeTruthy();",
      jsonValue: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\nexpect(await jsHandle.jsonValue()).toMatchObject({ plan: 'Enterprise' });",
      asElement: "const jsHandle = await page.evaluateHandle(() => document.body);\nexpect(jsHandle.asElement()).not.toBeNull();",
      dispose: "const jsHandle = await page.evaluateHandle(() => ({ plan: 'Enterprise' }));\nawait jsHandle.dispose();"
    };
    return samples[call] || item.code;
  }
  if (method.startsWith('elementHandle.')) {
    const samples = {
      click: "const elementHandle = await page.getByRole('button', { name: 'Create workspace' }).elementHandle();\nawait elementHandle.click();",
      dblclick: "const elementHandle = await page.locator('#mousePad').elementHandle();\nawait elementHandle.dblclick();",
      fill: "const elementHandle = await page.getByLabel('Command input').elementHandle();\nawait elementHandle.fill('deploy');",
      check: "const elementHandle = await page.getByLabel('Email alerts').elementHandle();\nawait elementHandle.check();",
      uncheck: "const elementHandle = await page.getByLabel('Email alerts').elementHandle();\nawait elementHandle.uncheck();",
      selectOption: "const elementHandle = await page.locator('#courseRegion').elementHandle();\nawait elementHandle.selectOption('de');",
      setInputFiles: "const elementHandle = await page.getByLabel('Upload evidence').elementHandle();\nawait elementHandle.setInputFiles('artifact.txt');",
      hover: "const elementHandle = await page.getByRole('button', { name: 'Create workspace' }).elementHandle();\nawait elementHandle.hover();",
      focus: "const elementHandle = await page.getByLabel('Command input').elementHandle();\nawait elementHandle.focus();",
      press: "const elementHandle = await page.getByLabel('Command input').elementHandle();\nawait elementHandle.press('Enter');",
      screenshot: "const elementHandle = await page.getByTestId('reference-method').elementHandle();\nawait elementHandle.screenshot();",
      boundingBox: "const elementHandle = await page.getByTestId('reference-method').elementHandle();\nexpect(await elementHandle.boundingBox()).not.toBeNull();",
      contentFrame: "const elementHandle = await page.locator('iframe').elementHandle();\nexpect(await elementHandle.contentFrame()).not.toBeNull();",
      ownerFrame: "const elementHandle = await page.getByTestId('reference-method').elementHandle();\nexpect(await elementHandle.ownerFrame()).not.toBeNull();",
      waitForElementState: "const elementHandle = await page.getByTestId('reference-method').elementHandle();\nawait elementHandle.waitForElementState('visible');",
      '$': "const elementHandle = await page.locator('.lesson-box').elementHandle();\nexpect(await elementHandle.$('[data-testid=\"reference-method\"]')).not.toBeNull();",
      '$$': "const elementHandle = await page.locator('.lesson-box').elementHandle();\nexpect((await elementHandle.$$('p')).length).toBeGreaterThan(0);",
      '$eval': "const elementHandle = await page.locator('.lesson-box').elementHandle();\nconst text = await elementHandle.$eval('[data-testid=\"reference-method\"]', el => el.textContent);\nexpect(text).toContain('elementHandle');",
      '$$eval': "const elementHandle = await page.locator('.lesson-box').elementHandle();\nconst count = await elementHandle.$$eval('p', nodes => nodes.length);\nexpect(count).toBeGreaterThan(0);"
    };
    return samples[call] || item.code;
  }
  return item.code;
}

const seenLessonIds = new Map();
window.PLAYWRIGHT_COURSE.forEach((item) => {
  if (hasGenericInfoText(item.info)) item.info = fallbackMethodInfo(item);
  if (hasGenericTargetText(item.target) || item.method.startsWith('elementHandle.')) item.target = fallbackTarget(item);
  if (hasPlaceholderCode(item.code)) item.code = fallbackCode(item);
  if (!item.id) {
    item.id = item.method.toLowerCase()
      .replace(/\$\$eval/g, 'double-dollar-eval')
      .replace(/\$eval/g, 'dollar-eval')
      .replace(/\$\$/g, 'double-dollar')
      .replace(/\$/g, 'dollar')
      .replace(/[()'"]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  const count = seenLessonIds.get(item.id) || 0;
  seenLessonIds.set(item.id, count + 1);
  if (count > 0) {
    const groupSlug = item.group.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    item.id = `${item.id}-${groupSlug}-${count + 1}`;
  }
});
