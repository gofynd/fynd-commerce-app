# Query Patterns

## Overview

This document outlines common query patterns and best practices for working with the FPI client and GraphQL queries in the Fynd Commerce App.

## Common Query Patterns

### 1. Initialization Pattern

Used during app startup to load essential configuration data.

```typescript
async function initializeApp(fpi) {
  const initializationQueries = [
    fpi.executeGQL(PLATFORM_CONFIG_QUERY, {}),
    fpi.executeGQL(APPLIED_THEME_QUERY, {}),
    fpi.executeGQL(GLOBAL_DATA, {}),
    fpi.executeGQL(USER_DATA_QUERY, {}),
  ];

  try {
    const results = await Promise.all(initializationQueries);
    return {
      platformConfig: results[0].data.platformConfig,
      appliedTheme: results[1].data.appliedTheme,
      globalData: results[2].data,
      userData: results[3].data,
    };
  } catch (error) {
    Logger.error('App initialization failed', {error});
    throw error;
  }
}
```

### 2. Conditional Loading Pattern

Load data based on specific conditions or user state.

```typescript
async function loadConditionalData(fpi, userState) {
  const queries = [];

  // Always load platform config
  queries.push(fpi.executeGQL(PLATFORM_CONFIG_QUERY, {}));

  // Load user data only if user is authenticated
  if (userState.isAuthenticated) {
    queries.push(fpi.executeGQL(USER_DATA_QUERY, {}));
  }

  // Load theme data only if theme is available
  if (userState.hasTheme) {
    queries.push(fpi.executeGQL(APPLIED_THEME_QUERY, {}));
  }

  const results = await Promise.all(queries);
  return results;
}
```

### 3. Sequential Loading Pattern

Load data in a specific order when dependencies exist.

```typescript
async function loadSequentialData(fpi) {
  // Step 1: Get applied theme
  const appliedThemeResult = await fpi.executeGQL(APPLIED_THEME_QUERY, {});
  const themeId = appliedThemeResult.data.appliedTheme?.id;

  if (!themeId) {
    throw new Error('No theme ID available');
  }

  // Step 2: Load theme configuration using the theme ID
  const themeConfigResult = await fpi.executeGQL(THEME_CONFIG_QUERY, {
    themeId,
  });

  // Step 3: Load theme pages if available
  const themePages = themeConfigResult.data.theme?.theme_pages || [];

  return {
    appliedTheme: appliedThemeResult.data.appliedTheme,
    themeConfig: themeConfigResult.data.theme,
    themePages,
  };
}
```

### 4. Retry Pattern

Implement retry logic for unreliable network conditions.

```typescript
async function executeQueryWithRetry(fpi, query, variables, options = {}) {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    maxDelay = 10000,
    shouldRetry = error => true,
  } = options;

  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fpi.executeGQL(query, variables);
    } catch (error) {
      lastError = error;

      if (!shouldRetry(error) || attempt === maxRetries) {
        throw error;
      }

      // Exponential backoff with jitter
      const delay = Math.min(
        baseDelay * Math.pow(2, attempt - 1) + Math.random() * 1000,
        maxDelay,
      );

      Logger.warn(`Query attempt ${attempt} failed, retrying in ${delay}ms`, {
        error: error.message,
        attempt,
        maxRetries,
      });

      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}
```

### 5. Cache-First Pattern

Use cached data when available, fallback to network.

```typescript
async function loadDataWithCache(fpi, query, variables) {
  // Check if data exists in cache
  const cachedData = fpi.store.getState().cache[query];

  if (cachedData && !isExpired(cachedData.timestamp)) {
    Logger.debug('Returning cached data', {query});
    return cachedData.data;
  }

  // Fetch fresh data from network
  const result = await fpi.executeGQL(query, variables);

  // Update cache
  fpi.store.dispatch({
    type: 'UPDATE_CACHE',
    payload: {
      query,
      data: result.data,
      timestamp: Date.now(),
    },
  });

  return result.data;
}
```

### 6. Optimistic Update Pattern

Update UI immediately, then sync with server.

```typescript
async function updateUserProfile(fpi, userData) {
  // Optimistic update
  const optimisticData = {
    ...userData,
    isOptimistic: true,
  };

  fpi.store.dispatch({
    type: 'UPDATE_USER_PROFILE',
    payload: optimisticData,
  });

  try {
    // Actual server update
    const result = await fpi.executeGQL(UPDATE_USER_PROFILE_QUERY, {
      userData,
    });

    // Replace optimistic data with real data
    fpi.store.dispatch({
      type: 'UPDATE_USER_PROFILE',
      payload: result.data.updateUserProfile,
    });

    return result.data;
  } catch (error) {
    // Revert optimistic update on error
    fpi.store.dispatch({
      type: 'REVERT_USER_PROFILE',
      payload: userData,
    });

    throw error;
  }
}
```

