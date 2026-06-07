import { test as base, expect, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

type Fixtures = {
  home: HomePage;
  baseURL: string;
  authToken?: string;
};

export const test = base.extend<Fixtures>({
  baseURL: async ({}, use) => {
    await use(process.env.BASE_URL || 'https://testautomationpractice.blogspot.com/');
  },

  home: async ({ page }, use) => {
    const home = new HomePage(page);
    await use(home);
  },

  authToken: async ({}, use) => {
    // Placeholder: implement token retrieval if your app supports auth
    await use(undefined);
  }
});

export { expect };
