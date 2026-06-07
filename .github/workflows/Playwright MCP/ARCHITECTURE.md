# Data-Driven Testing Architecture

## Overview
This architecture implements a scalable, maintainable data-driven testing framework for Playwright using TypeScript. It separates concerns into layers: constants, actions, fixtures, and test data.

## Architecture Layers

### 1. **Constants Layer** (`src/constants/selectors.ts`)
Centralized storage for all web element selectors and test data sets.
- Maps all UI elements (inputs, buttons, radios, checkboxes, dropdowns)
- Stores base URLs
- Contains predefined test data sets

**Benefits:**
- Single source of truth for selectors
- Easy to update if UI changes
- No magic strings in tests

### 2. **Actions Layer** (`src/actions/ElementActions.ts`)
Reusable functions for all interactions with web elements.

**Key Classes:**
- `ElementActions` — Provides methods for:
  - Text input: `fillName()`, `fillEmail()`, `fillPhone()`, `fillMessage()`
  - Radio buttons: `selectGender()`
  - Checkboxes: `checkCheckbox()`, `uncheckCheckbox()`
  - Dropdowns: `selectCountry()`, `selectState()`
  - Buttons: `clickSubmitBtn()`, `clickResetBtn()`
  - Form operations: `fillForm()`, `submitForm()`
  - Validation: `getInputValue()`, `isElementVisible()`, `isElementEnabled()`

**Benefits:**
- Reusable across all tests
- Consistent element interaction patterns
- Easy to maintain and extend

### 3. **Page Objects Layer** (`src/pages/HomePage.ts`)
High-level abstraction of page functionality.

**HomePage extends BasePage:**
- Wraps ElementActions for form-specific operations
- Provides clean API: `fillName()`, `fillEmail()`, `fillForm()`, `submitForm()`
- Exposes raw actions via `getActions()` for advanced scenarios

**Benefits:**
- Hides implementation details
- Provides business-logic oriented methods
- Promotes reusability

### 4. **Test Data Layer** (`src/test-data/testData.ts`)
Separate test data from test logic.

**Test Data Sets:**
- `TEST_DATA[]` — Valid user scenarios
- `EDGE_CASE_DATA[]` — Boundary and special character tests
- `NEGATIVE_TEST_DATA[]` — Invalid data scenarios

**Benefits:**
- Data-driven approach (tests run with multiple data sets)
- Easy to add new test cases
- Clear test case documentation

### 5. **Fixtures Layer** (`src/fixtures/test-fixtures.ts`)
Custom Playwright fixtures for dependency injection.

**Fixtures:**
- `home` — HomePage instance
- `baseURL` — Test URL (configurable via env vars)
- `authToken` — For future authentication flows

**Benefits:**
- Clean test setup
- Shared resources across tests
- Type-safe

### 6. **Test Layer** (`tests/data-driven.spec.ts`)
Main test file using all layers.

**Test Suites:**
- **Data-Driven Form Submission** — Runs TEST_DATA through form
- **Edge Case Tests** — Tests boundary conditions
- **Negative Tests** — Tests invalid data handling
- **Individual Element Actions** — Tests specific interactions

**Benefits:**
- Tests are simple and readable
- Data-driven (one test case with many data sets)
- Clear intent and organized structure

## Data Flow Diagram

```
Test File (data-driven.spec.ts)
    ↓
Fixtures (test-fixtures.ts) → HomePage (pages/HomePage.ts)
    ↓
ElementActions (actions/ElementActions.ts)
    ↓
Selectors (constants/selectors.ts) + Test Data (test-data/testData.ts)
    ↓
Playwright Page API
    ↓
Browser / Website
```

## Usage Examples

### Example 1: Simple Form Fill
```typescript
const testData = {
  name: 'John Doe',
  email: 'john@test.com',
  phone: '1234567890',
  gender: 'male'
};

await home.fillForm(testData);
```

### Example 2: Individual Actions
```typescript
const actions = home.getActions();
await actions.fillName('John Doe');
await actions.fillEmail('john@test.com');
await actions.selectGender('male');
```

### Example 3: Validation
```typescript
const actions = home.getActions();
const inputValue = await actions.getInputValue('input[name="name"]');
expect(inputValue).toBe('John Doe');
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run data-driven tests only
```bash
npx playwright test tests/data-driven.spec.ts
```

### Run specific test suite
```bash
npx playwright test tests/data-driven.spec.ts -g "Data-Driven Form Submission"
```

### Run with headed browser
```bash
npm run test:headed -- tests/data-driven.spec.ts
```

## Adding New Test Cases

### Step 1: Add test data to `src/test-data/testData.ts`
```typescript
export const TEST_DATA: TestUserData[] = [
  {
    name: 'New User',
    email: 'new@test.com',
    phone: '9999999999',
    gender: 'male',
    description: 'My new test case'
  }
];
```

### Step 2: Test automatically runs
The data-driven test will automatically execute with the new data.

## Adding New Elements & Actions

### Step 1: Add selector to `src/constants/selectors.ts`
```typescript
export const SELECTORS = {
  // ... existing selectors
  newInput: 'input[name="newField"]'
};
```

### Step 2: Add action to `src/actions/ElementActions.ts`
```typescript
async fillNewField(value: string) {
  await this.fillInput(SELECTORS.newInput, value);
}
```

### Step 3: Use in tests
```typescript
const actions = home.getActions();
await actions.fillNewField('value');
```

## Key Benefits of This Architecture

1. **Scalability** — Easy to add new tests, data sets, and elements
2. **Maintainability** — Changes in UI only affect selectors file
3. **Reusability** — Actions and fixtures used across multiple tests
4. **Clarity** — Clear separation of concerns (data, actions, tests)
5. **Flexibility** — Supports data-driven, page-object, and fixture-based patterns
6. **Type Safety** — Full TypeScript support with interfaces
7. **Extensibility** — Simple to add new elements, actions, and fixtures

## Recommended Extensions

- Add authentication fixture for login workflows
- Add API actions layer for backend testing
- Add reporting and allure integration
- Add visual regression testing
- Add performance monitoring