### 7. Batch Query Pattern

Combine multiple related queries into a single request.

```typescript
const BATCH_USER_DATA_QUERY = `query BatchUserData {
  user {
    logged_in_user {
      id
      first_name
      last_name
      emails {
        email
        verified
      }
      phone_numbers {
        phone
        verified
      }
    }
    has_password {
      result
    }
  }
  followedListing(collectionType: "products") {
    items {
      uid
    }
    page {
      current
      has_next
      item_total
    }
  }
  userPreferences {
    theme
    language
    notifications
  }
}`;

async function loadBatchUserData(fpi) {
  const result = await fpi.executeGQL(BATCH_USER_DATA_QUERY, {});
  return {
    user: result.data.user,
    followedListing: result.data.followedListing,
    preferences: result.data.userPreferences,
  };
}
```

### 8. Pagination Pattern

Handle large datasets with pagination.

```typescript
async function loadPaginatedData(fpi, query, variables, pageSize = 20) {
  let allData = [];
  let hasNextPage = true;
  let currentPage = 1;

  while (hasNextPage) {
    const result = await fpi.executeGQL(query, {
      ...variables,
      page: currentPage,
      limit: pageSize,
    });

    const {items, page} = result.data.products;
    allData = [...allData, ...items];

    hasNextPage = page.has_next;
    currentPage = page.current + 1;

    // Optional: Add delay to prevent overwhelming the server
    if (hasNextPage) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  return allData;
}
```

### 9. Error Boundary Pattern

Handle errors gracefully at the component level.

```typescript
class QueryErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {hasError: false, error: null};
  }

  static getDerivedStateFromError(error) {
    return {hasError: true, error};
  }

  componentDidCatch(error, errorInfo) {
    Logger.error('Query error boundary caught error', {
      error: error.message,
      errorInfo,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          error={this.state.error}
          onRetry={() => this.setState({hasError: false, error: null})}
        />
      );
    }

    return this.props.children;
  }
}
```

### 10. Loading State Pattern

Manage loading states for better UX.

```typescript
function useQueryWithLoading(fpi, query, variables) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const executeQuery = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await fpi.executeGQL(query, variables);

        if (isMounted) {
          setData(result.data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      }
    };

    executeQuery();

    return () => {
      isMounted = false;
    };
  }, [fpi, query, JSON.stringify(variables)]);

  return {data, loading, error};
}
```

## Best Practices

### 1. Query Organization

Organize queries by domain and complexity:

```typescript
// Simple queries
export const SIMPLE_QUERIES = {
  USER_BASIC: `query UserBasic { ... }`,
  PLATFORM_CONFIG: `query PlatformConfig { ... }`,
};

// Complex queries
export const COMPLEX_QUERIES = {
  USER_FULL_PROFILE: `query UserFullProfile { ... }`,
  THEME_WITH_SECTIONS: `query ThemeWithSections { ... }`,
};

// Mutations
export const MUTATIONS = {
  UPDATE_USER: `mutation UpdateUser { ... }`,
  CREATE_ORDER: `mutation CreateOrder { ... }`,
};
```

### 2. Variable Validation

Validate query variables before execution:

```typescript
function validateQueryVariables(variables, schema) {
  const errors = [];

  for (const [key, value] of Object.entries(variables)) {
    if (schema[key]?.required && !value) {
      errors.push(`${key} is required`);
    }

    if (schema[key]?.type && typeof value !== schema[key].type) {
      errors.push(`${key} must be of type ${schema[key].type}`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid query variables: ${errors.join(', ')}`);
  }
}

