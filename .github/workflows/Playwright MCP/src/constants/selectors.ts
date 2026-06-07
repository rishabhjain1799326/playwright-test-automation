/**
 * Web Elements Constants
 * Maps all selectors for testautomationpractice.blogspot.com
 * Used for data-driven testing and element management
 */

export const SELECTORS = {
  // Form inputs
  nameInput: 'input[name="name"]',
  emailInput: 'input[name="email"]',
  phoneInput: 'input[name="phone"]',
  
  // Radio buttons (gender)
  maleRadio: 'input[type="radio"][value="male"]',
  femaleRadio: 'input[type="radio"][value="female"]',
  
  // Checkboxes
  checkbox1: 'input[type="checkbox"][id="checkbox1"]',
  checkbox2: 'input[type="checkbox"][id="checkbox2"]',
  checkbox3: 'input[type="checkbox"][id="checkbox3"]',
  
  // Dropdowns
  countrySelect: 'select[name="country"]',
  stateSelect: 'select[name="state"]',
  
  // Buttons
  submitBtn: 'button[type="submit"]',
  resetBtn: 'button[type="reset"]',
  
  // Text areas
  messageTextarea: 'textarea[name="message"]',
  
  // Tables and Lists
  tableBody: 'table tbody tr',
  
  // Headings and labels
  pageTitle: 'h1',
  formLabel: 'label',
  
  // Links
  links: 'a',
};

export const TEST_URLS = {
  baseURL: 'https://testautomationpractice.blogspot.com/',
};

export const TEST_DATA_SETS = {
  validUser: {
    name: 'Rishabh Jain',
    email: 'rishabh@gmail.com',
    phone: '9999999999',
    gender: 'male',
  },
  invalidEmail: {
    name: 'John Doe',
    email: 'invalid-email',
    phone: '1234567890',
    gender: 'female',
  },
  specialCharacters: {
    name: 'Test@#$%',
    email: 'test@test.com',
    phone: '9876543210',
    gender: 'male',
  },
};
