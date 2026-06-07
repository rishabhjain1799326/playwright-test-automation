import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ElementActions } from '../actions/ElementActions';

export class HomePage extends BasePage {
  private actions: ElementActions;

  constructor(page: Page) {
    super(page);
    this.actions = new ElementActions(page);
  }

  async fillName(name: string) {
    await this.actions.fillName(name);
  }

  async fillEmail(email: string) {
    await this.actions.fillEmail(email);
  }

  async fillPhone(phone: string) {
    await this.actions.fillPhone(phone);
  }

  async selectMale() {
    await this.actions.selectGender('male');
  }

  async selectFemale() {
    await this.actions.selectGender('female');
  }

  async fillForm(formData: { name: string; email: string; phone: string; gender: 'male' | 'female' }) {
    await this.actions.fillForm(formData);
  }

  async submitForm(formData: { name: string; email: string; phone: string; gender: 'male' | 'female' }) {
    await this.actions.submitForm(formData);
  }

  // Expose actions for advanced usage
  getActions(): ElementActions {
    return this.actions;
  }
}
