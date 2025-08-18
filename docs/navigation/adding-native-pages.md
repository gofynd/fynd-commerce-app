# Adding Native Pages - Configuration Guide

This guide explains how to add native pages to your React Native app by updating the configuration file. Native pages provide better performance and user experience compared to WebView pages.

## 📋 Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Step-by-Step Guide](#step-by-step-guide)
- [Configuration Options](#configuration-options)
- [Examples](#examples)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

The native page system allows you to:

- Map web URLs to native React Native screens
- Control navigation behavior and stack management
- Define different page types for specialized handling
- Maintain consistent navigation patterns across your app

## ✅ Prerequisites

Before adding native pages, ensure you have:

1. **Route Definition**: Your target route must be defined in `src/app/constants/route-keys.ts`
2. **Native Screen**: The corresponding React Native screen component must exist
3. **Navigation Setup**: The screen must be properly configured in your navigation stack

## 🚀 Step-by-Step Guide

### Step 1: Define Your Route

First, add your route to the `ROUTES` constant in `src/app/constants/route-keys.ts`:

```typescript
export const ROUTES = {
  LOGIN: 'Login',
  WEB_VIEW: 'WebView',
  FORGOT_PASSWORD: 'ForgotPassword',
  REGISTER: 'Register',
  HOME: 'Home',
  SECTION_PAGE: 'SectionPage',
  // Add your new route here
  PRODUCT_DETAIL: 'ProductDetail',
  CART: 'Cart',
  PROFILE: 'Profile',
} as const;
```

### Step 2: Create Your Native Screen

Create a new screen component in the appropriate directory:

```typescript
// src/pages/product-detail/product-detail.tsx
import React from 'react';
import {View, Text} from 'react-native';
import {useRoute} from '@react-navigation/native';

export const ProductDetail = () => {
  const route = useRoute();
  const {pageValue} = route.params as {pageValue?: string};

  return (
    <View>
      <Text>Product Detail Page</Text>
      <Text>Original URL: {pageValue}</Text>
    </View>
  );
};
```

### Step 3: Add to Navigation Stack

Register your screen in the navigation stack (`src/navigation/routes/stack-router.tsx`):

```typescript
import {ProductDetail} from '../../pages/product-detail/product-detail';

const Stack = createStackNavigator();

export const StackRouter = () => {
  return (
    <Stack.Navigator>
      {/* ... existing screens ... */}
      <Stack.Screen
        name={ROUTES.PRODUCT_DETAIL}
        component={ProductDetail}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};
```

### Step 4: Update Configuration

Add your route mapping to `src/app/config/config.ts`:

```typescript
import {ROUTES} from '../constants/route-keys';

const pageType = {
  CUSTOM_PAGE: 'custom_page',
  SECTION_PAGE: 'section_page',
};

export const NATIVE_ROUTE_MAPPING: {
  [key in string]: {
    name: Route_Type;
    clearStack: boolean;
    navigationPath: string[];
    pageType: (typeof pageType)[keyof typeof pageType];
  };
} = {
  // ... existing mappings ...

  // Add your new mapping
  'products/detail': {
    name: ROUTES.PRODUCT_DETAIL,
    clearStack: false,
    navigationPath: [ROUTES.PRODUCT_DETAIL],
    pageType: pageType.CUSTOM_PAGE,
  },
};
```

### Step 5: Test Your Configuration

1. **Build and run your app**
2. **Navigate to the web URL** that should trigger your native page
3. **Verify the navigation** works as expected

## ⚙️ Configuration Options

### Route Mapping Properties

#### `name: Route_Type`

The target route name from the `ROUTES` constant.

```typescript
'products/detail': {
  name: ROUTES.PRODUCT_DETAIL, // Must match a route in ROUTES
  // ... other properties
}
```

#### `clearStack: boolean`

Whether to clear the navigation stack when navigating to this route.

```typescript
'auth/login': {
  clearStack: true, // Clears navigation history - good for auth flows
  // ... other properties
}

'products/detail': {
  clearStack: false, // Preserves navigation history - good for browsing
  // ... other properties
}
```

#### `navigationPath: string[]`

The navigation path for nested navigators.

```typescript
// Simple navigation
'products/detail': {
  navigationPath: [ROUTES.PRODUCT_DETAIL],
  // ... other properties
}

// Nested navigation (e.g., through drawer or tab navigators)
'products/detail': {
  navigationPath: [ROUTES.HOME, ROUTES.PRODUCT_DETAIL],
  // ... other properties
}
```

#### `pageType: 'custom_page' | 'section_page'`

The type of page for different handling logic.

```typescript
// Custom page - handled by your native component
'products/detail': {
  pageType: 'custom_page',
  // ... other properties
}

// Section page - automatically fetches theme data
'sections/products': {
  pageType: 'section_page',
  // ... other properties
}
```

## 📝 Examples

### Example 1: Product Detail Page

```typescript
// Route definition
export const ROUTES = {
  // ... existing routes ...
  PRODUCT_DETAIL: 'ProductDetail',
} as const;

// Configuration mapping
export const NATIVE_ROUTE_MAPPING = {
  // ... existing mappings ...
  'products/detail': {
    name: ROUTES.PRODUCT_DETAIL,
    clearStack: false,
    navigationPath: [ROUTES.PRODUCT_DETAIL],
    pageType: 'custom_page',
  },
  'products/:id': {
    name: ROUTES.PRODUCT_DETAIL,
    clearStack: false,
    navigationPath: [ROUTES.PRODUCT_DETAIL],
    pageType: 'custom_page',
  },
};
```

### Example 2: Shopping Cart

```typescript
// Route definition
export const ROUTES = {
  // ... existing routes ...
  CART: 'Cart',
} as const;

// Configuration mapping
export const NATIVE_ROUTE_MAPPING = {
  // ... existing mappings ...
  cart: {
    name: ROUTES.CART,
    clearStack: false,
    navigationPath: [ROUTES.CART],
    pageType: 'custom_page',
  },
  'shopping-cart': {
    name: ROUTES.CART,
    clearStack: false,
    navigationPath: [ROUTES.CART],
    pageType: 'custom_page',
  },
};
```

### Example 3: User Profile

```typescript
// Route definition
export const ROUTES = {
  // ... existing routes ...
  PROFILE: 'Profile',
} as const;

// Configuration mapping
export const NATIVE_ROUTE_MAPPING = {
  // ... existing mappings ...
  'user/profile': {
    name: ROUTES.PROFILE,
    clearStack: false,
    navigationPath: [ROUTES.PROFILE],
    pageType: 'custom_page',
  },
  'account/profile': {
    name: ROUTES.PROFILE,
    clearStack: false,
    navigationPath: [ROUTES.PROFILE],
    pageType: 'custom_page',
  },
};
```

### Example 4: Section Page with Theme Data

```typescript
// Configuration mapping
export const NATIVE_ROUTE_MAPPING = {
  // ... existing mappings ...
  'sections/products': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page', // Automatically fetches theme data
  },
  'sections/categories': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: 'section_page',
  },
};
```

### Example 5: Nested Navigation

```typescript
// Configuration mapping
export const NATIVE_ROUTE_MAPPING = {
  // ... existing mappings ...
  'checkout/payment': {
    name: ROUTES.WEB_VIEW,
    clearStack: false,
    navigationPath: [ROUTES.HOME, ROUTES.WEB_VIEW], // Nested through Home
    pageType: 'custom_page',
  },
};
```

## 🎯 Best Practices

### 1. **URL Pattern Matching**

```typescript
// ✅ Good: Multiple URL patterns for the same page
'products/detail': {
  name: ROUTES.PRODUCT_DETAIL,
  // ... other properties
},
'product/detail': {
  name: ROUTES.PRODUCT_DETAIL,
  // ... other properties
},
'item/detail': {
  name: ROUTES.PRODUCT_DETAIL,
  // ... other properties
},

// ❌ Avoid: Overly specific patterns
'products/detail/123/color-red/size-large': {
  name: ROUTES.PRODUCT_DETAIL,
  // ... other properties
},
```

### 2. **Navigation Stack Management**

```typescript
// ✅ Good: Clear stack for authentication
'auth/login': {
  clearStack: true, // Prevents going back to login after authentication
  // ... other properties
},

// ✅ Good: Preserve stack for browsing
'products/detail': {
  clearStack: false, // Allows users to navigate back
  // ... other properties
},
```

### 3. **Page Type Selection**

```typescript
// ✅ Good: Use custom_page for specific functionality
'products/detail': {
  pageType: 'custom_page', // Your custom component handles everything
  // ... other properties
},

// ✅ Good: Use section_page for theme-driven content
'sections/products': {
  pageType: 'section_page', // Automatically fetches and applies theme
  // ... other properties
},
```

### 4. **Error Handling**

```typescript
// ✅ Good: Provide fallback routes
'products/detail': {
  name: ROUTES.PRODUCT_DETAIL,
  clearStack: false,
  navigationPath: [ROUTES.PRODUCT_DETAIL],
  pageType: 'custom_page',
},
'products': {
  name: ROUTES.WEB_VIEW, // Fallback to WebView for product listing
  clearStack: false,
  navigationPath: [ROUTES.WEB_VIEW],
  pageType: 'custom_page',
},
```

## 🔧 Advanced Configuration

### 1. **Dynamic Route Parameters**

```typescript
// Handle dynamic routes in your native component
export const ProductDetail = () => {
  const route = useRoute();
  const {pageValue} = route.params as {pageValue?: string};

  // Extract product ID from URL
  const productId = pageValue?.split('/').pop();

  return (
    <View>
      <Text>Product ID: {productId}</Text>
    </View>
  );
};
```

### 2. **Query Parameter Handling**

```typescript
// Handle query parameters in your native component
export const ProductDetail = () => {
  const route = useRoute();
  const {pageValue} = route.params as {pageValue?: string};

  // Parse query parameters
  const url = new URL(`https://example.com${pageValue}`);
  const color = url.searchParams.get('color');
  const size = url.searchParams.get('size');

  return (
    <View>
      <Text>Color: {color}</Text>
      <Text>Size: {size}</Text>
    </View>
  );
};
```

### 3. **Conditional Navigation**

```typescript
// Different navigation based on conditions
export const NATIVE_ROUTE_MAPPING = {
  'products/detail': {
    name: ROUTES.PRODUCT_DETAIL,
    clearStack: false,
    navigationPath: [ROUTES.PRODUCT_DETAIL],
    pageType: 'custom_page',
  },
  'products/detail/premium': {
    name: ROUTES.PRODUCT_DETAIL,
    clearStack: false,
    navigationPath: [ROUTES.PRODUCT_DETAIL],
    pageType: 'custom_page',
  },
};
```

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Issue 1: Route Not Found

**Problem**: Navigation fails with "Route not found" error.

**Solution**:

1. Verify the route is defined in `ROUTES` constant
2. Check the route is registered in the navigation stack
3. Ensure the route name matches exactly (case-sensitive)

```typescript
// ✅ Correct
export const ROUTES = {
  PRODUCT_DETAIL: 'ProductDetail',
} as const;

// ❌ Incorrect - case mismatch
export const NATIVE_ROUTE_MAPPING = {
  'products/detail': {
    name: 'productdetail', // Should be ROUTES.PRODUCT_DETAIL
    // ... other properties
  },
};
```

#### Issue 2: WebView Still Opens

**Problem**: URL still opens in WebView instead of native page.

**Solution**:

1. Check URL path matches exactly in `NATIVE_ROUTE_MAPPING`
2. Verify the path normalization (removes leading slash)
3. Clear app cache and rebuild

```typescript
// ✅ Correct - path without leading slash
'products/detail': {
  name: ROUTES.PRODUCT_DETAIL,
  // ... other properties
},

// ❌ Incorrect - path with leading slash
'/products/detail': {
  name: ROUTES.PRODUCT_DETAIL,
  // ... other properties
},
```

#### Issue 3: Navigation Stack Issues

**Problem**: Navigation stack behaves unexpectedly.

**Solution**:

1. Review `clearStack` setting for your use case
2. Check `navigationPath` for nested navigation
3. Test navigation flow manually

```typescript
// ✅ Good for browsing
'products/detail': {
  clearStack: false, // Preserves navigation history
  // ... other properties
},

// ✅ Good for authentication
'auth/login': {
  clearStack: true, // Clears navigation history
  // ... other properties
},
```

#### Issue 4: Page Type Issues

**Problem**: Page doesn't render correctly or theme not applied.

**Solution**:

1. Verify `pageType` matches your component's expectations
2. For `section_page`, ensure theme data is available
3. For `custom_page`, ensure your component handles all rendering

```typescript
// ✅ For custom components
'products/detail': {
  pageType: 'custom_page', // Your component handles everything
  // ... other properties
},

// ✅ For theme-driven pages
'sections/products': {
  pageType: 'section_page', // Automatically applies theme
  // ... other properties
},
```

## 📚 Additional Resources

- [Navigation Overview](./overview.md)
- [Route Configuration](./route-configuration.md)
- [Navigation Hooks](./navigation-hooks.md)
- [WebView Integration](./webview-integration.md)

## 🤝 Support

If you encounter issues while adding native pages:

1. Check the [Troubleshooting](#troubleshooting) section above
2. Review the [Examples](#examples) for similar use cases
3. Consult the [Navigation Overview](./overview.md) for system architecture
4. Check the console logs for detailed error messages

---

**Note**: This configuration system is designed to be flexible and powerful. Start with simple mappings and gradually add complexity as needed for your specific use case.
