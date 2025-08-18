# Route Configuration Documentation

This document explains how to configure route mappings and URL routing in the Fynd Commerce App, allowing you to control which URLs open in native screens versus WebView.

## 🎯 Overview

The route configuration system allows you to:

- Map web URLs to native screens for better performance
- Control navigation behavior (clear stack, nested navigation)
- Define different page types (custom pages, section pages)
- Maintain consistent navigation patterns

## 🏗️ Configuration Structure

### Route Keys (`src/app/constants/route-keys.ts`)

```typescript
export const ROUTES = {
  LOGIN: 'Login',
  WEB_VIEW: 'WebView',
  FORGOT_PASSWORD: 'ForgotPassword',
  REGISTER: 'Register',
  HOME: 'Home',
  SECTION_PAGE: 'SectionPage',
} as const;
```

### Native Route Mapping (`src/app/config/config.ts`)

```typescript
export const NATIVE_ROUTE_MAPPING: {
  [key in string]: {
    name: Route_Type;
    clearStack: boolean;
    navigationPath: string[];
    pageType: 'custom_page' | 'section_page';
  };
} = {
  // Route mappings here
};
```

## 🔧 Configuration Options

### Route Mapping Properties

#### `name: Route_Type`

The target route name from the `ROUTES` constant.

```typescript
'auth/login': {
  name: ROUTES.LOGIN, // Maps to 'Login' screen
  // ... other properties
}
```

#### `clearStack: boolean`

Whether to clear the navigation stack when navigating to this route.

```typescript
'auth/login': {
  clearStack: true, // Clears navigation history
  // ... other properties
}
```

#### `navigationPath: string[]`

The navigation path for nested navigators.

```typescript
'auth/login': {
  navigationPath: [ROUTES.LOGIN], // Direct navigation
  // ... other properties
}

'nested/route': {
  navigationPath: [ROUTES.HOME, ROUTES.WEB_VIEW], // Nested navigation
  // ... other properties
}
```

#### `pageType: 'custom_page' | 'section_page'`

The type of page for different handling logic.

```typescript
'auth/login': {
  pageType: 'custom_page', // Custom native page
  // ... other properties
}

'sections/products': {
  pageType: 'section_page', // Section page with theme data
  // ... other properties
}
```

## 📝 Configuration Examples

### 1. **Authentication Routes**

```typescript
export const NATIVE_ROUTE_MAPPING = {
  'auth/login': {
    name: ROUTES.LOGIN,
    clearStack: true,
    navigationPath: [ROUTES.LOGIN],
    pageType: 'custom_page',
  },
  'auth/register': {
    name: ROUTES.REGISTER,
    clearStack: true,
    navigationPath: [ROUTES.REGISTER],
    pageType: 'custom_page',
  },
  'auth/forgot-password': {
    name: ROUTES.FORGOT_PASSWORD,
    clearStack: false,
    navigationPath: [ROUTES.FORGOT_PASSWORD],
    pageType: 'custom_page',
  },
};
```

### 2. **Section Pages**

```typescript
export const NATIVE_ROUTE_MAPPING = {
  'sections/products': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },
  'sections/categories': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },
  'sections/offers': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },
};
```

### 3. **Nested Navigation**

```typescript
export const NATIVE_ROUTE_MAPPING = {
  'products/detail': {
    name: ROUTES.WEB_VIEW,
    clearStack: false,
    navigationPath: [ROUTES.HOME, ROUTES.WEB_VIEW],
    pageType: 'custom_page',
  },
  'cart/checkout': {
    name: ROUTES.WEB_VIEW,
    clearStack: false,
    navigationPath: [ROUTES.HOME, ROUTES.WEB_VIEW],
    pageType: 'custom_page',
  },
};
```

### 4. **Complex Routing Patterns**

```typescript
export const NATIVE_ROUTE_MAPPING = {
  // Exact path matching
  home: {
    name: ROUTES.HOME,
    clearStack: true,
    navigationPath: [ROUTES.HOME],
    pageType: 'custom_page',
  },

  // Pattern matching with parameters
  'products/:id': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },

  // Query parameter handling
  search: {
    name: ROUTES.WEB_VIEW,
    clearStack: false,
    navigationPath: [ROUTES.HOME, ROUTES.WEB_VIEW],
    pageType: 'custom_page',
  },
};
```

## 🔄 URL Resolution Process

### 1. **URL Parsing**

```typescript
const checkIfNativeNavigation = (urlOrPath: string) => {
  let path: string;

  try {
    // Try parsing as full URL
    const parsedURL = new URL(urlOrPath);
    path = parsedURL.pathname;
  } catch (err) {
    // Not a full URL, treat it as path
    path = urlOrPath;
  }

  // Normalize path
  if (path.startsWith('/')) {
    path = path.slice(1);
  }

  return NATIVE_ROUTE_MAPPING[path] || false;
};
```

### 2. **Navigation Decision**

```typescript
const navigateToWeb = (url: string) => {
  const nativeRoute = checkIfNativeNavigation(url);

  if (nativeRoute) {
    // Use native navigation
    if (nativeRoute.clearStack) {
      navigationReset(nativeRoute.navigationPath, {
        pageValue: url,
      });
    } else {
      navigate(nativeRoute.navigationPath, {
        pageValue: url,
      });
    }
  } else {
    // Fallback to WebView
    navigateToWebUrl?.(url);
  }
};
```

## 🎯 Page Type Handling

### Custom Pages

