const { test, expect } = require('@playwright/test');

async function expectSpecificMethodInfo(page) {
  await page.getByRole('button', { name: 'Show method information' }).click();
  await expect(page.locator('#lessonInfo')).not.toContainText('The example shows the normal object you call it on');
  await expect(page.locator('#lessonInfo')).not.toContainText('complete enough to paste');
  await expect(page.locator('#lessonInfo')).not.toContainText('is practiced on this page');
}

async function expectExpectedResultPanel(page) {
  await expect(page.locator('#expectedResultPanel')).toBeHidden();
  await page.getByRole('button', { name: 'Expected Result' }).click();
  await expect(page.locator('#expectedResultPanel')).toBeVisible();
  await expect(page.locator('#lessonExpectedResult')).not.toBeEmpty();
}

test.describe('00 guided course pages', () => {
  test('lessons 1 through 10 have correct method pages and early code samples', async ({ page }) => {
    const firstTen = [
      ['npx-playwright-test', 'npx playwright test', 'Run a Playwright test'],
      ['test', 'test()', 'Create a test case'],
      ['describe', 'test.describe()', 'Group related tests'],
      ['beforeeach', 'test.beforeEach()', 'Run setup before each test'],
      ['step', 'test.step()', 'Name important test steps'],
      ['getbyrole', 'page.getByRole()', 'Find elements by ARIA role'],
      ['getbylabel', 'page.getByLabel()', 'Find form fields by label'],
      ['getbyplaceholder', 'page.getByPlaceholder()', 'Find inputs by placeholder'],
      ['getbytext', 'page.getByText()', 'Find visible text'],
      ['getbyalttext', 'page.getByAltText()', 'Find images by alternative text']
    ];

    for (const [slug, method, heading] of firstTen) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
    }

    await page.goto('/#course/describe');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("/#course/describe");
    await expect(page.locator('#lessonCode')).not.toContainText("test-describe");

    await page.goto('/#course/beforeeach');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("/#course/beforeeach");
    await expect(page.locator('#lessonCode')).not.toContainText("test-beforeeach");
  });

  test('lessons 11 through 20 have correct method pages, complexity, and code samples', async ({ page }) => {
    const lessons = [
      ['getbytitle', 'page.getByTitle()', 'Find elements by title', 'Beginner'],
      ['getbytestid', 'page.getByTestId()', 'Find stable automation hooks', 'Beginner'],
      ['locator', 'page.locator()', 'Use CSS or XPath locators', 'Beginner'],
      ['filter', 'locator.filter()', 'Filter repeated elements', 'Beginner'],
      ['nth', 'locator.nth()', 'Pick an element by position', 'Beginner'],
      ['click', 'locator.click()', 'Click an element', 'Beginner'],
      ['fill', 'locator.fill()', 'Fill an input', 'Beginner'],
      ['hover', 'locator.hover()', 'Hover over a control', 'Beginner'],
      ['keyboard-press', 'page.keyboard.press()', 'Press a keyboard key', 'Beginner'],
      ['selectoption', 'locator.selectOption()', 'Select an option', 'Beginner']
    ];

    for (const [slug, method, heading, level] of lessons) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
      await page.getByRole('button', { name: 'Show code' }).click();
      await expect(page.locator('#lessonCode')).toContainText(method.split('.').pop().replace('()', ''));
    }

    await page.goto('/#course/click');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("toHaveText('Workspace created')");

    await page.goto('/#course/keyboard-press');
    await page.getByLabel('Command input').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('Key pressed: Enter');
  });

  test('lessons 21 through 30 have correct method pages, complexity, and code samples', async ({ page }) => {
    const lessons = [
      ['check', 'locator.check()', 'Check a checkbox or radio', 'Beginner'],
      ['setinputfiles', 'locator.setInputFiles()', 'Upload a file', 'Intermediate'],
      ['framelocator', 'page.frameLocator()', 'Target iframe content', 'Intermediate'],
      ['tohavetitle', 'expect(page).toHaveTitle()', 'Assert the page title', 'Assertions'],
      ['tohaveurl', 'expect(page).toHaveURL()', 'Assert the current URL', 'Assertions'],
      ['tobevisible', 'expect(locator).toBeVisible()', 'Assert visibility', 'Assertions'],
      ['tobehidden', 'expect(locator).toBeHidden()', 'Assert hidden state', 'Assertions'],
      ['tobeenabled', 'expect(locator).toBeEnabled()', 'Assert enabled state', 'Assertions'],
      ['tobedisabled', 'expect(locator).toBeDisabled()', 'Assert disabled state', 'Assertions'],
      ['tobeeditable', 'expect(locator).toBeEditable()', 'Assert editable input state', 'Assertions']
    ];

    for (const [slug, method, heading, level] of lessons) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
    }

    await page.goto('/#course/setinputfiles');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("testInfo.outputPath('artifact.txt')");
    await expect(page.locator('#lessonCode')).toContainText('setInputFiles(filePath)');

    await page.goto('/#course/framelocator');
    const frame = page.frameLocator('iframe[title="Course approval frame"]');
    await expect(frame.getByRole('button', { name: 'Approve embedded request' })).toBeVisible();

    await page.goto('/#course/tohavetitle');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText('/#course/tohavetitle');
    await expect(page.locator('#lessonCode')).not.toContainText('expect-tohavetitle');

    await page.goto('/#course/tohaveurl');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText('/#course/tohaveurl');
    await expect(page.locator('#lessonCode')).not.toContainText('expect-tohaveurl');
  });

  test('lessons 31 through 50 have correct method pages, complexity, and code samples', async ({ page }) => {
    const lessons = [
      ['tobechecked', 'expect(locator).toBeChecked()', 'Assert checked state', 'Assertions'],
      ['tobefocused', 'expect(locator).toBeFocused()', 'Assert focus', 'Assertions'],
      ['tohavetext', 'expect(locator).toHaveText()', 'Assert exact text', 'Assertions'],
      ['tocontaintext', 'expect(locator).toContainText()', 'Assert partial text', 'Assertions'],
      ['tohavevalue', 'expect(locator).toHaveValue()', 'Assert input value', 'Assertions'],
      ['tohavevalues', 'expect(locator).toHaveValues()', 'Assert multi-select values', 'Assertions'],
      ['tohaveattribute', 'expect(locator).toHaveAttribute()', 'Assert an attribute', 'Assertions'],
      ['tohaveclass', 'expect(locator).toHaveClass()', 'Assert class names', 'Assertions'],
      ['tohavecss', 'expect(locator).toHaveCSS()', 'Assert computed CSS', 'Assertions'],
      ['tohaveid', 'expect(locator).toHaveId()', 'Assert element ID', 'Assertions'],
      ['tohavecount', 'expect(locator).toHaveCount()', 'Assert collection count', 'Assertions'],
      ['tobeempty', 'expect(locator).toBeEmpty()', 'Assert empty content', 'Assertions'],
      ['tobeattached', 'expect(locator).toBeAttached()', 'Assert DOM attachment', 'Assertions'],
      ['tohaveaccessiblename', 'expect(locator).toHaveAccessibleName()', 'Assert accessible name', 'Assertions'],
      ['tohaveaccessibledescription', 'expect(locator).toHaveAccessibleDescription()', 'Assert accessible description', 'Assertions'],
      ['tohaverole', 'expect(locator).toHaveRole()', 'Assert ARIA role', 'Assertions'],
      ['tobeinviewport', 'expect(locator).toBeInViewport()', 'Assert viewport visibility', 'Assertions'],
      ['tobe', 'expect(value).toBe()', 'Assert strict equality', 'Beginner'],
      ['tocontain', 'expect(value).toContain()', 'Assert array or string containment', 'Beginner'],
      ['tomatchobject', 'expect(value).toMatchObject()', 'Assert object shape', 'Beginner']
    ];

    for (const [slug, method, heading, level] of lessons) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
    }

    await page.goto('/#course/tohavevalues');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("selectOption(['auth', 'reports'])");
    await expect(page.locator('#lessonCode')).toContainText("toHaveValues(['auth', 'reports'])");

    await page.goto('/#course/tobeempty');
    await page.getByRole('button', { name: 'Empty target' }).click();
    await expect(page.locator('#emptyTarget')).toBeEmpty();

    await page.goto('/#course/tobeattached');
    await page.getByRole('button', { name: 'Attach target' }).click();
    await expect(page.getByTestId('attached-target')).toBeAttached();

    await page.goto('/#course/tobe');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("expect(data.plan).toBe('Enterprise')");
  });

  test('lessons 51 through 80 have correct method pages, complexity, and code samples', async ({ page }) => {
    const lessons = [
      ['expect-poll', 'expect.poll()', 'Retry a custom assertion', 'Advanced'],
      ['expect-soft', 'expect.soft()', 'Continue after an assertion failure', 'Advanced'],
      ['expect-topass', 'expect().toPass()', 'Retry a block of expectations', 'Advanced'],
      ['tohavescreenshot', 'expect(locator).toHaveScreenshot()', 'Assert element screenshot', 'Advanced'],
      ['get', 'request.get()', 'Call an API endpoint', 'Intermediate'],
      ['waitforresponse', 'page.waitForResponse()', 'Wait for a network response', 'Intermediate'],
      ['route', 'page.route()', 'Intercept browser requests', 'Intermediate'],
      ['newcontext', 'browser.newContext()', 'Create an isolated browser context', 'Intermediate'],
      ['storagestate', 'context.storageState()', 'Save authenticated state', 'Intermediate'],
      ['waitforevent', 'page.waitForEvent()', 'Wait for browser events', 'Intermediate'],
      ['onpageerror', 'page.on("pageerror")', 'Capture page errors', 'Intermediate'],
      ['use', 'test.use()', 'Set test options', 'Intermediate'],
      ['settimeout', 'test.setTimeout()', 'Change test timeout', 'Intermediate'],
      ['info', 'test.info()', 'Use test metadata', 'Intermediate'],
      ['playwright-test-ui', 'playwright test --ui', 'Use UI mode', 'Advanced'],
      ['trace-on-first-retry', 'trace: on-first-retry', 'Use Trace Viewer', 'Advanced'],
      ['goto', 'page.goto()', 'Navigate to a URL', 'Beginner'],
      ['reload', 'page.reload()', 'Reload the current page', 'Beginner'],
      ['goback', 'page.goBack()', 'Navigate backward', 'Intermediate'],
      ['goforward', 'page.goForward()', 'Navigate forward', 'Intermediate'],
      ['waitforurl', 'page.waitForURL()', 'Wait for a URL change', 'Intermediate'],
      ['waitforloadstate', 'page.waitForLoadState()', 'Wait for page load state', 'Intermediate'],
      ['dblclick', 'locator.dblclick()', 'Double-click an element', 'Intermediate'],
      ['press', 'locator.press()', 'Press a key on a locator', 'Beginner'],
      ['clear', 'locator.clear()', 'Clear an input', 'Beginner'],
      ['focus', 'locator.focus()', 'Focus an element', 'Beginner'],
      ['blur', 'locator.blur()', 'Remove focus from an element', 'Beginner'],
      ['dragto', 'locator.dragTo()', 'Drag one element to another', 'Intermediate'],
      ['textcontent', 'locator.textContent()', 'Read text content', 'Intermediate'],
      ['innertext', 'locator.innerText()', 'Read rendered inner text', 'Intermediate']
    ];

    for (const [slug, method, heading, level] of lessons) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
    }

    await page.goto('/#course/expect-poll');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText('return await page.getByTestId');

    await page.goto('/#course/route');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("body: JSON.stringify({ labs: [], totalFeatures: 0 })");
    await expect(page.locator('#lessonCode')).toContainText("toHaveText('0 labs loaded')");

    await page.goto('/#course/storagestate');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("learner@playwrightlab.dev");
    await expect(page.locator('#lessonCode')).toContainText("storageState({ path: 'playwright/.auth/user.json' })");

    await page.goto('/#course/waitforresponse');
    const responsePromise = page.waitForResponse((response) => response.url().includes('/api/labs'));
    await page.getByRole('button', { name: 'Load course API' }).click();
    expect((await responsePromise).ok()).toBeTruthy();
  });

  test('lessons 81 through 120 have correct method pages, complexity, and code samples', async ({ page }) => {
    const lessons = [
      ['inputvalue', 'locator.inputValue()', 'Read an input value', 'Intermediate'],
      ['getattribute', 'locator.getAttribute()', 'Read an attribute', 'Intermediate'],
      ['screenshot', 'page.screenshot()', 'Capture a page screenshot', 'Intermediate'],
      ['screenshot-screenshots-and-media-2', 'locator.screenshot()', 'Capture an element screenshot', 'Intermediate'],
      ['post', 'request.post()', 'Send POST requests', 'Intermediate'],
      ['fulfill', 'route.fulfill()', 'Mock a response', 'Intermediate'],
      ['abort', 'route.abort()', 'Simulate a network failure', 'Advanced'],
      ['continue', 'route.continue()', 'Continue a routed request', 'Intermediate'],
      ['describe-configure', 'test.describe.configure()', 'Configure a describe block', 'Intermediate'],
      ['beforeall', 'test.beforeAll()', 'Run setup once before all tests', 'Intermediate'],
      ['afterall', 'test.afterAll()', 'Run cleanup once after all tests', 'Intermediate'],
      ['aftereach', 'test.afterEach()', 'Run cleanup after each test', 'Intermediate'],
      ['only', 'test.only()', 'Run only one test while debugging', 'Intermediate'],
      ['skip', 'test.skip()', 'Skip a test intentionally', 'Intermediate'],
      ['fixme', 'test.fixme()', 'Mark known broken behavior', 'Intermediate'],
      ['fail', 'test.fail()', 'Declare expected failure', 'Intermediate'],
      ['slow', 'test.slow()', 'Mark a test as slow', 'Intermediate'],
      ['extend', 'test.extend()', 'Create custom fixtures', 'Intermediate'],
      ['chromium-launch', 'chromium.launch()', 'Launch with chromium.launch()', 'Advanced'],
      ['firefox-launch', 'firefox.launch()', 'Launch with firefox.launch()', 'Advanced'],
      ['webkit-launch', 'webkit.launch()', 'Launch with webkit.launch()', 'Advanced'],
      ['chromium-launchpersistentcontext', 'chromium.launchPersistentContext()', 'Launch persistent context with chromium.launchPersistentContext()', 'Advanced'],
      ['firefox-launchpersistentcontext', 'firefox.launchPersistentContext()', 'Launch persistent context with firefox.launchPersistentContext()', 'Advanced'],
      ['webkit-launchpersistentcontext', 'webkit.launchPersistentContext()', 'Launch persistent context with webkit.launchPersistentContext()', 'Advanced'],
      ['chromium-connect', 'chromium.connect()', 'Connect with chromium.connect()', 'Advanced'],
      ['chromium-connectovercdp', 'chromium.connectOverCDP()', 'Connect with chromium.connectOverCDP()', 'Advanced'],
      ['newpage', 'browser.newPage()', 'Practice browser.newPage()', 'Advanced'],
      ['contexts', 'browser.contexts()', 'Practice browser.contexts()', 'Advanced'],
      ['version', 'browser.version()', 'Practice browser.version()', 'Advanced'],
      ['close', 'browser.close()', 'Practice browser.close()', 'Advanced'],
      ['isconnected', 'browser.isConnected()', 'Practice browser.isConnected()', 'Advanced'],
      ['browsertype', 'browser.browserType()', 'Practice browser.browserType()', 'Advanced'],
      ['on', 'browser.on()', 'Practice browser.on()', 'Advanced'],
      ['off', 'browser.off()', 'Practice browser.off()', 'Advanced'],
      ['once', 'browser.once()', 'Practice browser.once()', 'Advanced'],
      ['newpage-browser-context-page-handling-2', 'context.newPage()', 'Practice context.newPage()', 'Intermediate'],
      ['pages', 'context.pages()', 'Practice context.pages()', 'Intermediate'],
      ['backgroundpages', 'context.backgroundPages()', 'Practice context.backgroundPages()', 'Intermediate'],
      ['serviceworkers', 'context.serviceWorkers()', 'Practice context.serviceWorkers()', 'Intermediate'],
      ['waitforevent-browser-context-page-handling-2', 'context.waitForEvent()', 'Practice context.waitForEvent()', 'Intermediate']
    ];

    for (const [slug, method, heading, level] of lessons) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
      await page.getByRole('button', { name: 'Show code' }).click();
      await expect(page.locator('#lessonCode')).not.toContainText('Replace the placeholder');
    }

    await page.goto('/#course/inputvalue');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("inputValue()");
    await expect(page.locator('#lessonCode')).toContainText("expect(value).toBe('Northstar')");

    await page.goto('/#course/fulfill');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText('route.fulfill');
    await expect(page.locator('#lessonCode')).toContainText("toHaveText('0 labs loaded')");

    await page.goto('/#course/abort');
    await page.route('**/api/labs', route => route.abort());
    await page.getByRole('button', { name: 'Load course API' }).click();
    await expect(page.getByRole('status')).toHaveText('API request failed');

    await page.goto('/#course/continue');
    await page.route('**/api/labs', route => route.continue());
    await page.getByRole('button', { name: 'Load course API' }).click();
    await expect(page.getByRole('status')).toContainText('labs loaded');

    await page.goto('/#course/chromium-launch');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("const { chromium } = require('playwright')");
  });

  test('lessons 121 through 180 have correct method pages, complexity, and code samples', async ({ page }) => {
    const lessons = [
      ['close-browser-context-page-handling-2', 'context.close()', 'Practice context.close()', 'Intermediate'],
      ['cookies', 'context.cookies()', 'Practice context.cookies()', 'Intermediate'],
      ['addcookies', 'context.addCookies()', 'Practice context.addCookies()', 'Intermediate'],
      ['clearcookies', 'context.clearCookies()', 'Practice context.clearCookies()', 'Intermediate'],
      ['grantpermissions', 'context.grantPermissions()', 'Practice context.grantPermissions()', 'Intermediate'],
      ['clearpermissions', 'context.clearPermissions()', 'Practice context.clearPermissions()', 'Intermediate'],
      ['setdefaulttimeout', 'context.setDefaultTimeout()', 'Practice context.setDefaultTimeout()', 'Intermediate'],
      ['setdefaultnavigationtimeout', 'context.setDefaultNavigationTimeout()', 'Practice context.setDefaultNavigationTimeout()', 'Intermediate'],
      ['route-browser-context-network-2', 'context.route()', 'Practice context.route()', 'Advanced'],
      ['routefromhar', 'context.routeFromHAR()', 'Practice context.routeFromHAR()', 'Advanced'],
      ['unroute', 'context.unroute()', 'Practice context.unroute()', 'Advanced'],
      ['unrouteall', 'context.unrouteAll()', 'Practice context.unrouteAll()', 'Advanced'],
      ['setextrahttpheaders', 'context.setExtraHTTPHeaders()', 'Practice context.setExtraHTTPHeaders()', 'Advanced'],
      ['setoffline', 'context.setOffline()', 'Practice context.setOffline()', 'Advanced'],
      ['addinitscript', 'context.addInitScript()', 'Practice context.addInitScript()', 'Advanced'],
      ['exposebinding', 'context.exposeBinding()', 'Practice context.exposeBinding()', 'Advanced'],
      ['exposefunction', 'context.exposeFunction()', 'Practice context.exposeFunction()', 'Advanced'],
      ['tracing-start', 'context.tracing.start()', 'Start tracing for a context', 'Advanced'],
      ['tracing-stop', 'context.tracing.stop()', 'Stop tracing and save a trace', 'Advanced'],
      ['tracing-startchunk', 'context.tracing.startChunk()', 'Start a trace chunk', 'Advanced'],
      ['tracing-stopchunk', 'context.tracing.stopChunk()', 'Stop a trace chunk', 'Advanced'],
      ['clearcache', 'context.clearCache()', 'Practice context.clearCache()', 'Advanced'],
      ['clock', 'context.clock', 'Practice context.clock', 'Advanced'],
      ['request', 'context.request', 'Practice context.request', 'Advanced'],
      ['on-browser-context-tracing-and-other-2', 'context.on()', 'Practice context.on()', 'Advanced'],
      ['off-browser-context-tracing-and-other-2', 'context.off()', 'Practice context.off()', 'Advanced'],
      ['once-browser-context-tracing-and-other-2', 'context.once()', 'Practice context.once()', 'Advanced'],
      ['click-page-actions-older-style-2', 'page.click()', 'Practice page.click()', 'Reference'],
      ['dblclick-page-actions-older-style-2', 'page.dblclick()', 'Practice page.dblclick()', 'Reference'],
      ['fill-page-actions-older-style-2', 'page.fill()', 'Practice page.fill()', 'Reference'],
      ['type', 'page.type()', 'Practice page.type()', 'Reference'],
      ['press-page-actions-older-style-2', 'page.press()', 'Practice page.press()', 'Reference'],
      ['check-page-actions-older-style-2', 'page.check()', 'Practice page.check()', 'Reference'],
      ['uncheck', 'page.uncheck()', 'Practice page.uncheck()', 'Reference'],
      ['setchecked', 'page.setChecked()', 'Practice page.setChecked()', 'Reference'],
      ['selectoption-page-actions-older-style-2', 'page.selectOption()', 'Practice page.selectOption()', 'Reference'],
      ['setinputfiles-page-actions-older-style-2', 'page.setInputFiles()', 'Practice page.setInputFiles()', 'Reference'],
      ['hover-page-actions-older-style-2', 'page.hover()', 'Practice page.hover()', 'Reference'],
      ['draganddrop', 'page.dragAndDrop()', 'Practice page.dragAndDrop()', 'Reference'],
      ['keyboard-type', 'page.keyboard.type()', 'Practice page.keyboard.type()', 'Intermediate'],
      ['keyboard-down', 'page.keyboard.down()', 'Practice page.keyboard.down()', 'Intermediate'],
      ['keyboard-up', 'page.keyboard.up()', 'Practice page.keyboard.up()', 'Intermediate'],
      ['keyboard-inserttext', 'page.keyboard.insertText()', 'Practice page.keyboard.insertText()', 'Intermediate'],
      ['mouse-click', 'page.mouse.click()', 'Practice page.mouse.click()', 'Intermediate'],
      ['mouse-dblclick', 'page.mouse.dblclick()', 'Practice page.mouse.dblclick()', 'Intermediate'],
      ['mouse-move', 'page.mouse.move()', 'Practice page.mouse.move()', 'Intermediate'],
      ['mouse-down', 'page.mouse.down()', 'Practice page.mouse.down()', 'Intermediate'],
      ['mouse-up', 'page.mouse.up()', 'Practice page.mouse.up()', 'Intermediate'],
      ['mouse-wheel', 'page.mouse.wheel()', 'Practice page.mouse.wheel()', 'Intermediate'],
      ['touchscreen-tap', 'page.touchscreen.tap()', 'Practice page.touchscreen.tap()', 'Intermediate'],
      ['pdf', 'page.pdf()', 'Practice page.pdf()', 'Advanced'],
      ['video', 'page.video()', 'Practice page.video()', 'Advanced'],
      ['title', 'page.title()', 'Practice page.title()', 'Intermediate'],
      ['url', 'page.url()', 'Practice page.url()', 'Intermediate'],
      ['content', 'page.content()', 'Practice page.content()', 'Intermediate'],
      ['viewportsize', 'page.viewportSize()', 'Practice page.viewportSize()', 'Intermediate'],
      ['isclosed', 'page.isClosed()', 'Practice page.isClosed()', 'Intermediate'],
      ['evaluate', 'page.evaluate()', 'Practice page.evaluate()', 'Advanced'],
      ['evaluatehandle', 'page.evaluateHandle()', 'Practice page.evaluateHandle()', 'Advanced'],
      ['addscripttag', 'page.addScriptTag()', 'Practice page.addScriptTag()', 'Advanced']
    ];

    for (const [slug, method, heading, level] of lessons) {
      await page.goto(`/#course/${slug}`);
      await expect(page.locator('#lessonMethod')).toHaveText(method);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
      await page.getByRole('button', { name: 'Show code' }).click();
      await expect(page.locator('#lessonCode')).not.toContainText('Replace the placeholder');
    }

    await page.goto('/#course/addcookies');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("context.addCookies");
    await expect(page.locator('#lessonCode')).toContainText("expect(cookies.find(cookie => cookie.name === 'lab').value).toBe('1')");

    await page.goto('/#course/route-browser-context-network-2');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("context.route('**/api/labs'");
    await expect(page.locator('#lessonCode')).toContainText("toHaveText('1 labs loaded')");

    await page.goto('/#course/setoffline');
    await page.context().setOffline(true);
    await page.getByRole('button', { name: 'Load course API' }).click();
    await expect(page.getByRole('status')).toHaveText('API request failed');
    await page.context().setOffline(false);

    await page.goto('/#course/press-page-actions-older-style-2');
    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText("page.press('[aria-label=\"Command input\"]', 'Enter')");
    await expect(page.locator('#lessonCode')).toContainText("locator('#keyboardStatus')");

    await page.goto('/#course/mouse-wheel');
    const box = await page.locator('#mousePad').boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, 120);
    await expect(page.getByRole('status')).toContainText('Mouse wheel');
  });

  test('lessons 181 through 396 have complete pages, targets, info, complexity, and code', async ({ page }) => {
    test.setTimeout(180000);
    await page.goto('/#course/npx-playwright-test');
    const lessons = await page.evaluate(() => window.PLAYWRIGHT_COURSE.slice(180).map((lesson, index) => ({
      number: index + 181,
      id: lesson.id,
      method: lesson.method,
      title: lesson.title,
      level: lesson.level,
      target: lesson.target,
      code: lesson.code,
      info: lesson.info,
      expectedResult: lesson.expectedResult
    })));

    expect(lessons).toHaveLength(216);

    for (const lesson of lessons) {
      expect(lesson.level, `${lesson.number} ${lesson.method} level`).toBeTruthy();
      expect(lesson.info, `${lesson.number} ${lesson.method} info`).toBeTruthy();
      expect(lesson.info).not.toContain('The example shows the normal object');
      expect(lesson.info).not.toContain('complete enough to paste');
      expect(lesson.info).not.toContain('is practiced on this page');
      expect(lesson.expectedResult, `${lesson.number} ${lesson.method} expected result`).toBeTruthy();
      expect(lesson.target).not.toContain('Use the code sample below with this course page');
      expect(lesson.code).not.toContain('Practice the selected');
      expect(lesson.code).not.toContain('Then call');
      expect(lesson.code).not.toContain('Replace the placeholder');

      await page.goto(`/#course/${lesson.id}`);
      await expect(page.locator('#lessonMethod')).toHaveText(lesson.method);
      await expect(page.getByRole('heading', { name: lesson.title })).toBeVisible();
      await expect(page.locator('#lessonLevel')).toHaveText(lesson.level);
      await expect(page.locator('#lessonTarget')).toBeVisible();
      await expectSpecificMethodInfo(page);
      await expectExpectedResultPanel(page);
      await page.getByRole('button', { name: 'Show code' }).click();
      await expect(page.locator('#lessonCode')).not.toContainText('Practice the selected');
      await expect(page.locator('#lessonCode')).not.toContainText('Then call');
      await expect(page.locator('#lessonCode')).not.toContainText('Replace the placeholder');
    }
  });

  test('elementHandle form methods expose targets that match their code samples', async ({ page }) => {
    await page.goto('/#course/npx-playwright-test');
    const lessons = [
      ['check', 'Email alerts'],
      ['uncheck', 'Email alerts'],
      ['fill', 'Command input'],
      ['press', 'Command input'],
      ['focus', 'Command input'],
      ['selectOption', 'Region'],
      ['setInputFiles', 'Upload evidence']
    ];

    for (const [name, accessibleName] of lessons) {
      const lesson = await page.evaluate((methodName) => {
        return window.PLAYWRIGHT_COURSE.find((item) => item.method === `elementHandle.${methodName}()`);
      }, name);

      await page.goto(`/#course/${lesson.id}`);
      await expect(page.locator('#lessonMethod')).toHaveText(`elementHandle.${name}()`);
      await expect(page.getByLabel(accessibleName)).toBeVisible();
      await page.getByRole('button', { name: 'Show code' }).click();
      await expect(page.locator('#lessonCode')).toContainText(accessibleName);
    }
  });

  test('renders one feature page at a time and moves from easy to harder topics', async ({ page }) => {
    await page.goto('/#course/npx-playwright-test');
    await expect(page.getByRole('heading', { name: 'Run a Playwright test' })).toBeVisible();
    await expect(page.getByText('Beginner')).toBeVisible();
    await expect(page.locator('#lessonCounter')).toHaveText(/1 \/ \d+/);

    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Create a test case' })).toBeVisible();
    await expect(page.locator('#lessonMethod')).toHaveText('test()');
  });

  test('role locator page exposes semantic HTML for getByRole practice', async ({ page }) => {
    await page.goto('/#course/getbyrole');
    await page.getByRole('button', { name: 'Create workspace' }).click();
    await expect(page.getByRole('status')).toHaveText('Workspace created');
    await expect(page.locator('#lessonMethod')).toHaveText('page.getByRole()');
  });

  test('form page exposes labels, selects, checks, radio buttons, and submit status', async ({ page }) => {
    await page.goto('/#course/selectoption');
    const target = page.locator('#lessonTarget');
    await target.getByLabel('Region').selectOption('de');
    await expect(target.getByLabel('Region')).toHaveValue('de');
  });

  test('page assertion lesson supports toHaveTitle and toHaveURL practice', async ({ page }) => {
    await page.goto('/#course/tohavetitle');
    await expect(page).toHaveTitle(/Assert the page title/);
    await expect(page).toHaveURL(/tohavetitle/);
    await expect(page.getByTestId('title-target')).toBeVisible();
  });

  test('assertion lessons expose targets for key sub-matchers', async ({ page }) => {
    await page.goto('/#course/tohavetext');
    await expect(page.getByTestId('invoice-status')).toHaveText('Invoice paid');

    await page.goto('/#course/tohaveattribute');
    const badge = page.locator('#planBadge');
    await expect(badge).toHaveAttribute('data-plan', 'enterprise');
  });

  test('network page exposes a target for response waiting and API mocking practice', async ({ page }) => {
    await page.goto('/#course/waitforresponse');
    const responsePromise = page.waitForResponse((response) => response.url().includes('/api/labs'));
    await page.getByRole('button', { name: 'Load course API' }).click();
    expect((await responsePromise).ok()).toBeTruthy();
    await expect(page.getByRole('status')).toContainText('labs loaded');
  });

  test('keeps method info and code hidden until requested', async ({ page }) => {
    await page.goto('/#course/getbyrole');
    await expect(page.locator('#methodInfoPanel')).toBeHidden();
    await expect(page.locator('#codePanel')).toBeHidden();

    await page.getByRole('button', { name: 'Show method information' }).click();
    await expect(page.locator('#methodInfoPanel')).toBeVisible();
    await expect(page.locator('#lessonInfo')).toContainText('page.getByRole()');

    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#codePanel')).toBeVisible();
    await expect(page.locator('#lessonCode')).toContainText('getByRole');
  });

  test('mouse method pages provide a real interaction target', async ({ page }) => {
    await page.goto('/#course/mouse-down');
    await expect(page.locator('#lessonMethod')).toHaveText('page.mouse.down()');
    const box = await page.locator('#mousePad').boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await expect(page.getByRole('status')).toHaveText('Mouse down');
    await page.mouse.up();

    await page.getByRole('button', { name: 'Show code' }).click();
    await expect(page.locator('#lessonCode')).toContainText('page.mouse.down()');
  });

  test('method search filters the sidebar as text is typed', async ({ page }) => {
    await page.goto('/#course/npx-playwright-test');
    await page.getByLabel('Search methods').fill('mouse.down');
    await expect(page.locator('#courseNav')).toContainText('page.mouse.down()');
    await expect(page.locator('#courseNav')).not.toContainText('page.getByRole()');

    await page.getByLabel('Search methods').fill('zzzz-no-method');
    await expect(page.locator('#courseNav')).toContainText('No methods found');
  });
});
