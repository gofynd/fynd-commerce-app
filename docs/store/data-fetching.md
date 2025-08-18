# Data Fetching

## Overview

The Fynd Commerce App uses GraphQL for all data fetching operations. The data fetching system is built around the FPI client and provides efficient, type-safe, and cached data access.

## GraphQL Query Structure

All GraphQL queries are organized in the `src/graphql/queries/` directory:

```
src/graphql/queries/
├── application-config.query.ts  # Application configuration queries
├── auth.query.ts               # Authentication queries
├── platform-config.query.ts    # Platform configuration queries
├── theme.query.ts              # Theme-related queries
└── user.query.ts               # User data queries
```

## Core Queries

### 1. Platform Configuration Query

**File**: `platform-config.query.ts`

Fetches platform-level configuration including login settings, UI preferences, and feature flags.

```typescript
export const PLATFORM_CONFIG_QUERY = `
  query platformConfig($name: String) {
    platformConfig(name: $name) {
      id
      active
      login {
        otp
        password
      }
      look_and_feel {
        background_color
        card_position
      }
      session_config {
        duration
        type
        is_rolling
      }
      // ... other fields
    }
  }
`;
```

**Usage**:

```typescript
const result = await fpi.executeGQL(PLATFORM_CONFIG_QUERY, {});
const platformConfig = result.data.platformConfig;
```

### 2. Theme Queries

**File**: `theme.query.ts`

#### Applied Theme Query

Fetches the currently applied theme for the application.

```typescript
export const APPLIED_THEME_QUERY = `query appliedTheme {
  appliedTheme {
    id
    name
    styles
    config {
      current
    }
    available_sections {
      blocks
      label
      name
      props
    }
    // ... other fields
  }
}`;
```

#### Theme Configuration Query

Fetches detailed theme configuration including pages and sections.

```typescript
export const THEME_CONFIG_QUERY = `query theme($themeId: String!) {
  theme(themeId: $themeId) {
    preview_theme {
      id
      styles
      config {
        list {
          global_config
          name
        }
      }
    }
    theme_pages {
      id
      path
      props
      sections {
        // ... section details
      }
    }
  }
}`;
```

**Usage**:

```typescript
// Get applied theme
const appliedTheme = await fpi.executeGQL(APPLIED_THEME_QUERY, {});

// Get theme configuration
if (appliedTheme.data.appliedTheme?.id) {
  const themeConfig = await fpi.executeGQL(THEME_CONFIG_QUERY, {
    themeId: appliedTheme.data.appliedTheme.id,
  });
}
```

### 3. Application Configuration Query

**File**: `application-config.query.ts`

Fetches application-specific configuration including currencies, integration tokens, and contact information.

```typescript
export const GLOBAL_DATA = `query ApplicationConfiguration {
  platformConfig {
    // ... platform config fields
  }
  applicationConfiguration {
    app_currencies {
      default_currency {
        code  
      }
    }
    integration_tokens {
      tokens {
        fynd_rewards {
          credentials {
            public_key
          }
        }
        google_map {
          credentials {
            api_key
          }
        }
      }
    }
    contact_info {
      address {
        address_line
        city
        country
      }
    }
  }
}`;
```

**Usage**:

```typescript
const globalData = await fpi.executeGQL(GLOBAL_DATA, {});
const {platformConfig, applicationConfiguration} = globalData.data;
```

### 4. User Data Query

**File**: `user.query.ts`

Fetches user profile information and followed listings.

```typescript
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
}`;
```

**Usage**:

```typescript
const userData = await fpi.executeGQL(USER_DATA_QUERY, {});
const {user, followedListing} = userData.data;
```

### 5. Authentication Queries

**File**: `auth.query.ts`

Handles authentication-related operations including login, registration, and password management.

```typescript
// Login with OTP
export const LOGIN_OTP_QUERY = `mutation loginOTP($phone: String!, $otp: String!) {
  loginOTP(phone: $phone, otp: $otp) {
    success
    token
    user {
      id
      first_name
    }
  }
}`;

