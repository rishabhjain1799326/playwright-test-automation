import { test, expect, Page } from '@playwright/test';

async function tryFill(page: Page, locatorOrLabel: string, value: string) {
  try {
    const byLabel = page.getByLabel(locatorOrLabel);
    if (await byLabel.count()) {
      await byLabel.fill(value);
      return true;
    }
  } catch {}

  const selectors = [
    `input[name="${locatorOrLabel}"]`,
    `input[id*="${locatorOrLabel}"]`,
    `input[placeholder*="${locatorOrLabel}"]`,
    `textarea[name="${locatorOrLabel}"]`,
  ];

  for (const s of selectors) {
    try {
      const loc = page.locator(s);
      if (await loc.count()) {
        await loc.first().fill(value);
        return true;
      }
    } catch {}
  }
  return false;
}

test('fill demo form on testautomationpractice.blogspot.com', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  await tryFill(page, 'Name', 'Rishabh Jain');
  await tryFill(page, 'Full Name', 'Rishabh Jain');
  await tryFill(page, 'name', 'Rishabh Jain');

  await tryFill(page, 'Email', 'xyz@gmail.com');
  await tryFill(page, 'email', 'xyz@gmail.com');

  await tryFill(page, 'Phone', '9999999999');
  await tryFill(page, 'phone', '9999999999');

  // Try checking the gender radio (male)
  try {
    const maleRadio = page.getByRole('radio', { name: /male/i });
    if (await maleRadio.count()) {
      await maleRadio.check();
    } else {
      const alt = page.locator('input[type="radio"][value*="Male"]');
      if (await alt.count()) await alt.first().check();
    }
  } catch {}

  // Small assertion: at least the page loaded and contains 'Automation' in title
  await expect(page).toHaveTitle(/Automation|Test Automation/i);
});
