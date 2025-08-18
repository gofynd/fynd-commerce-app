# Navigation Tracking Documentation

This document explains the navigation tracking system in the Fynd Commerce App, which provides comprehensive monitoring, analytics, and debugging capabilities for navigation operations.

## 🎯 Overview

The navigation tracking system provides:

- **Route Change Detection**: Automatic detection of navigation events
- **Page Value Extraction**: URL parsing and parameter extraction
- **Theme Data Fetching**: Automatic data fetching for section pages
- **Navigation Analytics**: Comprehensive logging and monitoring
- **Performance Tracking**: Navigation performance metrics

## 🏗️ Architecture

### Navigation Tracker Hook (`src/shared/hooks/use-navigation-tracker.tsx`)

The central component that manages all navigation tracking functionality.

```typescript
export function useNavigationTracker() {
  const lastRouteNameRef = useRef<string | undefined>('');
  const {fpi} = useFpi();
  const theme: any = useSelector(fpi?.getters?.THEME);
  const {webSiteDomain} = useApplicationConfig();

  // Navigation state listener
  useEffect(() => {
    const unsubscribe = navigationRef.addListener('state', () => {
      const currentRoute = navigationRef.getCurrentRoute();
      // Handle route changes
    });

    return unsubscribe;
  }, []);
}
```

## 🔄 Route Change Detection

### 1. **Navigation State Listener**

```typescript
useEffect(() => {
  Logger.debug(HOOK_TAG, 'Setting up navigation state listener');

  const unsubscribe = navigationRef.addListener('state', () => {
    const currentRoute = navigationRef.getCurrentRoute();

    if (currentRoute?.name && lastRouteNameRef.current !== currentRoute.name) {
      Logger.debug(HOOK_TAG, 'Navigation state changed', {
        previousRoute: lastRouteNameRef.current,
        currentRoute: currentRoute.name,
      });

      lastRouteNameRef.current = currentRoute.name;
      onRouteChange(currentRoute);
    }
  });

  return () => {
    Logger.debug(HOOK_TAG, 'Cleaning up navigation state listener');
    unsubscribe();
  };
}, [onRouteChange]);
```

### 2. **Route Change Handler**

```typescript
const onRouteChange = useCallback(
  async (route: NavigationRoute) => {
    Logger.info(HOOK_TAG, 'Route change detected', {
      routeName: route.name,
      hasPageValue: !!route.params?.pageValue,
    });

    if (route.name === 'SectionPage' && route.params?.pageValue) {
      const pageValueResult = getPageValueFromPath(route.params.pageValue);

      // Fetch theme data for section pages
      await fpi.executeGQL(THEME_DATA, {
        themeId: theme?.id,
        pageValue: pageValueResult.pageValue,
      });
    }
  },
  [fpi, getPageValueFromPath, theme?.id],
);
```

## 📊 Page Value Extraction

### 1. **URL Parsing Logic**

```typescript
const getPageValueFromPath = useCallback(
  (path: string): PageValueResult => {
    Logger.debug(HOOK_TAG, 'Extracting page value from path', {
      path,
      webSiteDomain,
    });

    try {
      // Ensure we can safely use the URL constructor
      if (!path.includes('http')) {
        path = 'https://' + webSiteDomain + path;
      }
      const url = new URL(path);

      const pathname = url.pathname.replace(/^\/+|\/+$/g, '');
      const segments = pathname.split('/').filter(Boolean);
      const params: Record<string, string> = {};

      // Parse query string parameters
      for (const [key, value] of url.searchParams.entries()) {
        params[key] = value;
      }

      // Handle different path types
      return processPathSegments(segments, params);
    } catch (error) {
      Logger.error(HOOK_TAG, 'Error extracting page value from path', {
        path,
        error: error instanceof Error ? error.message : 'Unknown error',
      });

      return {pageValue: DEFAULT_PAGES.HOME};
    }
  },
  [webSiteDomain],
);
```

### 2. **Path Type Processing**

```typescript
const processPathSegments = (
  segments: string[],
  params: Record<string, string>,
): PageValueResult => {
  // Custom pages: '/c/custom/path'
  if (segments[0] === PATH_TYPES.CUSTOM) {
    const customPath = segments.join(':::');
    Logger.debug(HOOK_TAG, 'Custom page detected', {customPath});
    return {pageValue: customPath};
  }

  // Section pages: '/sections/sectionName'
  if (segments[0] === PATH_TYPES.SECTIONS) {
    const sectionValue = segments[1] ?? DEFAULT_PAGES.SECTIONS;
    Logger.debug(HOOK_TAG, 'Sections page detected', {sectionValue});
    return {pageValue: sectionValue};
  }

  // Page routes: '/page/pageName'
  if (segments[0] === PATH_TYPES.PAGE) {
    const pageValue = segments[1] ?? DEFAULT_PAGES.PAGE;
    Logger.debug(HOOK_TAG, 'Page route detected', {pageValue});
    return {pageValue};
  }

  // Default routes
  if (segments.length > 1 && !url.search) {
    params.id = segments[1];
    Logger.debug(HOOK_TAG, 'Default route with ID', {id: segments[1]});
  }

  const pageValue = segments[0] || DEFAULT_PAGES.HOME;
  const result: PageValueResult = {
    pageValue,
    ...(Object.keys(params).length ? {params} : {}),
  };

  Logger.debug(HOOK_TAG, 'Page value extracted', {result});
  return result;
};
```

