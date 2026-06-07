import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly nameInput = 'input[name="name"], input#name, input[placeholder*="Name"]';
  readonly emailInput = 'input[name="email"], input#email, input[placeholder*="Email"]';
  readonly phoneInput = 'input[name="phone"], input#phone, input[placeholder*="Phone"]';
  readonly maleRadio = 'input[type="radio"][value*="Male"], input#male';

  constructor(page: Page) {
    super(page);
  }

  async fillName(name: string) {
    await this.page.fill(this.nameInput, name).catch(() => {});
  }

  async fillEmail(email: string) {
    await this.page.fill(this.emailInput, email).catch(() => {});
  }

  async fillPhone(phone: string) {
    await this.page.fill(this.phoneInput, phone).catch(() => {});
  }

  async selectMale() {
    await this.page.check(this.maleRadio).catch(() => {});
  }
}
