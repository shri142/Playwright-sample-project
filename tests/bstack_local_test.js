// const { expect, test } = require('@playwright/test');
// const sleep = require('util').promisify(setTimeout)
// test('BStack local is working', async ({ page }) => {
//   await page.goto('http://bs-local.com:45454/');
//   const title = await page.title();
//   expect(title).toContain('BrowserStack Local');
// });
const { test, expect } = require('@playwright/test');
test('BstackDemo Permissions', async ({ browser, browserName }) => {
  // Create a new context and grant permissions
  const context = await browser.newContext();
  await context.grantPermissions(['geolocation', 'camera', 'microphone'], {
    origin: 'https://permission.site/'
  });
  const page = await context.newPage();
  try {
  
    await page.goto("https://permission.site/");
    // await page.click('#microphone');
    await page.pause(); // Optional: Remove for CI runs
    await page.click('#location');
    await page.waitForTimeout(20000);
    await page.pause();
    await page.waitForTimeout(20000);
  } catch (e) {
    console.error(':x: Test failed:', e);
    await page.evaluate(_ => {}, `browserstack_executor: ${JSON.stringify({
      action: 'setSessionStatus',
      arguments: { status: 'failed', reason: 'Test failed' }
    })}`);
  } finally {
    await context.close();
  }
});