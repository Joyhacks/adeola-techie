# Running Tests

This project includes unit tests for the theme toggle functionality.

## Run Tests

```bash
npm run test
```

## Run Tests in Watch Mode

```bash
npm run test:watch
```

## Run Tests with Coverage

```bash
npm run test:coverage
```

## What's Tested

The theme persistence tests verify:

1. **Default Theme Loading**: Theme provider initializes with the correct default theme
2. **Theme Toggling**: Users can switch between light, dark, and system themes
3. **localStorage Persistence**: Theme preference is saved to localStorage
4. **Persistence Across Reloads**: Theme is loaded from localStorage on app restart
5. **System Preference Detection**: System theme (light/dark) is correctly detected and applied
6. **Multiple Rerenders**: Theme state persists correctly across component rerenders
7. **Error Handling**: Proper error when useTheme is used outside ThemeProvider

## Test File Location

- `src/components/__tests__/ThemeProvider.test.tsx` - Main theme provider tests
- `src/test/setup.ts` - Test environment setup with mocks

## Adding Package Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  }
}
```
