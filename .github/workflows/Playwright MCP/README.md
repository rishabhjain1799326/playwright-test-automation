# Playwright Test Automation Framework — Playwright MCP

A scalable, maintainable test automation framework using Playwright + TypeScript with Page Object Model (POM) and typed fixtures.

## Architecture

**Guiding principles**
- **Reusability:** Page Objects in `src/pages/`, shared utilities in `src/utils/`
- **Scalability:** Parallel tests, multi-browser support via `playwright.config.ts`
- **Maintainability:** Typed fixtures in `src/fixtures/`, centralized config

**Folder structure**
```
Playwright MCP/
├── src/
│   ├── pages/        # Page Objects (BasePage, HomePage, etc.)
│   ├── fixtures/     # Typed custom fixtures (home page, auth, baseURL)
│   ├── utils/        # Utilities and helpers
├── tests/            # Playwright Test files
├── tsconfig.json     # TypeScript config
├── playwright.config.ts  # Playwright config
├── package.json      # Dependencies and scripts
└── README.md         # This file
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run tests (headless):**
   ```bash
   npm test
   ```

3. **Run tests with UI (headed):**
   ```bash
   npm run test:headed
   ```

4. **Run a specific project (chromium):**
   ```bash
   npm run test:chrome
   ```

5. **Type check:**
   ```bash
   npm run typecheck
   ```

## Fixtures

Typed fixtures are defined in `src/fixtures/test-fixtures.ts`:

- **`home`** — HomePage page object instance (provides `fillName()`, `fillEmail()`, `fillPhone()`, `selectMale()`)
- **`baseURL`** — Base URL for tests (defaults to `https://testautomationpractice.blogspot.com/`)
- **`authToken`** — Optional auth token (placeholder for future auth flows)

**Example usage:**
```typescript
import { test } from '../src/fixtures/test-fixtures';

test('my test', async ({ home, baseURL }) => {
  await home.goto(baseURL);
  await home.fillName('John Doe');
});
```

## Page Objects

All page interactions are centralized in `src/pages/`:

- **`BasePage.ts`** — Base class with common actions (`goto`, `click`, `fill`, `text`)
- **`HomePage.ts`** — Extends BasePage with form-specific selectors and methods

Selectors use flexible patterns (name, id, placeholder) for robustness.

## Utilities

Helper functions in `src/utils/helpers.ts`:

- `formatPhone()` — Clean and validate phone numbers
- `validateEmail()` — Validate email format

## CI/CD

To run tests in CI:
```bash
npm install
npm test
```

For CI-specific behavior (retries, workers), set `CI=true`:
```bash
CI=true npm test
```

## Next Steps

- Add more page objects under `src/pages/` for each page/flow.
- Add authentication fixtures in `src/fixtures/` (session reuse, token mgmt).
- Add reporters and trace collection for debugging.
- Set up GitHub Actions workflow to run tests on PRs.
