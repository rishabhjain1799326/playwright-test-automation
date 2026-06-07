/**
 * Data-Driven Main Test File
 * Uses ElementActions, PageObjects, and test data for comprehensive testing
 */

import { test, expect } from '../src/fixtures/test-fixtures';
import { TEST_DATA, EDGE_CASE_DATA, NEGATIVE_TEST_DATA, TestUserData } from '../src/test-data/testData';
import { TEST_URLS } from '../src/constants/selectors';

// Main data-driven test - runs with all valid test data
test.describe('Data-Driven Form Submission Tests', () => {
  test.beforeEach(async ({ home }) => {
    await home.goto(TEST_URLS.baseURL);
  });

  TEST_DATA.forEach((testCase: TestUserData, index: number) => {
    test(`Submit form with valid data - Case ${index + 1}: ${testCase.description}`, async ({ home }) => {
      // Arrange
      const testData = {
        name: testCase.name,
        email: testCase.email,
        phone: testCase.phone,
        gender: testCase.gender as 'male' | 'female',
      };

      // Act
      await home.fillForm(testData);

      // Assert - Verify form was filled
      const actions = home.getActions();
      const filledName = await actions.getInputValue('input[name="name"]');
      expect(filledName).toBe(testCase.name);
    });
  });
});

// Edge case tests
test.describe('Edge Case Tests', () => {
  test.beforeEach(async ({ home }) => {
    await home.goto(TEST_URLS.baseURL);
  });

  EDGE_CASE_DATA.forEach((testCase: TestUserData, index: number) => {
    test(`Edge case - ${index + 1}: ${testCase.description}`, async ({ home }) => {
      const testData = {
        name: testCase.name,
        email: testCase.email,
        phone: testCase.phone,
        gender: testCase.gender as 'male' | 'female',
      };

      await home.fillForm(testData);
      const actions = home.getActions();
      const filledName = await actions.getInputValue('input[name="name"]');
      expect(filledName).toBe(testCase.name);
    });
  });
});

// Negative tests
test.describe('Negative Tests', () => {
  test.beforeEach(async ({ home }) => {
    await home.goto(TEST_URLS.baseURL);
  });

  NEGATIVE_TEST_DATA.forEach((testCase: TestUserData, index: number) => {
    test(`Negative case - ${index + 1}: ${testCase.description}`, async ({ home }) => {
      const testData = {
        name: testCase.name,
        email: testCase.email,
        phone: testCase.phone,
        gender: testCase.gender as 'male' | 'female',
      };

      await home.fillForm(testData);
      // These tests verify that invalid data can be entered (no validation blocking)
      const actions = home.getActions();
      const filledEmail = await actions.getInputValue('input[name="email"]');
      expect(filledEmail).toBe(testCase.email);
    });
  });
});

// Example: Individual element action tests
test.describe('Individual Element Actions', () => {
  test.beforeEach(async ({ home }) => {
    await home.goto(TEST_URLS.baseURL);
  });

  test('Test gender selection - Male', async ({ home }) => {
    const actions = home.getActions();
    await actions.selectGender('male');
    const isMaleChecked = await home.page.isChecked('input[type="radio"][value="male"]').catch(() => false);
    expect(isMaleChecked).toBeTruthy();
  });

  test('Test gender selection - Female', async ({ home }) => {
    const actions = home.getActions();
    await actions.selectGender('female');
    const isFemaleChecked = await home.page.isChecked('input[type="radio"][value="female"]').catch(() => false);
    expect(isFemaleChecked).toBeTruthy();
  });

  test('Test text input validation', async ({ home }) => {
    const actions = home.getActions();
    const testName = 'John Automation';
    await actions.fillName(testName);
    const inputValue = await actions.getInputValue('input[name="name"]');
    expect(inputValue).toBe(testName);
  });
});