// Usage
const variables = {userId: '123', includeDetails: true};
validateQueryVariables(variables, {
  userId: {required: true, type: 'string'},
  includeDetails: {required: false, type: 'boolean'},
});
```

### 3. Response Normalization

Normalize GraphQL responses for consistent data structure:

```typescript
function normalizeUserResponse(data) {
  const user = data.user?.logged_in_user;

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: `${user.first_name} ${user.last_name}`.trim(),
    email: user.emails?.find(e => e.primary)?.email || '',
    phone: user.phone_numbers?.find(p => p.primary)?.phone || '',
    isVerified: user.emails?.some(e => e.verified) || false,
  };
}
```

### 4. Error Classification

Classify errors for appropriate handling:

```typescript
function classifyError(error) {
  if (error.networkError) {
    return 'NETWORK_ERROR';
  }

  if (
    error.graphQLErrors?.some(e => e.extensions?.code === 'UNAUTHENTICATED')
  ) {
    return 'AUTHENTICATION_ERROR';
  }

  if (error.graphQLErrors?.some(e => e.extensions?.code === 'FORBIDDEN')) {
    return 'AUTHORIZATION_ERROR';
  }

  if (
    error.graphQLErrors?.some(e => e.extensions?.code === 'VALIDATION_ERROR')
  ) {
    return 'VALIDATION_ERROR';
  }

  return 'UNKNOWN_ERROR';
}
```

### 5. Performance Monitoring

Monitor query performance for optimization:

```typescript
async function executeQueryWithMonitoring(fpi, query, variables) {
  const startTime = performance.now();

  try {
    const result = await fpi.executeGQL(query, variables);

    const duration = performance.now() - startTime;
    Logger.info('Query executed successfully', {
      query: query.substring(0, 50) + '...',
      duration: `${duration.toFixed(2)}ms`,
      variables,
    });

    return result;
  } catch (error) {
    const duration = performance.now() - startTime;
    Logger.error('Query execution failed', {
      query: query.substring(0, 50) + '...',
      duration: `${duration.toFixed(2)}ms`,
      error: error.message,
      variables,
    });

    throw error;
  }
}
```

## Anti-Patterns to Avoid

### 1. N+1 Query Problem

❌ **Avoid**: Multiple queries in a loop

```typescript
// Bad - N+1 problem
const users = await fpi.executeGQL(GET_USERS_QUERY, {});
for (const user of users.data.users) {
  const profile = await fpi.executeGQL(GET_USER_PROFILE_QUERY, {
    userId: user.id,
  });
}
```

✅ **Prefer**: Single query with all data

```typescript
// Good - Single query
const result = await fpi.executeGQL(GET_USERS_WITH_PROFILES_QUERY, {});
```

### 2. Over-fetching Data

❌ **Avoid**: Fetching unnecessary fields

```typescript
// Bad - Over-fetching
const USER_FULL_QUERY = `query User {
  user {
    logged_in_user {
      id
      first_name
      last_name
      emails { email verified primary }
      phone_numbers { phone verified primary }
      addresses { street city country }
      preferences { theme language notifications }
      # ... many more fields
    }
  }
}`;
```

✅ **Prefer**: Fetch only needed fields

```typescript
// Good - Specific fields
const USER_BASIC_QUERY = `query User {
  user {
    logged_in_user {
      id
      first_name
      last_name
    }
  }
}`;
```

### 3. Ignoring Loading States

❌ **Avoid**: Not handling loading states

```typescript
// Bad - No loading state
function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fpi.executeGQL(USER_QUERY, {}).then(result => {
      setUser(result.data.user);
    });
  }, []);

  return <div>{user.name}</div>; // Will crash if user is null
}
```

✅ **Prefer**: Proper loading state handling

```typescript
// Good - Loading state handled
function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fpi
      .executeGQL(USER_QUERY, {})
      .then(result => {
        setUser(result.data.user);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!user) return <div>User not found</div>;

  return <div>{user.name}</div>;
}
```

### 4. Not Caching Results

❌ **Avoid**: Always fetching fresh data

```typescript
// Bad - No caching
function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Always fetches from network
    fpi.executeGQL(PRODUCTS_QUERY, {}).then(result => {
      setProducts(result.data.products);
    });
  }, []);
}
```

✅ **Prefer**: Leverage built-in caching

```typescript
// Good - Uses caching
function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Uses cached data when available
    fpi.executeGQL(PRODUCTS_QUERY, {}).then(result => {
      setProducts(result.data.products);
    });
  }, []);
}
```

## Testing Patterns

### 1. Mock FPI Client

```typescript
const createMockFpi = (mockData = {}) => ({
  executeGQL: jest.fn().mockImplementation((query, variables) => {
    // Return mock data based on query
    if (query.includes('user')) {
      return Promise.resolve({
        data: mockData.user || {user: {logged_in_user: {id: '123'}}},
      });
    }

    return Promise.resolve({data: mockData.default || {}});
  }),
  store: {
    getState: jest.fn().mockReturnValue({}),
    dispatch: jest.fn(),
  },
});
```

### 2. Query Testing

```typescript
describe('User Queries', () => {
  it('should fetch user data successfully', async () => {
    const mockFpi = createMockFpi({
      user: {
        user: {
          logged_in_user: {
            id: 'user-123',
            first_name: 'John',
            last_name: 'Doe',
          },
        },
      },
    });

    const result = await mockFpi.executeGQL(USER_DATA_QUERY, {});

    expect(result.data.user.logged_in_user.id).toBe('user-123');
    expect(mockFpi.executeGQL).toHaveBeenCalledWith(USER_DATA_QUERY, {});
  });
});
```

### 3. Error Testing

```typescript
describe('Error Handling', () => {
  it('should handle network errors gracefully', async () => {
    const mockFpi = createMockFpi();
    mockFpi.executeGQL.mockRejectedValue(new Error('Network error'));

    await expect(mockFpi.executeGQL(USER_DATA_QUERY, {})).rejects.toThrow(
      'Network error',
    );
  });
});
```
