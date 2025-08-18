# Testing Guide

This directory contains comprehensive tests for the Fynd Commerce App. The tests are organized to ensure reliable, maintainable, and comprehensive coverage of the application's functionality.

## 📁 Test Structure

```
src/__tests__/
├── README.md                           # This file
├── test-utils.tsx                      # Common test utilities and mocks
├── utils/
│   ├── theme-provider.test.tsx         # Theme provider tests
│   ├── use-application-context.test.tsx # Application context hook tests
│   └── fpi-provider.test.tsx           # FPI provider tests
├── components/
│   ├── ui/                             # UI component tests
│   ├── layout/                         # Layout component tests
│   └── common/                         # Common component tests
└── shared/
    └── hooks/                          # Custom hooks tests
```

## 🛠️ Test Setup

### Prerequisites

- Node.js (v16 or higher)
- Jest testing framework
- React Testing Library
- TypeScript support

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- --testPathPattern="theme-provider.test.tsx"

# Run specific test by name
npm test -- --testNamePattern="should use fallback values"

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 🧪 Testing Patterns

### 1. Custom Render Function

We use a custom render function (`customRender`) that provides consistent provider setup across all tests:

```typescript
import {customRender} from '../test-utils';

const {getByText, getByTestId} = customRender(<MyComponent />, {
  fpiProvider: true,
  reduxProvider: true,
  themeProvider: true,
  fpiClient: customFpiClient,
  themeConfig: customThemeConfig,
});
```

### 2. Provider Setup

The `customRender` function handles provider setup in the correct order:

```typescript
// Order matters for provider setup
if (fpiProvider) {
  wrapper = <FpiProvider fpiClient={fpiClient}>{wrapper}</FpiProvider>;
}

if (themeProvider) {
  wrapper = <ThemeProvider>{wrapper}</ThemeProvider>;
}

if (reduxProvider) {
  wrapper = <Provider store={store}>{wrapper}</Provider>;
}
```

### 3. Mocking Patterns

#### GraphQL Queries

Always mock GraphQL queries at the top of test files:

```typescript
jest.mock('../../graphql/queries/platform-config.query', () => ({
  PLATFORM_CONFIG_QUERY: 'PLATFORM_CONFIG_QUERY',
}));

jest.mock('../../graphql/queries/theme.query', () => ({
  APPLIED_THEME_QUERY: 'APPLIED_THEME_QUERY',
  THEME_CONFIG_QUERY: 'THEME_CONFIG_QUERY',
}));
```

#### FPI Client Mocking

Use the standard FPI client mock pattern:

```typescript
const mockFPIClient = {
  executeGQL: jest
    .fn()
    .mockResolvedValueOnce({data: {platformConfig: {}}})
    .mockResolvedValueOnce({data: {appliedTheme: {id: 'test-theme-id'}}})
    .mockResolvedValueOnce({data: {theme: {}}}),
  store: {},
};
```

#### useSelector Mocking

For Redux state testing, mock useSelector:

```typescript
jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: jest.fn(),
}));

const {useSelector} = require('react-redux');
useSelector.mockImplementation(selector => {
  if (selector === mockFPIClient.getters.THEME) {
    return customThemeConfig;
  }
  return undefined;
});
```

### 4. Async Testing Patterns

#### Using waitFor

Always use `waitFor` for async state changes:

```typescript
await waitFor(() => {
  expect(result.current.isLoading).toBe(false);
});
```

#### Avoiding act() Warnings

Don't wrap `renderHook` in `act()`. Instead, use `waitFor`:

```typescript
// ✅ Correct
const {result} = renderHook(() => useMyHook());
await waitFor(() => {
  expect(result.current.value).toBe(expectedValue);
});

// ❌ Incorrect
await act(async () => {
  const {result} = renderHook(() => useMyHook());
});
```

### 5. Theme Provider Testing

#### Custom Theme Config

Create custom theme configurations for testing specific scenarios:

```typescript
const incompleteThemeConfig = {
  config: {
    list: [
      {
        name: 'incomplete-theme',
        global_config: {
          static: {
            props: {
              palette: {
                general_setting: {
                  button: {
                    button_primary: '#123456',
                  },
                },
              },
            },
          },
        },
      },
    ],
    current: 'incomplete-theme',
  },
  font: {},
};
```

#### Testing Fallback Values

Test that fallback values are used when theme properties are missing:

```typescript
it('should use fallback values when theme properties are missing', () => {
  const {getByText} = renderThemeProvider(incompleteThemeConfig);

  expect(getByText('#123456')).toBeTruthy(); // Custom value
  expect(getByText('#26201a')).toBeTruthy(); // Fallback value
});
```

### 6. Hook Testing Patterns

#### Initial State Testing

Test the initial state of hooks:

```typescript
it('should return correct initial state', () => {
  const {result} = renderHook(() => useMyHook());

  expect(result.current.isLoading).toBe(true);
  expect(result.current.error).toBeNull();
  expect(result.current.data).toBeNull();
});
```

#### Async State Transitions

Test state transitions during async operations:

```typescript
it('should handle loading state transitions', async () => {
  const {result} = renderHook(() => useMyHook());

  // Initial loading state
  expect(result.current.isLoading).toBe(true);

  // Wait for completion
  await waitFor(() => {
    expect(result.current.isLoading).toBe(false);
  });

  // Verify final state
  expect(result.current.data).toBeTruthy();
});
```

#### Error Handling

Test error scenarios:

