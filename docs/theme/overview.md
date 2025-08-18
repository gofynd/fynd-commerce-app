# Theme System Overview

## 🎯 Introduction

The Fynd Commerce App uses a comprehensive theme system that provides dynamic theming capabilities with support for colors, typography, spacing, and layout configurations. The theme system is built on top of the FPI (Fynd Platform Integration) and provides real-time theme updates from the server.

## 🏗️ Architecture Principles

### 1. **Dynamic Theme Management**

- **Server-Driven**: Themes are fetched from the server and can be updated in real-time
- **FPI Integration**: Uses FPI client to fetch theme data from GraphQL APIs
- **Redux Store**: Theme data is stored in Redux for global access
- **Context Provider**: React Context provides theme data to all components

### 2. **Type Safety**

- **TypeScript Support**: Full TypeScript support with typed theme properties
- **Compile-time Validation**: Theme properties are validated at compile time
- **IntelliSense**: Complete IntelliSense support for theme properties

### 3. **Responsive Design**

- **Automatic Scaling**: All theme values are automatically scaled for different screen sizes
- **Device Adaptation**: Theme adapts to different device types and orientations
- **Consistent Experience**: Maintains consistent design across all devices

## 🔄 Theme Flow

![Theme Flow](../images/theme.png)

## 🧩 Core Components

### 1. **Theme Provider** (`src/shared/providers/theme-provider.tsx`)

- Central theme management component
- Fetches theme data from FPI store
- Maps server theme data to local theme structure
- Provides theme context to the app

### 2. **Theme Hooks**

- `useCustomTheme`: Access theme data in components
- `useThemedStyles`: Create themed styles with memoization

### 3. **Theme Types** (`src/app/types/theme.type.ts`)

- TypeScript definitions for theme structure
- Color palette types
- Typography configuration types
- Spacing and layout types

### 4. **GraphQL Integration** (`src/graphql/queries/theme.query.ts`)

- Theme data fetching queries
- Applied theme queries
- Theme configuration queries

## 🎨 Theme Structure

### 1. **Color Palette**

```typescript
color: {
  // Primary Colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;

  // Background Colors
  bgColor: string;
  pageBackground: string;

  // Text Colors
  textHeading: string;
  textBody: string;
  textLabel: string;

  // Button Colors
  buttonPrimary: string;
  buttonSecondary: string;

  // Theme Accent Variants
  themeAccent: string;
  themeAccentD1: string; // Darker variants
  themeAccentL1: string; // Lighter variants
}
```

### 2. **Typography System**

```typescript
typography: {
  fontFamily: {
    regular: string;
    medium: string;
    bold: string;
  }
  fontSize: {
    xs: number;
    sm: number;
    base: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    heading: number;
  }
  fontWeight: {
    regular: number;
    medium: number;
    bold: number;
  }
  lineHeight: {
    xs: number;
    sm: number;
    base: number;
    // ... more sizes
  }
  letterSpacing: {
    xs: number;
    sm: number;
    base: number;
    // ... more sizes
  }
}
```

### 3. **Spacing System**

```typescript
spacing: {
  none: number;
  xs: number;
  sm: number;
  md: number;
  base: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
}
```

### 4. **Layout Configuration**

```typescript
layout: {
  productImgAspectRatio: number;
}

radius: {
  button: number;
  badge: number;
  image: number;
}
```

## 🔧 Configuration System

### 1. **Server Theme Configuration**

The theme system fetches configuration from the server with the following structure:

```typescript
// Server theme structure
{
  config: {
    list: [
      {
        name: string;
        global_config: {
          custom: { props: object };
          static: { props: object };
        };
      }
    ];
    current: string;
  };
  font: {
    family: string;
  };
}
```

### 2. **Theme Mapping**

The server theme data is mapped to the local theme structure:

```typescript
// Mapping process
const mappedTheme = {
  color: {
    primaryColor: generalColor?.button?.button_primary || '#4e3f09',
    secondaryColor: generalColor?.text?.text_heading || '#26201a',
    // ... more mappings
  },
  typography: {
    // Typography configuration
  },
  spacing: {
    // Spacing configuration
  },
  // ... more theme properties
};
```

## 🚀 Key Features

### 1. **Dynamic Theme Updates**

- Real-time theme updates from server
- Automatic theme switching
- Fallback to default theme

### 2. **Responsive Scaling**

- All theme values are automatically scaled
- Device-specific adaptations
- Consistent experience across devices

### 3. **Type Safety**

- Full TypeScript support
- Compile-time validation
- IntelliSense support

### 4. **Performance Optimization**

- Memoized theme context
- Efficient theme updates
- Minimal re-renders

## 📱 Platform Considerations

### iOS

- Native font support
- Platform-specific scaling
- iOS-specific theme adaptations

### Android

- Android font support
- Platform-specific scaling
- Android-specific theme adaptations

## 🔮 Future Enhancements

1. **Theme Presets**: Pre-defined theme configurations
2. **Custom Themes**: User-defined theme creation
3. **Theme Analytics**: Theme usage analytics
4. **Advanced Scaling**: More sophisticated responsive scaling

---

This overview provides the foundation for understanding the theme system. For detailed implementation guides, refer to the specific documentation sections.
