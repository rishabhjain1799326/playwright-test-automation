/**
 * Web Element Actions
 * Provides reusable functions for interacting with web elements
 * Used in data-driven tests
 */

import { Page, Locator } from '@playwright/test';
import { SELECTORS } from '../constants/selectors';

export class ElementActions {
  constructor(private page: Page) {}

  // Text input actions
  async fillInput(selector: string, value: string) {
    await this.page.fill(selector, value);
  }

  async fillName(name: string) {
    await this.fillInput(SELECTORS.nameInput, name);
  }

  async fillEmail(email: string) {
    await this.fillInput(SELECTORS.emailInput, email);
  }

  async fillPhone(phone: string) {
    await this.fillInput(SELECTORS.phoneInput, phone);
  }

  async fillMessage(message: string) {
    await this.fillInput(SELECTORS.messageTextarea, message);
  }

  // Radio button actions
  async selectGender(gender: 'male' | 'female') {
    const selector = gender === 'male' ? SELECTORS.maleRadio : SELECTORS.femaleRadio;
    await this.page.check(selector);
  }

  // Checkbox actions
  async checkCheckbox(checkboxId: string) {
    const selector = `input[type="checkbox"][id="${checkboxId}"]`;
    await this.page.check(selector);
  }

  async uncheckCheckbox(checkboxId: string) {
    const selector = `input[type="checkbox"][id="${checkboxId}"]`;
    await this.page.uncheck(selector);
  }

  // Dropdown actions
  async selectDropdown(selector: string, value: string) {
    await this.page.selectOption(selector, value);
  }

  async selectCountry(countryName: string) {
    await this.selectDropdown(SELECTORS.countrySelect, countryName);
  }

  async selectState(stateName: string) {
    await this.selectDropdown(SELECTORS.stateSelect, stateName);
  }

  // Click actions
  async clickElement(selector: string) {
    await this.page.click(selector);
  }

  async clickSubmitBtn() {
    await this.clickElement(SELECTORS.submitBtn);
  }

  async clickResetBtn() {
    await this.clickElement(SELECTORS.resetBtn);
  }

  // Form actions
  async fillForm(formData: { name: string; email: string; phone: string; gender: 'male' | 'female' }) {
    await this.fillName(formData.name);
    await this.fillEmail(formData.email);
    await this.fillPhone(formData.phone);
    await this.selectGender(formData.gender);
  }

  async submitForm(formData: { name: string; email: string; phone: string; gender: 'male' | 'female' }) {
    await this.fillForm(formData);
    await this.clickSubmitBtn();
  }

  // Validation actions
  async getInputValue(selector: string): Promise<string | null> {
    return this.page.inputValue(selector);
  }

  async getElementText(selector: string): Promise<string | null> {
    return this.page.textContent(selector);
  }

  async isElementVisible(selector: string): Promise<boolean> {
    return this.page.isVisible(selector);
  }

  async isElementEnabled(selector: string): Promise<boolean> {
    return this.page.isEnabled(selector);
  }

  // Wait actions
  async waitForElement(selector: string, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  async waitForNavigation() {
    await this.page.waitForNavigation();
  }
}
