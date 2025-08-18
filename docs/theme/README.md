# Theme System Documentation

This document provides comprehensive documentation for the theme system in the Fynd Commerce App. The theme system provides dynamic theming capabilities with support for colors, typography, spacing, and layout configurations.

## 📚 Table of Contents

1. [Overview](./overview.md) - High-level architecture and concepts
2. [Theme Provider](./theme-provider.md) - Theme provider implementation and configuration
3. [Theme Hooks](./theme-hooks.md) - Detailed documentation of theme hooks
4. [Theme Types](./theme-types.md) - TypeScript types and interfaces
5. [Theme Fetching](./theme-fetching.md) - How themes are fetched and managed
6. [Customization](./customization.md) - How to extend and customize themes
7. [Best Practices](./best-practices.md) - Guidelines and patterns for theming

## 🚀 Quick Start

### Basic Theme Usage

```typescript
import {useCustomTheme} from '../shared/hooks/use-custom-theme';

const MyComponent = () => {
  const theme = useCustomTheme();

  return (
    <View style={{backgroundColor: theme.color.primaryColor}}>
      <Text style={{color: theme.color.textBody}}>Hello World</Text>
    </View>
  );
};
```

### Themed Styles Hook

```typescript
import {useThemedStyles} from '../shared/hooks/use-themed-styles';

const MyComponent = () => {
  const styles = useThemedStyles(theme => ({
    container: {
      backgroundColor: theme.color.bgColor,
      padding: theme.spacing.md,
    },
    text: {
      color: theme.color.textBody,
      fontSize: theme.typography.fontSize.base,
    },
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Themed Content</Text>
    </View>
  );
};
```

## 🏗️ Architecture Overview

The theme system consists of several key components:

- **Theme Provider**: Central theme management and configuration
- **Theme Hooks**: Utilities for accessing theme data
- **Theme Types**: TypeScript definitions for type safety
- **GraphQL Integration**: Theme data fetching from FPI
- **Responsive Scaling**: Automatic scaling for different screen sizes

## 🔧 Key Features

- **Dynamic Theming**: Real-time theme updates from server
- **Type Safety**: Full TypeScript support with typed theme properties
- **Responsive Design**: Automatic scaling for different screen sizes
- **Color Palette**: Comprehensive color system with variants
- **Typography System**: Complete typography configuration
- **Spacing System**: Consistent spacing scale
- **Layout Configuration**: Layout-specific theme properties

## 📖 Next Steps

Start with the [Overview](./overview.md) to understand the basic concepts, then dive into specific areas based on your needs:

- **Developers**: Focus on [Theme Hooks](./theme-hooks.md) and [Customization](./customization.md)
- **Designers**: Review [Theme Types](./theme-types.md) and [Theme Fetching](./theme-fetching.md)
- **Architects**: Check [Theme Provider](./theme-provider.md) for implementation details

---

For questions or issues, please refer to the troubleshooting section in each document or create an issue in the repository.
