# Best Practices

## Overview

This document outlines the best practices for working with the store and data fetching system in the Fynd Commerce App. Following these practices ensures maintainable, performant, and reliable code.

## Store Management Best Practices

### 1. Use Custom Hooks for Store Access

Always use the provided custom hooks instead of directly accessing the store.

✅ **Good**:

```typescript
import {useFpi} from '../shared/hooks/use-fpi';

function MyComponent() {
  const {fpi} = useFpi();
  const userData = fpi.store.getState().user;

  return <div>{userData.logged_in_user?.first_name}</div>;
}
```

❌ **Avoid**:

```typescript
import {useContext} from 'react';
import {FpiContext} from '../shared/providers/fpi-provider';

function MyComponent() {
  const context = useContext(FpiContext);
  const userData = context.fpi.store.getState().user;

  return <div>{userData.logged_in_user?.first_name}</div>;
}
```

### 2. Handle Loading States Properly

Always check loading states before rendering data.

✅ **Good**:

```typescript
function UserProfile() {
  const {fpi} = useFpi();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        const result = await fpi.executeGQL(USER_DATA_QUERY, {});
        setUser(result.data.user);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [fpi]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!user) return <div>No user data available</div>;

  return <div>{user.logged_in_user.first_name}</div>;
}
```

❌ **Avoid**:

```typescript
function UserProfile() {
  const {fpi} = useFpi();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fpi.executeGQL(USER_DATA_QUERY, {}).then(result => {
      setUser(result.data.user);
    });
  }, [fpi]);

  return <div>{user?.logged_in_user?.first_name}</div>; // Could be undefined
}
```

### 3. Implement Error Boundaries

Wrap components with error boundaries to catch and handle errors gracefully.

✅ **Good**:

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

// Usage
<QueryErrorBoundary>
  <UserProfile />
</QueryErrorBoundary>;
```

### 4. Use TypeScript for Type Safety

Define proper TypeScript interfaces for all data structures.

✅ **Good**:

```typescript
interface User {
  id: string;
  first_name: string;
  last_name: string;
  emails: Array<{
    email: string;
    verified: boolean;
    primary: boolean;
  }>;
}

interface UserData {
  user: {
    logged_in_user: User;
    has_password: {
      result: boolean;
    };
  };
}

function UserProfile() {
  const {fpi} = useFpi();
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    fpi.executeGQL(USER_DATA_QUERY, {}).then(result => {
      setUserData(result.data as UserData);
    });
  }, [fpi]);

  return <div>{userData?.user.logged_in_user.first_name}</div>;
}
```

## Data Fetching Best Practices

### 1. Optimize Query Performance

Use specific fields and avoid over-fetching data.

✅ **Good**:

```typescript
// Specific query for user basic info
const USER_BASIC_QUERY = `query UserBasic {
  user {
    logged_in_user {
      id
      first_name
      last_name
    }
  }
}`;

// Specific query for user profile
const USER_PROFILE_QUERY = `query UserProfile {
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
  }
}`;
```

❌ **Avoid**:

```typescript
// Fetching all user data everywhere
const USER_ALL_QUERY = `query UserAll {
  user {
    logged_in_user {
      id
      first_name
      last_name
      emails { email verified primary }
      phone_numbers { phone verified primary }
      addresses { street city country }
      preferences { theme language notifications }
      orders { id status items }
      # ... many more fields
    }
  }
}`;
```

### 2. Implement Proper Caching

Leverage the built-in caching system and implement custom caching when needed.

✅ **Good**:

```typescript
// Use built-in caching
const result = await fpi.executeGQL(USER_DATA_QUERY, {});

