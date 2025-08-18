# Application Context

## Overview

The Application Context is responsible for managing the lifecycle of the FPI client, including initialization, data loading, and error handling. It provides a centralized way to access the FPI client throughout the application.

## Key Components

### useApplicationContext Hook

The `useApplicationContext` hook is the primary interface for initializing and managing the FPI client.

```typescript
const {fpi, store, isLoading, error} = useApplicationContext({
  applicationID: 'your-app-id',
  applicationToken: 'your-token',
  domain: 'https://api.fynd.com',
});
```

#### Parameters

- `applicationID` (string): Unique identifier for the application
- `applicationToken` (string): Authentication token for the application
- `domain` (string): Domain URL for the FPI service

#### Returns

- `fpi`: FPI client instance (ApplicationStore)
- `store`: Redux store instance
- `isLoading`: Boolean indicating if initialization is in progress
- `error`: Error message if initialization failed

## Initialization Flow

The application context follows a specific initialization sequence:

![Component Initialization Flow](../images/application-context.png)

### Step-by-Step Process

1. **Client Initialization**

   ```typescript
   const {client} = new FPIClient({
     applicationID,
     applicationToken,
     domain,
     storeInitialData: {},
   });
   ```

2. **Platform Configuration Loading**

   ```typescript
   await fpiClient.executeGQL(PLATFORM_CONFIG_QUERY, {});
   ```

3. **Applied Theme Loading**

   ```typescript
   const appliedThemeData = await fpiClient.executeGQL(APPLIED_THEME_QUERY, {});
   ```

4. **Theme Configuration Loading** (if theme ID exists)

   ```typescript
   if (appliedThemeData?.data?.appliedTheme?.id) {
     await fpiClient.executeGQL(THEME_CONFIG_QUERY, {
       themeId: appliedThemeData.data.appliedTheme.id,
     });
   }
   ```

5. **Global Data Loading**
   ```typescript
   await fpiClient.executeGQL(GLOBAL_DATA, {});
   await fpiClient.executeGQL(USER_DATA_QUERY, {});
   ```

## Error Handling

The application context provides comprehensive error handling:

### Initialization Errors

```typescript
if (error) {
  // Handle initialization failure
  console.error('FPI client initialization failed:', error);
  return <ErrorComponent error={error} />;
}
```

### Loading States

```typescript
if (isLoading) {
  return <LoadingSpinner />;
}
```

### Client Availability

```typescript
if (!fpi) {
  return <div>Client not available</div>;
}
```

## Usage Patterns

### Basic Usage

```typescript
function App() {
  const {fpi, store, isLoading, error} = useApplicationContext({
    applicationID: process.env.APP_ID,
    applicationToken: process.env.APP_TOKEN,
    domain: process.env.API_DOMAIN,
  });

  if (error) return <ErrorComponent error={error} />;
  if (isLoading) return <LoadingSpinner />;
  if (!fpi) return <div>Client not available</div>;

  return (
    <FpiProvider fpiClient={fpi}>
      <MainApp />
    </FpiProvider>
  );
}
```

### With Provider Pattern

```typescript
function App() {
  const context = useApplicationContext({
    applicationID: process.env.APP_ID,
    applicationToken: process.env.APP_TOKEN,
    domain: process.env.API_DOMAIN,
  });

  return (
    <ApplicationProvider value={context}>
      <MainApp />
    </ApplicationProvider>
  );
}
```

## State Management

### Loading States

The application context manages several loading states:

- **Initial Loading**: When the FPI client is being created
- **Data Loading**: When initial data is being fetched
- **Error State**: When initialization or data loading fails

### State Transitions

```typescript
// Initial state
{ isLoading: true, error: null, fpi: null }

// Successful initialization
{ isLoading: false, error: null, fpi: clientInstance }

// Failed initialization
{ isLoading: false, error: "Error message", fpi: null }
```

## Performance Considerations

### Early Return Pattern

The application context returns the FPI client as soon as it's available, without waiting for all data to load:

```typescript
// Return FPI client immediately when available
if (fpiClient) {
  return {
    fpi: fpiClient,
    store: fpiClient.store,
    isLoading,
    error,
  };
}
```

### Dependency Optimization

The hook uses `useCallback` to optimize dependencies:

```typescript
const initializeFpiClient = useCallback(async () => {
  // Initialization logic
}, [applicationID, applicationToken, domain]);

const loadInitialData = useCallback(async () => {
  // Data loading logic
}, [fpiClient, applicationID, error]);
```

## Logging and Debugging

The application context includes comprehensive logging:

```typescript
Logger.info('Initializing application context', {
  applicationID,
  hasToken: !!applicationToken,
  domain,
});

Logger.debug('FPI client initialized successfully', {
  applicationID,
  hasClient: !!client,
});
```

### Debug Information

- Initialization parameters
- Client creation status
- Data loading progress
- Error details
- Performance metrics

## Best Practices

### 1. Error Boundaries

Wrap your application with error boundaries to catch initialization errors:

```typescript
class AppErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    Logger.error('Application error', {error, errorInfo});
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### 2. Loading States

Always handle loading states gracefully:

```typescript
if (isLoading) {
  return <LoadingScreen />;
}
```

### 3. Error Handling

Provide meaningful error messages and recovery options:

```typescript
if (error) {
  return <ErrorScreen error={error} onRetry={() => window.location.reload()} />;
}
```

### 4. Environment Variables

Use environment variables for configuration:

```typescript
const config = {
  applicationID: process.env.REACT_APP_APPLICATION_ID,
  applicationToken: process.env.REACT_APP_APPLICATION_TOKEN,
  domain: process.env.REACT_APP_API_DOMAIN,
};
```

## Testing

### Unit Testing

```typescript
describe('useApplicationContext', () => {
  it('should initialize FPI client successfully', async () => {
    const {result} = renderHook(() =>
      useApplicationContext({
        applicationID: 'test-id',
        applicationToken: 'test-token',
        domain: 'https://test.com',
      }),
    );

    await waitFor(() => {
      expect(result.current.fpi).toBeTruthy();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });
});
```

### Integration Testing

```typescript
describe('Application Context Integration', () => {
  it('should provide FPI client to child components', () => {
    const TestComponent = () => {
      const {fpi} = useFpi();
      return (
        <div data-testid="fpi-client">
          {fpi ? 'Available' : 'Not Available'}
        </div>
      );
    };

    render(
      <ApplicationProvider>
        <TestComponent />
      </ApplicationProvider>,
    );

    expect(screen.getByTestId('fpi-client')).toHaveTextContent('Available');
  });
});
```

## Troubleshooting

### Common Issues

1. **Client Not Initializing**

   - Check application ID and token
   - Verify network connectivity
   - Review console logs for errors

2. **Data Not Loading**

   - Ensure GraphQL queries are correct
   - Check authentication status
   - Verify API endpoints

3. **Performance Issues**
   - Monitor initialization time
   - Check data loading sequence
   - Review caching configuration

### Debug Steps

1. Enable debug logging
2. Check network requests
3. Verify environment variables
4. Review error messages
5. Test with minimal configuration
