# FPI Client Overview

## What is FPI Client?

The **FPI (Fynd Platform Integration) Client** is the core interface that enables the React Native app to interact with the Fynd platform. It's built on top of the `fdk-store` library and provides a unified way to:

- Execute GraphQL queries
- Manage application state
- Handle authentication
- Access platform services
- Cache data efficiently

## Architecture

The FPI client is implemented using a layered architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                        │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │   Components    │  │   Custom Hooks  │  │   Providers  │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    FPI Client Layer                         │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │  Application    │  │   GraphQL       │  │   Cache      │ │
│  │     Store       │  │   Executor      │  │   Manager    │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Platform Layer                           │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │   GraphQL API   │  │   REST API      │  │   WebSocket  │ │
│  │   Endpoints     │  │   Endpoints     │  │   Connections│ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Key Components

### 1. Application Store

- **Purpose**: Centralized state management using Redux
- **Location**: `fdk-store/lib/store`
- **Features**:
  - State persistence
  - Action dispatching
  - Middleware support
  - DevTools integration

### 2. GraphQL Executor

- **Purpose**: Execute GraphQL queries against the platform
- **Method**: `fpi.executeGQL(query, variables)`
- **Features**:
  - Query caching
  - Error handling
  - Response normalization
  - Optimistic updates

### 3. Cache Manager

- **Purpose**: Intelligent caching of query results
- **Features**:
  - Automatic cache invalidation
  - Cache persistence
  - Memory optimization
  - Background refresh

## Initialization Process

The FPI client follows a specific initialization sequence:

```typescript
// 1. Create FPI Client instance
const {client} = new FPIClient({
  applicationID: 'your-app-id',
  applicationToken: 'your-token',
  domain: 'https://api.fynd.com',
  storeInitialData: {},
});

// 2. Initialize with platform configuration
await client.executeGQL(PLATFORM_CONFIG_QUERY, {});

// 3. Load theme data
const appliedThemeData = await client.executeGQL(APPLIED_THEME_QUERY, {});

// 4. Load theme configuration if available
if (appliedThemeData?.data?.appliedTheme?.id) {
  await client.executeGQL(THEME_CONFIG_QUERY, {
    themeId: appliedThemeData.data.appliedTheme.id,
  });
}

// 5. Load global application data
await client.executeGQL(GLOBAL_DATA, {});
await client.executeGQL(USER_DATA_QUERY, {});
```

## Core Methods

### executeGQL(query, variables)

Executes a GraphQL query and returns the result.

```typescript
const result = await fpi.executeGQL(USER_DATA_QUERY, {});
```

**Parameters:**

- `query`: GraphQL query string
- `variables`: Query variables object

**Returns:**

- Promise resolving to query result
- Includes data, loading state, and error information

### store.getState()

Accesses the current Redux store state.

```typescript
const state = fpi.store.getState();
const userData = state.user;
```

### store.dispatch(action)

Dispatches Redux actions to update state.

```typescript
fpi.store.dispatch({
  type: 'SET_USER_DATA',
  payload: userData,
});
```

## State Structure

The FPI client maintains several key state slices:

```typescript
interface RootState {
  // Platform configuration
  platformConfig: {
    id: string;
    active: boolean;
    login: {
      otp: boolean;
      password: boolean;
    };
    // ... other config fields
  };

  // Theme data
  theme: {
    appliedTheme: AppliedTheme;
    themeConfig: ThemeConfig;
  };

  // User data
  user: {
    logged_in_user: User;
    has_password: boolean;
  };

  // Application configuration
  applicationConfig: {
    app_currencies: CurrencyConfig;
    integration_tokens: IntegrationTokens;
    contact_info: ContactInfo;
  };
}
```

## Error Handling

The FPI client provides comprehensive error handling:

```typescript
try {
  const result = await fpi.executeGQL(QUERY, {});
  // Handle success
} catch (error) {
  // Handle different error types
  if (error.networkError) {
    // Network connectivity issues
  } else if (error.graphQLErrors) {
    // GraphQL-specific errors
  } else {
    // General errors
  }
}
```

## Performance Optimizations

### 1. Query Caching

- Automatic caching of query results
- Cache invalidation on mutations
- Background cache refresh

### 2. Batch Operations

- Multiple queries in single request
- Optimistic updates
- Request deduplication

### 3. Memory Management

- Automatic cleanup of unused cache entries
- Memory usage monitoring
- Garbage collection optimization

## Security Features

### 1. Token Management

- Secure token storage
- Automatic token refresh
- Token validation

### 2. Request Signing

- Request authentication
- Tamper protection
- Replay attack prevention

### 3. Data Encryption

- Sensitive data encryption
- Secure communication
- Privacy compliance

## Integration Points

### React Context

```typescript
// Provider setup
<FpiProvider fpiClient={fpiInstance}>
  <App />
</FpiProvider>;

// Hook usage
const {fpi} = useFpi();
```

### Custom Hooks

```typescript
// Application context hook
const {fpi, store, isLoading, error} = useApplicationContext({
  applicationID,
  applicationToken,
  domain,
});
```

### Component Integration

```typescript
function MyComponent() {
  const {fpi} = useFpi();
  const [data, setData] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const result = await fpi.executeGQL(MY_QUERY, {});
      setData(result.data);
    };
    loadData();
  }, [fpi]);

  return <div>{/* render data */}</div>;
}
```

## Best Practices

1. **Always use hooks**: Use `useFpi()` instead of direct context access
2. **Handle loading states**: Check `isLoading` before rendering data
3. **Error boundaries**: Wrap components with error boundaries
4. **Query optimization**: Use specific queries instead of fetching all data
5. **Cache utilization**: Leverage built-in caching for better performance
6. **Type safety**: Use TypeScript interfaces for all data structures

## Troubleshooting

### Common Issues

1. **Client not initialized**

   - Ensure FPI provider is properly set up
   - Check initialization parameters
   - Verify network connectivity

2. **Query failures**

   - Validate query syntax
   - Check authentication tokens
   - Review error messages

3. **Performance issues**
   - Monitor cache usage
   - Optimize query patterns
   - Check network requests

### Debug Tools

- Redux DevTools for state inspection
- Network tab for API calls
- Console logging for debugging
- Error tracking for production issues
