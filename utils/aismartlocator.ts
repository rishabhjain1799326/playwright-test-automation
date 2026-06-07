import { Page } from '@playwright/test';
import { healSelector } from './aiselfhealing';

export async function smartClick(page: Page, selector: string) {
  try {
    await page.locator(selector).click();
  } catch (error) {
    console.log("Original selector failed:", selector);

    // Get page HTML
    const html = await page.content();

    // Ask AI for new selector
    const newSelector = await healSelector(html, selector);

    console.log("🤖 AI Suggested Selector:", newSelector);

    if (!newSelector) {
      throw new Error("AI could not heal selector");
    }

    // Retry with new selector
    await page.locator(newSelector).click();
  }
}