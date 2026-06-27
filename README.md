# Playwright Cucumber Demo

A simple Playwright + Cucumber + TypeScript project.

## Setup

```bash
npm install
npx playwright install
```

## Run tests

```bash
npm test
```

Run with the browser visible:

```bash
npm run test:headed
```

Generate an HTML report:

```bash
npm run test:report
```

## Structure

```text
project
src/pages/LoginPage.ts
src/steps/login.steps.ts
src/hooks/hooks.ts
src/features/login.feature
src/utils/env.ts
config/cucumber.js
reports/
.env
package.json
tsconfig.json
```
