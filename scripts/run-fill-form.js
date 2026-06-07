const { chromium } = require('playwright');

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Try sensible selectors for the fields
  await page.locator('input[name="name"], input[name="Name"], input[id*="name"], input[placeholder*="Name"]').first().fill('Rishabh Jain').catch(() => {});
  await page.locator('input[name="email"], input[id*="email"], input[placeholder*="Email"]').first().fill('xyz@gmail.com').catch(() => {});
  await page.locator('input[name="phone"], input[id*="phone"], input[placeholder*="Phone"]').first().fill('9999999999').catch(() => {});

  // Try to select male radio
  await page.locator('input[type="radio"][value*="Male"], input[type="radio"][name*="gender"], input[type="radio"][id*="male"]').first().check().catch(() => {});

  // Keep browser open briefly so user can see the filled form
  await page.waitForTimeout(4000);
  await browser.close();
}

run().catch(err => {
  console.error('Error running script:', err);
  process.exit(1);
});
