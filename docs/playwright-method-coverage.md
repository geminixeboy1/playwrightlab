# Playwright Method Coverage

This checklist has been reconciled with `playwright-report/list.txt`. Each listed method now appears in the app sidebar tree under a matching category.

Each method has a dedicated page:

```text
http://localhost:3100/#course/npx-playwright-test
```

## Included Groups From `list.txt`

- Playwright Test Runner
- Browser Launch Methods
- Browser Object
- Browser Context Methods
- Page Methods
- Locator Methods
- Frame and FrameLocator Methods
- Generic Assertions
- Locator Assertions
- Page Assertions
- API Testing Methods
- Route / Network Mocking
- Dialog Methods
- Download Methods
- FileChooser Methods
- ConsoleMessage Methods
- Worker Methods
- JSHandle Methods
- ElementHandle Methods
- Accessibility
- Coverage / Chromium
- Clock / Time Control

## Rich Practice Pages

These methods have full interactive practice targets:

- Getting Started: `npx playwright test`, `test()`, `test.describe()`, `test.beforeEach()`, `test.step()`
- Locators: `page.getByRole()`, `page.getByLabel()`, `page.getByPlaceholder()`, `page.getByText()`, `page.getByAltText()`, `page.getByTitle()`, `page.getByTestId()`, `page.locator()`, `locator.filter()`, `locator.nth()`, `page.frameLocator()`
- Actions: `locator.click()`, `locator.dblclick()`, `locator.fill()`, `locator.hover()`, `locator.press()`, `locator.clear()`, `locator.focus()`, `locator.blur()`, `locator.selectOption()`, `locator.check()`, `locator.setInputFiles()`, `locator.dragTo()`, `page.keyboard.press()`
- Page assertions: `expect(page).toHaveTitle()`, `expect(page).toHaveURL()`
- Locator assertions: `toBeVisible()`, `toBeHidden()`, `toBeEnabled()`, `toBeDisabled()`, `toBeEditable()`, `toBeChecked()`, `toBeFocused()`, `toHaveText()`, `toContainText()`, `toHaveValue()`, `toHaveValues()`, `toHaveAttribute()`, `toHaveClass()`, `toHaveCSS()`, `toHaveId()`, `toHaveCount()`, `toBeEmpty()`, `toBeAttached()`, `toHaveAccessibleName()`, `toHaveAccessibleDescription()`, `toHaveRole()`, `toBeInViewport()`
- Visual assertions: `expect(locator).toHaveScreenshot()`
- Generic assertions: `expect(value).toBe()`, `expect(value).toContain()`, `expect(value).toMatchObject()`, `expect.poll()`, `expect.soft()`, `expect().toPass()`
- Page navigation: `page.goto()`, `page.reload()`, `page.goBack()`, `page.goForward()`, `page.waitForURL()`, `page.waitForLoadState()`
- Locator read methods: `locator.textContent()`, `locator.innerText()`, `locator.inputValue()`, `locator.getAttribute()`
- Screenshots and media: `page.screenshot()`, `locator.screenshot()`
- Network and API: `request.get()`, `request.post()`, `page.waitForResponse()`, `page.route()`, `route.fulfill()`, `route.abort()`, `route.continue()`
- Browser context: `browser.newContext()`, `context.storageState()`
- Browser events: `page.waitForEvent()`, `page.on("pageerror")`
- Debug and runtime: `test.use()`, `test.setTimeout()`, `test.info()`, `playwright test --ui`, `trace: on-first-retry`

## Reference Pages

Less common, advanced, browser-launch, legacy, and low-level APIs from `list.txt` are included as categorized reference pages with hidden explanation and code skeletons. They are intentionally grouped by class/API surface so the sidebar stays learnable instead of becoming one flat list.
