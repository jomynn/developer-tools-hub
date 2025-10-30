# Testing Guide

This document explains how to run tests for the Developer Tools Hub project.

## Overview

The project uses:
- **Frontend**: Vitest + React Testing Library
- **Backend**: Jest + Supertest

## Frontend Tests

### Running Tests

```bash
cd frontend

# Run tests once
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Test Structure

```
frontend/src/
├── components/__tests__/
│   ├── CopyButton.test.tsx
│   ├── ErrorMessage.test.tsx
│   └── ToolCard.test.tsx
└── utils/__tests__/
    ├── clipboard.test.ts
    ├── darkMode.test.ts
    ├── keyboard.test.ts
    └── treeBuilder.test.ts
```

### What's Tested

#### Components
- **CopyButton**: Copy functionality, disabled states, visual feedback
- **ErrorMessage**: Rendering, empty states, styling
- **ToolCard**: Click handling, display, navigation

#### Utilities
- **clipboard**: Copy to clipboard functionality
- **darkMode**: Dark mode persistence, system preference detection
- **keyboard**: Keyboard shortcut detection (Ctrl+Enter)
- **treeBuilder**: JSON tree structure building for API visualizer

### Writing New Tests

Example component test:
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from '../MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

Example utility test:
```typescript
import { describe, it, expect } from 'vitest';
import { myFunction } from '../myUtil';

describe('myUtil', () => {
  it('should return correct value', () => {
    expect(myFunction('input')).toBe('output');
  });
});
```

## Backend Tests

### Running Tests

```bash
cd backend

# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure

```
backend/src/
├── controllers/__tests__/
│   ├── jsonController.test.ts
│   └── base64Controller.test.ts
└── utils/__tests__/
    ├── jsonFormatter.test.ts
    └── base64Util.test.ts
```

### What's Tested

#### Controllers
- **jsonController**: Format, minify, validate JSON
- **base64Controller**: Encode/decode Base64

#### Utilities
- **jsonFormatter**: JSON validation, formatting, minification
- **base64Util**: Base64 encoding/decoding, validation

### Writing New Tests

Example controller test:
```typescript
import { Request, Response } from 'express';
import { myController } from '../myController';

describe('myController', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockRequest = { body: {} };
    mockResponse = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };
  });

  it('should return success', async () => {
    await myController(
      mockRequest as Request,
      mockResponse as Response
    );
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: true,
    });
  });
});
```

## Running All Tests

From the root directory:

```bash
# Install dependencies first (if not done)
npm install

# Run frontend tests
cd frontend && npm test

# Run backend tests
cd ../backend && npm test
```

## Test Coverage

### Frontend Coverage

```bash
cd frontend
npm run test:coverage
```

Coverage report will be in `frontend/coverage/index.html`

### Backend Coverage

```bash
cd backend
npm run test:coverage
```

Coverage report will be in `backend/coverage/index.html`

## Coverage Goals

- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 80%
- **Lines**: > 80%

## Continuous Integration

Tests should be run on every commit. Add to your CI/CD pipeline:

```yaml
# Example GitHub Actions
- name: Run Frontend Tests
  run: |
    cd frontend
    npm install
    npm test

- name: Run Backend Tests
  run: |
    cd backend
    npm install
    npm test
```

## Troubleshooting

### Frontend Issues

**Issue**: Tests fail with "Cannot find module"
```bash
cd frontend
rm -rf node_modules
npm install
```

**Issue**: JSDOM errors
- Check `vitest.config.ts` has `environment: 'jsdom'`
- Ensure `jsdom` is installed

### Backend Issues

**Issue**: Jest can't find modules
```bash
cd backend
rm -rf node_modules
npm install
```

**Issue**: TypeScript errors
- Run `npm run type-check` to see errors
- Check `tsconfig.json` includes test files

## Best Practices

1. **Write tests first** (TDD) when adding new features
2. **Keep tests isolated** - Each test should be independent
3. **Use descriptive names** - Test names should explain what they test
4. **Mock external dependencies** - APIs, database calls, etc.
5. **Test edge cases** - Empty inputs, null values, errors
6. **Maintain coverage** - Don't let coverage drop below targets
7. **Run tests before commits** - Use pre-commit hooks

## Test Naming Convention

- Use `describe` blocks to group related tests
- Use `it` or `test` for individual test cases
- Name format: "should [expected behavior] when [condition]"

Example:
```typescript
describe('formatJson', () => {
  it('should format JSON with indentation', () => {
    // test code
  });

  it('should throw error when JSON is invalid', () => {
    // test code
  });
});
```

## Mocking

### Frontend Mocks

```typescript
import { vi } from 'vitest';

// Mock a function
const mockFn = vi.fn();

// Mock a module
vi.mock('../api', () => ({
  formatJson: vi.fn(() => Promise.resolve({ success: true }))
}));
```

### Backend Mocks

```typescript
import { jest } from '@jest/globals';

// Mock a function
const mockFn = jest.fn();

// Mock a module
jest.mock('../utils/api');
```

## Debugging Tests

### Frontend

```bash
# Run tests with debugging
npm test -- --reporter=verbose

# Run specific test file
npm test -- clipboard.test.ts
```

### Backend

```bash
# Run tests with debugging
npm test -- --verbose

# Run specific test file
npm test -- jsonFormatter.test.ts
```

## Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)

## Questions?

If you encounter issues:
1. Check this documentation
2. Review test setup files
3. Check console output for specific errors
4. Open an issue on GitHub
