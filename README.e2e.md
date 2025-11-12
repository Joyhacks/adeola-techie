# E2E Testing with Playwright

This project includes comprehensive end-to-end tests using Playwright to ensure all user flows work correctly.

## Setup

### Install Playwright Browsers

```bash
npx playwright install
```

## Running Tests

### Run all tests

```bash
npm run test:e2e
```

### Run tests in UI mode (recommended for development)

```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)

```bash
npm run test:e2e:headed
```

### Run specific test file

```bash
npx playwright test tests/e2e/navigation.spec.ts
```

### Run tests for specific browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Coverage

### Navigation Tests (`tests/e2e/navigation.spec.ts`)
- ✅ Homepage loading
- ✅ Navigation between sections (Work, Contact)
- ✅ Navigation to About page
- ✅ Theme toggling (dark/light mode)
- ✅ Mobile menu functionality
- ✅ Resume download button

### Project Interaction Tests (`tests/e2e/projects.spec.ts`)
- ✅ Project cards display
- ✅ Category filtering
- ✅ Project search
- ✅ Project modal open/close
- ✅ Project details in modal
- ✅ Technology tag filtering
- ✅ External links (GitHub, Live Site)

### Analytics Tests (`tests/e2e/analytics.spec.ts`)
- ✅ Project view tracking (IntersectionObserver)
- ✅ Project click tracking
- ✅ Session persistence
- ✅ Duplicate view prevention
- ✅ Admin analytics dashboard navigation

## Test Configuration

The Playwright configuration (`playwright.config.ts`) includes:

- **Multiple Browsers**: Chromium, Firefox, WebKit
- **Mobile Testing**: Pixel 5, iPhone 12
- **Automatic Screenshots**: On test failure
- **Video Recording**: On first retry
- **Auto Web Server**: Starts dev server automatically

## Viewing Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

## Debugging Tests

### Debug specific test

```bash
npx playwright test tests/e2e/navigation.spec.ts --debug
```

### Use Playwright Inspector

```bash
PWDEBUG=1 npx playwright test
```

## CI/CD Integration

Tests can run in CI environments with:

```bash
npm run test:e2e:ci
```

This runs tests with:
- 2 retries for flaky tests
- 1 worker (sequential)
- No browser UI

## Writing New Tests

Create new test files in `tests/e2e/`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test('should do something', async ({ page }) => {
    await page.goto('/');
    // Your test code
  });
});
```

## Best Practices

1. **Use data-testid attributes** for stable selectors
2. **Wait for elements** before interaction
3. **Test user flows**, not implementation
4. **Keep tests independent** - each test should work standalone
5. **Use fixtures** for common setup
6. **Mock external APIs** when necessary

## Package Scripts

Add these to `package.json`:

```json
{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:headed": "playwright test --headed",
    "test:e2e:ci": "playwright test --reporter=github"
  }
}
```
