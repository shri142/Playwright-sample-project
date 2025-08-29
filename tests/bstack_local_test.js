// const { expect, test } = require('@playwright/test');
// const sleep = require('util').promisify(setTimeout)
// test('BStack local is working', async ({ page }) => {
//   await page.goto('http://bs-local.com:45454/');
//   const title = await page.title();
//   expect(title).toContain('BrowserStack Local');
// });
const { test, expect } = require('@playwright/test');
test('verify Basic Authentication', async ({ }) => {
  // const browser = await launch({ headless: false });
  await page.waitForTimeout(20000);
  // Provide the credentials in the browser context itself
  const context = await browser.newContext({
      httpCredentials: {
          username: 'authorized',
          password: 'password001'
      }
  });

  const page = await context.newPage();
  await page.waitForTimeout(20000);
  await page.goto('https://the-internet.herokuapp.com/basic_auth');
  await page.waitForTimeout(20000);
  // Your test assertions or further actions go here

  await browser.close();
});