// Custom cache implementation
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function useCachedQuery(fpi, query, variables) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cacheKey = `${query}-${JSON.stringify(variables)}`;
    const cached = localStorage.getItem(cacheKey);

    if (cached) {
      const {data: cachedData, timestamp} = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_DURATION) {
        setData(cachedData);
        setLoading(false);
        return;
      }
    }

    fpi.executeGQL(query, variables).then(result => {
      setData(result.data);
      localStorage.setItem(
        cacheKey,
        JSON.stringify({
          data: result.data,
          timestamp: Date.now(),
        }),
      );
      setLoading(false);
    });
  }, [fpi, query, JSON.stringify(variables)]);

  return {data, loading};
}
```

### 3. Handle Network Errors Gracefully

Implement comprehensive error handling for different types of errors.

✅ **Good**:

```typescript
async function executeQueryWithErrorHandling(fpi, query, variables) {
  try {
    const result = await fpi.executeGQL(query, variables);

    if (result.errors) {
      const errorMessages = result.errors.map(e => e.message).join(', ');
      throw new Error(`GraphQL errors: ${errorMessages}`);
    }

    return result.data;
  } catch (error) {
    if (error.networkError) {
      Logger.error('Network error occurred', {error: error.message});
      throw new Error(
        'Network connectivity issue. Please check your connection.',
      );
    }

    if (
      error.graphQLErrors?.some(e => e.extensions?.code === 'UNAUTHENTICATED')
    ) {
      Logger.warn('User authentication required');
      // Redirect to login or refresh token
      throw new Error('Please log in to continue.');
    }

    Logger.error('Query execution failed', {
      query,
      variables,
      error: error.message,
    });
    throw error;
  }
}
```

### 4. Use Retry Logic for Unreliable Operations

Implement retry logic for operations that might fail due to network issues.

✅ **Good**:

```typescript
async function executeQueryWithRetry(fpi, query, variables, options = {}) {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    shouldRetry = error =>
      !error.graphQLErrors?.some(e => e.extensions?.code === 'UNAUTHENTICATED'),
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

      const delay = baseDelay * Math.pow(2, attempt - 1);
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

## Performance Best Practices

### 1. Implement Pagination for Large Datasets

Use pagination to handle large datasets efficiently.

✅ **Good**:

```typescript
function usePaginatedData(fpi, query, variables, pageSize = 20) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const result = await fpi.executeGQL(query, {
        ...variables,
        page,
        limit: pageSize,
      });

      const {items, page: pageInfo} = result.data.products;
      setData(prev => [...prev, ...items]);
      setHasMore(pageInfo.has_next);
      setPage(prev => prev + 1);
    } catch (error) {
      Logger.error('Failed to load more data', {error});
    } finally {
      setLoading(false);
    }
  }, [fpi, query, variables, page, pageSize, loading, hasMore]);

  return {data, loading, hasMore, loadMore};
}
```

### 2. Debounce Search Queries

Implement debouncing for search queries to avoid excessive API calls.

✅ **Good**:

```typescript
import {useMemo} from 'react';
import {debounce} from 'lodash';

function useSearchQuery(fpi, query, variables) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const debouncedSearch = useMemo(
    () =>
      debounce(async term => {
        if (!term.trim()) {
          setResults([]);
          return;
        }

        setLoading(true);
        try {
          const result = await fpi.executeGQL(query, {
            ...variables,
            search: term,
          });
          setResults(result.data.searchResults);
        } catch (error) {
          Logger.error('Search failed', {error});
          setResults([]);
        } finally {
          setLoading(false);
        }
      }, 300),
    [fpi, query, variables],
  );

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  return {searchTerm, setSearchTerm, results, loading};
}
```

### 3. Optimize Re-renders

Use React.memo and useMemo to prevent unnecessary re-renders.

✅ **Good**:

```typescript
const UserList = React.memo(({users, onUserSelect}) => {
  const sortedUsers = useMemo(
    () => users.sort((a, b) => a.first_name.localeCompare(b.first_name)),
    [users],
  );

  return (
    <div>
      {sortedUsers.map(user => (
        <UserItem key={user.id} user={user} onSelect={onUserSelect} />
      ))}
    </div>
  );
});

const UserItem = React.memo(({user, onSelect}) => (
  <div onClick={() => onSelect(user)}>
    {user.first_name} {user.last_name}
  </div>
));
```

## Security Best Practices

### 1. Validate Input Data

Always validate input data before sending to the server.

✅ **Good**:

```typescript
function validateUserInput(userData) {
  const errors = [];

  if (!userData.first_name?.trim()) {
    errors.push('First name is required');
  }

  if (!userData.email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    errors.push('Valid email is required');
  }

  if (userData.phone && !userData.phone.match(/^\+?[\d\s-()]+$/)) {
    errors.push('Valid phone number is required');
  }

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return userData;
}

// Usage
try {
  const validatedData = validateUserInput(userData);
  await fpi.executeGQL(UPDATE_USER_QUERY, {userData: validatedData});
} catch (error) {
  setError(error.message);
}
```

### 2. Handle Sensitive Data Securely

Never log or expose sensitive data.

✅ **Good**:

```typescript
// Sanitize data before logging
Logger.info('User data updated', {
  userId: userData.id,
  hasEmail: !!userData.email,
  hasPhone: !!userData.phone,
  // Don't log actual email or phone
});

// Secure token handling
const token = await fpi.executeGQL(LOGIN_QUERY, {credentials});
// Store token securely (e.g., in secure storage)
await SecureStore.setItemAsync('auth_token', token.data.login.token);
```

❌ **Avoid**:

```typescript
// Don't log sensitive data
Logger.info('User data updated', {
  userId: userData.id,
  email: userData.email, // Don't log email
  phone: userData.phone, // Don't log phone
});
```

## Testing Best Practices

### 1. Mock FPI Client for Testing

Create comprehensive mocks for testing.

✅ **Good**:

```typescript
const createMockFpi = (mockData = {}) => ({
  executeGQL: jest.fn().mockImplementation((query, variables) => {
    // Return different mock data based on query
    if (query.includes('user')) {
      return Promise.resolve({
        data: mockData.user || {
          user: {
            logged_in_user: {
              id: 'test-user-123',
              first_name: 'Test',
              last_name: 'User',
            },
          },
        },
      });
    }

    if (query.includes('theme')) {
      return Promise.resolve({
        data: mockData.theme || {
          appliedTheme: {
            id: 'test-theme-123',
            name: 'Test Theme',
          },
        },
      });
    }

    return Promise.resolve({data: mockData.default || {}});
  }),
  store: {
    getState: jest.fn().mockReturnValue(mockData.storeState || {}),
    dispatch: jest.fn(),
  },
});
```

### 2. Test Error Scenarios

Test both success and error scenarios.

✅ **Good**:

```typescript
describe('User Profile', () => {
  it('should handle network errors gracefully', async () => {
    const mockFpi = createMockFpi();
    mockFpi.executeGQL.mockRejectedValue(new Error('Network error'));

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByText(/network error/i)).toBeInTheDocument();
    });
  });

  it('should handle authentication errors', async () => {
    const mockFpi = createMockFpi();
    mockFpi.executeGQL.mockRejectedValue({
      graphQLErrors: [{extensions: {code: 'UNAUTHENTICATED'}}],
    });

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByText(/please log in/i)).toBeInTheDocument();
    });
  });
});
```

### 3. Test Loading States

Ensure loading states are properly tested.

✅ **Good**:

```typescript
describe('Data Loading', () => {
  it('should show loading state while fetching data', async () => {
    const mockFpi = createMockFpi();
    let resolveQuery;
    const queryPromise = new Promise(resolve => {
      resolveQuery = resolve;
    });
    mockFpi.executeGQL.mockReturnValue(queryPromise);

    render(<UserProfile />);

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();

    resolveQuery({data: {user: {logged_in_user: {first_name: 'John'}}}});

    await waitFor(() => {
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
      expect(screen.getByText('John')).toBeInTheDocument();
    });
  });
});
```

## Code Organization Best Practices

### 1. Separate Concerns

Keep data fetching logic separate from UI components.

✅ **Good**:

```typescript
// hooks/useUserData.ts
export function useUserData() {
  const {fpi} = useFpi();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        const result = await fpi.executeGQL(USER_DATA_QUERY, {});
        setUser(result.data.user);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [fpi]);

  return {user, loading, error};
}

// components/UserProfile.tsx
export function UserProfile() {
  const {user, loading, error} = useUserData();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!user) return <div>No user data</div>;

  return <div>{user.logged_in_user.first_name}</div>;
}
```

### 2. Use Constants for Query Names

Define constants for query names to avoid typos and enable refactoring.

✅ **Good**:

```typescript
// constants/queries.ts
export const QUERY_NAMES = {
  USER_DATA: 'USER_DATA_QUERY',
  PLATFORM_CONFIG: 'PLATFORM_CONFIG_QUERY',
  THEME_CONFIG: 'THEME_CONFIG_QUERY',
} as const;

// Usage
import {QUERY_NAMES} from '../constants/queries';

Logger.info('Executing query', {queryName: QUERY_NAMES.USER_DATA});
```

### 3. Document Complex Queries

Add documentation for complex queries and their usage.

✅ **Good**:

````typescript
/**
 * Fetches user data including profile information and followed listings.
 *
 * This query is used for:
 * - User profile pages
 * - Dashboard components
 * - Account settings
 *
 * @param variables - Query variables (currently none required)
 * @returns User data with profile and followed listings
 *
 * @example
 * ```typescript
 * const result = await fpi.executeGQL(USER_DATA_QUERY, {});
 * const user = result.data.user.logged_in_user;
 * const followedItems = result.data.followedListing.items;
 * ```
 */
export const USER_DATA_QUERY = `query User {
  user {
    logged_in_user {
      id
      first_name
      last_name
      emails {
        email
        verified
      }
    }
  }
  followedListing(collectionType: "products") {
    items {
      uid
    }
  }
}`;
````

## Monitoring and Debugging Best Practices

### 1. Implement Comprehensive Logging

Use structured logging for better debugging.

✅ **Good**:

```typescript
// Log query execution
Logger.info('Executing GraphQL query', {
  query: query.substring(0, 100) + '...',
  variables,
  timestamp: new Date().toISOString(),
});

// Log successful results
Logger.info('Query executed successfully', {
  queryName: getQueryName(query),
  duration: `${duration}ms`,
  dataSize: JSON.stringify(result.data).length,
});

// Log errors with context
Logger.error('Query execution failed', {
  query: query.substring(0, 100) + '...',
  variables,
  error: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString(),
});
```

### 2. Monitor Performance Metrics

Track query performance for optimization.

✅ **Good**:

```typescript
async function executeQueryWithMetrics(fpi, query, variables) {
  const startTime = performance.now();
  const queryName = getQueryName(query);

  try {
    const result = await fpi.executeGQL(query, variables);

    const duration = performance.now() - startTime;

    // Track performance metrics
    trackMetric('query_duration', {
      query_name: queryName,
      duration_ms: duration,
      success: true,
    });

    return result;
  } catch (error) {
    const duration = performance.now() - startTime;

    trackMetric('query_duration', {
      query_name: queryName,
      duration_ms: duration,
      success: false,
      error_type: error.name,
    });

    throw error;
  }
}
```

### 3. Implement Health Checks

Monitor the health of the data fetching system.

✅ **Good**:

```typescript
async function checkDataFetchingHealth(fpi) {
  const healthChecks = [
    {
      name: 'platform_config',
      query: PLATFORM_CONFIG_QUERY,
      timeout: 5000,
    },
    {
      name: 'user_data',
      query: USER_DATA_QUERY,
      timeout: 5000,
    },
  ];

  const results = await Promise.allSettled(
    healthChecks.map(async check => {
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), check.timeout),
      );

      const queryPromise = fpi.executeGQL(check.query, {});

      return Promise.race([queryPromise, timeoutPromise]);
    }),
  );

  const healthStatus = results.map((result, index) => ({
    check: healthChecks[index].name,
    status: result.status === 'fulfilled' ? 'healthy' : 'unhealthy',
    error: result.status === 'rejected' ? result.reason.message : null,
  }));

  return healthStatus;
}
```

## Summary

Following these best practices ensures:

1. **Maintainability**: Code is easy to understand and modify
2. **Performance**: Efficient data fetching and rendering
3. **Reliability**: Robust error handling and retry logic
4. **Security**: Proper validation and secure data handling
5. **Testability**: Well-structured code that's easy to test
6. **Monitoring**: Comprehensive logging and performance tracking

Remember to:

- Always use the provided hooks and utilities
- Handle loading and error states properly
- Implement proper TypeScript types
- Test both success and error scenarios
- Monitor performance and implement optimizations
- Follow security best practices
- Document complex logic and queries