// Login with password
export const LOGIN_PASSWORD_QUERY = `mutation loginPassword($email: String!, $password: String!) {
  loginPassword(email: $email, password: $password) {
    success
    token
    user {
      id
      first_name
    }
  }
}`;
```

**Usage**:

```typescript
// Login with OTP
const loginResult = await fpi.executeGQL(LOGIN_OTP_QUERY, {
  phone: '+1234567890',
  otp: '123456',
});

// Login with password
const passwordResult = await fpi.executeGQL(LOGIN_PASSWORD_QUERY, {
  email: 'user@example.com',
  password: 'password123',
});
```

## Data Fetching Patterns

### 1. Initial Data Loading

The application follows a specific sequence for loading initial data:

```typescript
async function loadInitialData(fpi) {
  try {
    // 1. Load platform configuration
    await fpi.executeGQL(PLATFORM_CONFIG_QUERY, {});

    // 2. Load applied theme
    const appliedThemeData = await fpi.executeGQL(APPLIED_THEME_QUERY, {});

    // 3. Load theme configuration if available
    if (appliedThemeData?.data?.appliedTheme?.id) {
      await fpi.executeGQL(THEME_CONFIG_QUERY, {
        themeId: appliedThemeData.data.appliedTheme.id,
      });
    }

    // 4. Load global application data
    await fpi.executeGQL(GLOBAL_DATA, {});

    // 5. Load user data
    await fpi.executeGQL(USER_DATA_QUERY, {});
  } catch (error) {
    Logger.error('Failed to load initial data', {error});
    throw error;
  }
}
```

### 2. Conditional Data Loading

Load data based on specific conditions:

```typescript
async function loadConditionalData(fpi, conditions) {
  const queries = [];

  if (conditions.loadUserData) {
    queries.push(fpi.executeGQL(USER_DATA_QUERY, {}));
  }

  if (conditions.loadThemeData) {
    queries.push(fpi.executeGQL(APPLIED_THEME_QUERY, {}));
  }

  const results = await Promise.all(queries);
  return results;
}
```

### 3. Sequential Data Loading

Load data in a specific order when dependencies exist:

```typescript
async function loadSequentialData(fpi) {
  // First, get the theme ID
  const appliedTheme = await fpi.executeGQL(APPLIED_THEME_QUERY, {});
  const themeId = appliedTheme.data.appliedTheme?.id;

  if (!themeId) {
    throw new Error('No theme ID available');
  }

  // Then, load theme configuration using the ID
  const themeConfig = await fpi.executeGQL(THEME_CONFIG_QUERY, {
    themeId,
  });

  return {appliedTheme, themeConfig};
}
```

### 4. Parallel Data Loading

Load independent data in parallel for better performance:

```typescript
async function loadParallelData(fpi) {
  const [platformConfig, globalData] = await Promise.all([
    fpi.executeGQL(PLATFORM_CONFIG_QUERY, {}),
    fpi.executeGQL(GLOBAL_DATA, {}),
  ]);

  return {platformConfig, globalData};
}
```

## Error Handling

### Query-Level Error Handling

```typescript
async function executeQueryWithErrorHandling(fpi, query, variables) {
  try {
    const result = await fpi.executeGQL(query, variables);

    if (result.errors) {
      Logger.error('GraphQL errors', {errors: result.errors});
      throw new Error('GraphQL query failed');
    }

    return result.data;
  } catch (error) {
    Logger.error('Query execution failed', {
      query,
      variables,
      error: error.message,
    });
    throw error;
  }
}
```

### Retry Logic

```typescript
async function executeQueryWithRetry(fpi, query, variables, maxRetries = 3) {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fpi.executeGQL(query, variables);
    } catch (error) {
      lastError = error;
      Logger.warn(`Query attempt ${attempt} failed`, {error: error.message});

      if (attempt < maxRetries) {
        // Wait before retrying (exponential backoff)
        await new Promise(resolve =>
          setTimeout(resolve, Math.pow(2, attempt) * 1000),
        );
      }
    }
  }

  throw lastError;
}
```

## Caching Strategy

### Automatic Caching

The FPI client automatically caches query results:

```typescript
// First call - fetches from network
const result1 = await fpi.executeGQL(USER_DATA_QUERY, {});