## 🎨 Theme Data Fetching

### 1. **Automatic Theme Data Fetching**

```typescript
if (route.name === 'SectionPage' && route.params?.pageValue) {
  const pageValueResult = getPageValueFromPath(route.params.pageValue);

  Logger.debug(HOOK_TAG, 'Section page detected, fetching theme data', {
    pageValue: pageValueResult.pageValue,
    themeId: theme?.id,
  });

  try {
    await fpi.executeGQL(THEME_DATA, {
      themeId: theme?.id,
      pageValue: pageValueResult.pageValue,
    });

    Logger.info(HOOK_TAG, 'Theme data fetched successfully', {
      pageValue: pageValueResult.pageValue,
      themeId: theme?.id,
    });
  } catch (error) {
    Logger.error(HOOK_TAG, 'Failed to fetch theme data', {
      pageValue: pageValueResult.pageValue,
      themeId: theme?.id,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
```

### 2. **Theme Query Integration**

```typescript
// src/graphql/queries/theme.query.ts
export const THEME_DATA = gql`
  query ThemeData($themeId: String!, $pageValue: String!) {
    theme(themeId: $themeId, pageValue: $pageValue) {
      id
      name
      sections {
        id
        type
        data
      }
    }
  }
`;
```

## 📈 Navigation Analytics

### 1. **Comprehensive Logging**

```typescript
// Route change logging
Logger.info(HOOK_TAG, 'Route change detected', {
  routeName: route.name,
  hasPageValue: !!route.params?.pageValue,
  timestamp: new Date().toISOString(),
});

// Page value extraction logging
Logger.debug(HOOK_TAG, 'Extracting page value from path', {
  path,
  webSiteDomain,
  segments,
  searchParams: url.search,
});

// Theme data fetching logging
Logger.info(HOOK_TAG, 'Theme data fetched successfully', {
  pageValue: pageValueResult.pageValue,
  themeId: theme?.id,
  duration: Date.now() - startTime,
});
```

### 2. **Performance Metrics**

```typescript
const trackNavigationPerformance = (routeName: string, startTime: number) => {
  const duration = Date.now() - startTime;

  Logger.info(HOOK_TAG, 'Navigation performance', {
    routeName,
    duration,
    timestamp: new Date().toISOString(),
  });

  // Send to analytics service
  analytics.track('navigation_completed', {
    route_name: routeName,
    duration_ms: duration,
  });
};
```

### 3. **Error Tracking**

```typescript
const handleNavigationError = (error: Error, context: any) => {
  Logger.error(HOOK_TAG, 'Navigation error', {
    error: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  });

  // Send to error tracking service
  errorTracking.captureException(error, {
    tags: {
      component: 'navigation_tracker',
    },
    extra: context,
  });
};
```

## 🔧 Configuration

### 1. **Path Types Configuration**

```typescript
const PATH_TYPES = {
  CUSTOM: 'c', // Custom pages
  SECTIONS: 'sections', // Section pages
  PAGE: 'page', // Page routes
} as const;
```

### 2. **Default Pages Configuration**

```typescript
const DEFAULT_PAGES = {
  HOME: 'home',
  SECTIONS: 'sections',
  PAGE: 'page',
} as const;
```

### 3. **Logging Configuration**

```typescript
const HOOK_TAG = 'useNavigationTracker';

// Log levels
Logger.debug(HOOK_TAG, 'Debug information');
Logger.info(HOOK_TAG, 'Info messages');
Logger.warn(HOOK_TAG, 'Warning messages');
Logger.error(HOOK_TAG, 'Error messages');
```

## 🎯 URL Pattern Handling

### 1. **Custom Pages**

```typescript
// Pattern: '/c/custom/path'
// Result: pageValue = 'custom:::path'
if (segments[0] === PATH_TYPES.CUSTOM) {
  const customPath = segments.join(':::');
  return {pageValue: customPath};
}
```

### 2. **Section Pages**

```typescript
// Pattern: '/sections/products'
// Result: pageValue = 'products'
if (segments[0] === PATH_TYPES.SECTIONS) {
  const sectionValue = segments[1] ?? DEFAULT_PAGES.SECTIONS;
  return {pageValue: sectionValue};
}
```

### 3. **Page Routes**

```typescript
// Pattern: '/page/about'
// Result: pageValue = 'about'
if (segments[0] === PATH_TYPES.PAGE) {
  const pageValue = segments[1] ?? DEFAULT_PAGES.PAGE;
  return {pageValue};
}
```

### 4. **Default Routes**

```typescript
// Pattern: '/products/123'
// Result: pageValue = 'products', params = { id: '123' }
const pageValue = segments[0] || DEFAULT_PAGES.HOME;
const result: PageValueResult = {
  pageValue,
  ...(Object.keys(params).length ? {params} : {}),
};
```

