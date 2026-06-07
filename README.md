# Playwright Test Automation — Recommended Architecture

This repository contains a scalable, maintainable Playwright + TypeScript test automation architecture.

**Guiding principles**
- **Reusability:** Use Page Object Model (POM) in `src/pages` and shared utilities in `src/utils`.
- **Scalability:** Keep tests small and parallelizable under `tests/`; configure multiple browser projects in `playwright.config.ts`.
- **Maintainability:** Centralize config in `playwright.config.ts`, type-check with `tsc`, and document patterns here.

**Suggested structure**
- `tests/` — test entry points (Playwright Test files).
- `src/pages/` — Page Objects (BasePage, specific page classes).
- `src/fixtures/` — custom fixtures and test contexts.
- `src/utils/` — utilities and helpers.
- `scripts/` — helper scripts (ad-hoc runners, migration scripts).
- `playwright.config.ts`, `tsconfig.json`, `package.json` — core config and dependencies.

**How to use**
1. Install dependencies:
```bash
npm install
```
2. Run tests (headless):
```bash
npx playwright test
```
3. Run a single test or project (chromium):
```bash
npx playwright test tests/sample.pom.spec.ts --project=chromium
```

If you'd like, I can now:
- Add typed custom fixtures under `src/fixtures` and show an example for authentication/session reuse.
- Wire up a CI job (GitHub Actions) and a sample reporter configuration.
#Playwright Test Automation Framework

This project is a **Playwright-based Test Automation Framework** built using **TypeScript**.  
It demonstrates end-to-end UI testing with real-world scenarios like form handling, file upload, and table validation.

---

#Features

- Page Object Model (POM) structure
- Cross-browser testing (Chromium, Firefox, WebKit)
- File upload automation
- Static table validation
- Dynamic locators handling
- CI/CD integration using GitHub Actions
- Clean and scalable framework design

---

#Tech Stack

- **Automation Tool**: Playwright
- **Language**: TypeScript
- **Framework**: Node.js
- **CI/CD**: GitHub Actions