// Second call - returns cached result
const result2 = await fpi.executeGQL(USER_DATA_QUERY, {});
```

### Cache Invalidation

```typescript
// After user data changes, invalidate cache
await fpi.executeGQL(USER_DATA_QUERY, {}); // This will fetch fresh data
```

### Manual Cache Management

```typescript
// Clear specific cache entries
fpi.store.dispatch({
  type: 'CLEAR_CACHE',
  payload: {query: USER_DATA_QUERY},
});

// Clear all cache
fpi.store.dispatch({type: 'CLEAR_ALL_CACHE'});
```

## Performance Optimization

### 1. Query Optimization

Use specific fields instead of fetching all data:

```typescript
// Good - specific fields
const USER_BASIC_QUERY = `query User {
  user {
    logged_in_user {
      id
      first_name
      last_name
    }
  }
}`;

// Avoid - fetching all fields
const USER_FULL_QUERY = `query User {
  user {
    logged_in_user {
      # ... all fields
    }
  }
}`;
```

### 2. Batch Queries

Combine multiple queries into a single request:

```typescript
const BATCH_QUERY = `query BatchData {
  user {
    logged_in_user {
      id
      first_name
    }
  }
  platformConfig {
    id
    active
  }
}`;
```

### 3. Pagination

Use pagination for large datasets:

```typescript
const PAGINATED_QUERY = `query Products($page: Int!, $limit: Int!) {
  products(page: $page, limit: $limit) {
    items {
      id
      name
    }
    page {
      current
      has_next
      total
    }
  }
}`;
```

## Type Safety

### TypeScript Interfaces

Define interfaces for query results:

```typescript
interface UserData {
  user: {
    logged_in_user: {
      id: string;
      first_name: string;
      last_name: string;
      emails: Array<{
        email: string;
        verified: boolean;
      }>;
    };
    has_password: {
      result: boolean;
    };
  };
}

// Usage
const result = await fpi.executeGQL(USER_DATA_QUERY, {});
const userData: UserData = result.data;
```

### Query Variables

Type query variables for better safety:

```typescript
interface ThemeConfigVariables {
  themeId: string;
}

const result = await fpi.executeGQL(THEME_CONFIG_QUERY, {
  themeId: 'theme-123',
} as ThemeConfigVariables);
```

## Testing

### Mock Queries

```typescript
// Mock FPI client for testing
const mockFpi = {
  executeGQL: jest.fn().mockResolvedValue({
    data: {
      user: {
        logged_in_user: {
          id: 'user-123',
          first_name: 'John',
        },
      },
    },
  }),
};
```

### Query Testing

```typescript
describe('Data Fetching', () => {
  it('should fetch user data successfully', async () => {
    const {fpi} = useFpi();
    const result = await fpi.executeGQL(USER_DATA_QUERY, {});

    expect(result.data.user.logged_in_user).toBeDefined();
    expect(result.data.user.logged_in_user.id).toBe('user-123');
  });
});
```

## Best Practices

1. **Use specific queries**: Only fetch the data you need
2. **Handle errors gracefully**: Always implement error handling
3. **Implement loading states**: Show loading indicators during data fetching
4. **Cache appropriately**: Leverage built-in caching for better performance
5. **Type your data**: Use TypeScript interfaces for type safety
6. **Test your queries**: Write tests for critical data fetching logic
7. **Monitor performance**: Track query execution times and optimize slow queries
8. **Use pagination**: For large datasets, implement pagination
9. **Batch when possible**: Combine related queries into single requests
10. **Validate responses**: Always validate query responses before using data