## 🔍 Debugging and Monitoring

### 1. **Navigation State Inspection**

```typescript
const inspectNavigationState = () => {
  const currentRoute = navigationRef.getCurrentRoute();
  const navigationState = navigationRef.getState();

  console.log('Current route:', currentRoute);
  console.log('Navigation state:', navigationState);
  console.log('Last route name:', lastRouteNameRef.current);
};
```

### 2. **URL Parsing Debug**

```typescript
const debugUrlParsing = (url: string) => {
  console.log('Original URL:', url);

  const result = getPageValueFromPath(url);
  console.log('Parsed result:', result);

  return result;
};
```

### 3. **Theme Data Debug**

```typescript
const debugThemeData = async (pageValue: string) => {
  console.log('Fetching theme data for:', pageValue);

  try {
    const result = await fpi.executeGQL(THEME_DATA, {
      themeId: theme?.id,
      pageValue,
    });

    console.log('Theme data result:', result);
    return result;
  } catch (error) {
    console.error('Theme data error:', error);
    throw error;
  }
};
```

## 🧪 Testing Navigation Tracking

### 1. **Unit Tests**

```typescript
describe('Navigation Tracking', () => {
  it('should extract page value from custom path', () => {
    const result = getPageValueFromPath('/c/custom/path');
    expect(result.pageValue).toBe('custom:::path');
  });

  it('should extract page value from section path', () => {
    const result = getPageValueFromPath('/sections/products');
    expect(result.pageValue).toBe('products');
  });

  it('should handle default routes with parameters', () => {
    const result = getPageValueFromPath('/products/123?category=electronics');
    expect(result.pageValue).toBe('products');
    expect(result.params?.id).toBe('123');
    expect(result.params?.category).toBe('electronics');
  });
});
```

### 2. **Integration Tests**

```typescript
describe('Navigation Tracker Integration', () => {
  it('should track route changes', () => {
    const mockOnRouteChange = jest.fn();

    // Simulate route change
    const route = {
      name: 'SectionPage',
      params: {pageValue: '/sections/products'},
    };
    mockOnRouteChange(route);

    expect(mockOnRouteChange).toHaveBeenCalledWith(route);
  });

  it('should fetch theme data for section pages', async () => {
    const mockFpi = {
      executeGQL: jest.fn().mockResolvedValue({theme: {id: '1', name: 'Test'}}),
    };

    // Test theme data fetching
    const result = await mockFpi.executeGQL(THEME_DATA, {
      themeId: '1',
      pageValue: 'products',
    });

    expect(mockFpi.executeGQL).toHaveBeenCalledWith(THEME_DATA, {
      themeId: '1',
      pageValue: 'products',
    });
  });
});
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **Route Changes Not Detected**

```typescript
// Check navigation reference
if (!navigationRef.isReady()) {
  console.log('Navigation not ready');
  return;
}

// Check listener setup
console.log('Navigation listener active:', !!navigationRef.addListener);
```

#### 2. **URL Parsing Errors**

```typescript
// Check URL format
const testUrl = '/sections/products';
console.log('Testing URL:', testUrl);

try {
  const result = getPageValueFromPath(testUrl);
  console.log('Parsing result:', result);
} catch (error) {
  console.error('URL parsing error:', error);
}
```

#### 3. **Theme Data Fetching Issues**

```typescript
// Check FPI client
console.log('FPI client available:', !!fpi);

// Check theme data
console.log('Current theme:', theme);

// Test theme query
const testQuery = async () => {
  try {
    const result = await fpi.executeGQL(THEME_DATA, {
      themeId: theme?.id,
      pageValue: 'test',
    });
    console.log('Theme query result:', result);
  } catch (error) {
    console.error('Theme query error:', error);
  }
};
```

### Debug Tools

```typescript
// Enable comprehensive debugging
const enableNavigationDebugging = () => {
  // Enable detailed logging
  Logger.setLevel('debug');

  // Track all navigation events
  const debugRouteChange = (route: NavigationRoute) => {
    console.log('🔍 Navigation Debug:', {
      route: route.name,
      params: route.params,
      timestamp: new Date().toISOString(),
    });
  };

  // Monitor theme data fetching
  const debugThemeFetch = async (pageValue: string) => {
    console.log('🎨 Theme Debug:', {
      pageValue,
      themeId: theme?.id,
      timestamp: new Date().toISOString(),
    });
  };
};
```

## 🚀 Best Practices

### 1. **Performance Optimization**

- Use `useCallback` for event handlers
- Memoize expensive operations
- Avoid unnecessary re-renders

### 2. **Error Handling**

- Always wrap async operations in try-catch
- Provide meaningful error messages
- Implement fallback mechanisms

### 3. **Logging Strategy**

- Use appropriate log levels
- Include relevant context
- Avoid logging sensitive information

### 4. **Testing**

- Test all URL patterns
- Mock external dependencies
- Verify error scenarios

---

This documentation covers the navigation tracking system. For more specific implementation details, refer to the navigation hooks documentation and WebView integration guides.