```typescript
// Custom pages are handled directly by native components
'custom/feature': {
  name: ROUTES.SECTION_PAGE,
  pageType: 'custom_page',
  // ... other properties
}
```

### Section Pages

```typescript
// Section pages automatically fetch theme data
'sections/products': {
  name: ROUTES.SECTION_PAGE,
  pageType: 'section_page',
  // ... other properties
}
```

## 🔧 Advanced Configuration

### 1. **Dynamic Route Generation**

```typescript
// Generate routes based on configuration
const generateSectionRoutes = (sections: string[]) => {
  const routes: typeof NATIVE_ROUTE_MAPPING = {};

  sections.forEach(section => {
    routes[`sections/${section}`] = {
      name: ROUTES.SECTION_PAGE,
      clearStack: false,
      navigationPath: [ROUTES.SECTION_PAGE],
      pageType: 'section_page',
    };
  });

  return routes;
};

export const NATIVE_ROUTE_MAPPING = {
  ...generateSectionRoutes(['products', 'categories', 'offers']),
  // ... other routes
};
```

### 2. **Environment-Specific Routes**

```typescript
const isDevelopment = __DEV__;

export const NATIVE_ROUTE_MAPPING = {
  // Development-only routes
  ...(isDevelopment && {
    'debug/analytics': {
      name: ROUTES.WEB_VIEW,
      clearStack: false,
      navigationPath: [ROUTES.WEB_VIEW],
      pageType: 'custom_page',
    },
  }),

  // Production routes
  'auth/login': {
    name: ROUTES.LOGIN,
    clearStack: true,
    navigationPath: [ROUTES.LOGIN],
    pageType: 'custom_page',
  },
};
```

### 3. **Conditional Route Mapping**

```typescript
const getRouteMapping = (userType: 'guest' | 'authenticated') => {
  const baseRoutes = {
    home: {
      name: ROUTES.HOME,
      clearStack: true,
      navigationPath: [ROUTES.HOME],
      pageType: 'custom_page',
    },
  };

  if (userType === 'guest') {
    return {
      ...baseRoutes,
      'auth/login': {
        name: ROUTES.LOGIN,
        clearStack: true,
        navigationPath: [ROUTES.LOGIN],
        pageType: 'custom_page',
      },
    };
  }

  return {
    ...baseRoutes,
    profile: {
      name: ROUTES.SECTION_PAGE,
      clearStack: false,
      navigationPath: [ROUTES.SECTION_PAGE],
      pageType: 'section_page',
    },
  };
};
```

## 🧪 Testing Route Configuration

### 1. **Unit Testing**

```typescript
import {checkIfNativeNavigation} from '../shared/utils/helper';

describe('Route Configuration', () => {
  it('should map auth/login to Login screen', () => {
    const result = checkIfNativeNavigation('/auth/login');
    expect(result).toEqual({
      name: 'Login',
      clearStack: true,
      navigationPath: ['Login'],
      pageType: 'custom_page',
    });
  });

  it('should return false for unmapped routes', () => {
    const result = checkIfNativeNavigation('/unknown/route');
    expect(result).toBe(false);
  });
});
```

### 2. **Integration Testing**

```typescript
import {useNavigate} from '../shared/hooks/use-navigate';

const TestComponent = () => {
  const {navigateToWeb} = useNavigate();

  const testNavigation = () => {
    // Test native navigation
    navigateToWeb('/auth/login');

    // Test WebView fallback
    navigateToWeb('/unknown/route');
  };

  return <button onClick={testNavigation}>Test Navigation</button>;
};
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **Route Not Mapping**

```typescript
// Check route mapping configuration
console.log('Available mappings:', Object.keys(NATIVE_ROUTE_MAPPING));

// Test URL resolution
const result = checkIfNativeNavigation('/your/route');
console.log('Navigation result:', result);
```

#### 2. **Navigation Path Issues**

```typescript
// Verify navigation path exists
const path = ['Home', 'WebView'];
console.log('Navigation path:', path);

// Check if all routes in path exist
path.forEach(route => {
  console.log(`Route ${route} exists:`, Object.values(ROUTES).includes(route));
});
```

#### 3. **Page Type Handling**

```typescript
// Check page type handling
const route = NATIVE_ROUTE_MAPPING['your/route'];
if (route?.pageType === 'section_page') {
  // Ensure theme data fetching is configured
  console.log('Section page detected');
}
```

### Debug Configuration

```typescript
// Enable route mapping debugging
const debugRouteMapping = (url: string) => {
  console.log('URL to resolve:', url);

  const result = checkIfNativeNavigation(url);
  console.log('Resolution result:', result);

  if (result) {
    console.log('Using native navigation:', result.navigationPath);
  } else {
    console.log('Falling back to WebView');
  }
};
```

## 🚀 Best Practices

### 1. **Route Naming**

- Use consistent naming conventions
- Keep routes descriptive and meaningful
- Avoid special characters in route names

### 2. **Navigation Paths**

- Keep navigation paths as simple as possible
- Avoid deeply nested navigation when not necessary
- Use clear stack sparingly

### 3. **Page Types**

- Use `custom_page` for static native screens
- Use `section_page` for dynamic content with theme data
- Consider performance implications of each type

### 4. **Configuration Management**

- Keep route mappings organized and documented
- Use TypeScript for type safety
- Consider environment-specific configurations

---

This documentation covers route configuration. For more specific implementation details, refer to the navigation hooks documentation and WebView integration guides.