```typescript
it('should handle errors gracefully', async () => {
  mockFPIClient.executeGQL.mockRejectedValueOnce(new Error('Test error'));

  const {result} = renderHook(() => useMyHook());

  await waitFor(() => {
    expect(result.current.error).toBe('Test error');
  });

  expect(result.current.isLoading).toBe(false);
});
```

## 🔧 Common Test Utilities

### Mock Objects

```typescript
// From test-utils.tsx
export const mockFPIClient = {
  executeGQL: jest.fn(),
  store: {},
  getters: {
    THEME: jest.fn(),
    CUSTOM_VALUE: jest.fn(),
  },
  // ... other properties
};

export const mockThemeConfig = {
  config: {
    list: [
      {
        name: 'default-theme',
        global_config: {
          static: {
            props: {
              palette: {
                general_setting: {
                  button: {
                    button_primary: '#4e3f09',
                  },
                  // ... other properties
                },
              },
            },
          },
        },
      },
    ],
    current: 'default-theme',
  },
  font: {},
};
```

### Test Wrappers

```typescript
// Different wrapper combinations for different test scenarios
export const TestWrapper = ({children}) => (
  <ThemeProvider>{children}</ThemeProvider>
);

export const TestWrapperWithFPI = ({children, fpiClient}) => (
  <FpiProvider fpiClient={fpiClient}>
    <ThemeProvider>{children}</ThemeProvider>
  </FpiProvider>
);

export const TestWrapperWithRedux = ({children, store}) => (
  <Provider store={store}>
    <ThemeProvider>{children}</ThemeProvider>
  </Provider>
);
```

## 🚨 Common Issues and Solutions

### 1. React State Updates Not Wrapped in act()

**Problem**: Tests show warnings about state updates not being wrapped in `act()`.

**Solution**: Use `waitFor` instead of `act()` for async state changes:

```typescript
// ✅ Correct
await waitFor(() => {
  expect(result.current.isLoading).toBe(false);
});

// ❌ Incorrect
await act(async () => {
  // async operations
});
```

### 2. Tests Timing Out

**Problem**: Tests timeout waiting for async operations to complete.

**Solution**:

- Ensure all GraphQL queries are properly mocked
- Check that the correct query names are used in mocks
- Verify provider setup order

```typescript
// Ensure all required queries are mocked
jest.mock('../../graphql/queries/application-config.query', () => ({
  GLOBAL_DATA: 'GLOBAL_DATA',
}));

// Set up mocks in beforeEach
beforeEach(() => {
  mockFPIClient.executeGQL
    .mockResolvedValueOnce({data: {platformConfig: {}}})
    .mockResolvedValueOnce({data: {appliedTheme: {id: 'test-theme-id'}}})
    .mockResolvedValueOnce({data: {theme: {}}});
});
```

### 3. Theme Provider Not Using Custom Config

**Problem**: Theme provider uses default config instead of custom test config.

**Solution**: Properly mock `useSelector` for theme configuration:

```typescript
const {useSelector} = require('react-redux');
useSelector.mockImplementation(selector => {
  if (selector === mockFPIClient.getters.THEME) {
    return customThemeConfig;
  }
  return undefined;
});
```

### 4. Loading State Not Transitioning

**Problem**: `isLoading` state stays `true` and never transitions to `false`.

**Solution**:

- Ensure all async operations complete successfully
- Check that error handling doesn't prevent state updates
- Verify that all required GraphQL queries are mocked

## 📊 Test Coverage

### Current Coverage Areas

- ✅ Theme Provider (fallback values, configuration mapping)
- ✅ Application Context Hook (initialization, data loading, error handling)
- ✅ FPI Provider (client management, context provision)
- ✅ UI Components (buttons, inputs, containers)
- ✅ Layout Components (headers, navigation)
- ✅ Common Components (mobile number input, web components)

### Coverage Goals

- [ ] 90%+ line coverage
- [ ] 85%+ branch coverage
- [ ] 100% critical path coverage
- [ ] All error scenarios covered

## 🎯 Best Practices

### 1. Test Organization

- Group related tests in `describe` blocks
- Use descriptive test names that explain the scenario
- Keep tests focused on a single behavior

### 2. Mock Management

- Reset mocks in `beforeEach`
- Use consistent mock patterns across tests
- Document complex mock setups

### 3. Async Testing

- Always wait for async operations to complete
- Use `waitFor` for state changes
- Avoid arbitrary timeouts

### 4. Error Scenarios

- Test both success and failure paths
- Verify error messages and states
- Test edge cases and boundary conditions

### 5. Performance

- Keep tests fast and focused
- Avoid unnecessary async operations
- Use appropriate timeouts

## 🔄 Continuous Integration

Tests are automatically run on:

- Pull request creation/update
- Merge to main branch
- Nightly builds

### CI Commands

```bash
# Install dependencies
npm ci

# Run linting
npm run lint

# Run type checking
npm run type-check

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📝 Contributing

When adding new tests:

1. Follow the established patterns in this guide
2. Use the provided test utilities
3. Ensure proper mocking setup
4. Test both success and error scenarios
5. Update this README if adding new patterns

## 🆘 Getting Help

If you encounter issues with tests:

1. Check this README for common solutions
2. Review existing test files for patterns
3. Ensure all required mocks are in place
4. Verify provider setup order
5. Check for async operation completion

For additional help, refer to:

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Library Best Practices](https://testing-library.com/docs/guiding-principles)
