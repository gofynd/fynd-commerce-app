# Theme Best Practices

This document provides guidelines and best practices for working with the theme system in the Fynd Commerce App.

## 🎯 Overview

Following these best practices ensures:

- **Consistency**: Uniform theme usage across the application
- **Performance**: Optimal theme performance and minimal re-renders
- **Maintainability**: Easy theme updates and modifications
- **Type Safety**: Compile-time validation and IntelliSense support
- **Scalability**: Theme system that grows with the application

## 🎨 Color Usage

### 1. **Semantic Color Naming**

```typescript
// ✅ Good: Use semantic color names
const styles = useThemedStyles(theme => ({
  container: {
    backgroundColor: theme.color.bgColor,
    borderColor: theme.color.dividerStokes,
  },
  text: {
    color: theme.color.textBody,
  },
  button: {
    backgroundColor: theme.color.buttonPrimary,
  },
}));

// ❌ Bad: Use hardcoded colors
const styles = {
  container: {
    backgroundColor: '#f8f8f8',
    borderColor: '#e0e0e0',
  },
  text: {
    color: '#3c3131',
  },
  button: {
    backgroundColor: '#4e3f09',
  },
};
```

### 2. **Color Variants**

```typescript
// ✅ Good: Use theme color variants
const styles = useThemedStyles(theme => ({
  primaryButton: {
    backgroundColor: theme.color.buttonPrimary,
  },
  secondaryButton: {
    backgroundColor: theme.color.buttonSecondary,
  },
  accentElement: {
    backgroundColor: theme.color.themeAccent,
  },
  darkerAccent: {
    backgroundColor: theme.color.themeAccentD1,
  },
  lighterAccent: {
    backgroundColor: theme.color.themeAccentL1,
  },
}));
```

### 3. **Status Colors**

```typescript
// ✅ Good: Use semantic status colors
const StatusComponent = ({type}) => {
  const styles = useThemedStyles(theme => ({
    container: {
      backgroundColor:
        type === 'success'
          ? theme.color.successBackground
          : type === 'error'
          ? theme.color.errorBackground
          : theme.color.informationBackground,
    },
    text: {
      color:
        type === 'success'
          ? theme.color.successText
          : type === 'error'
          ? theme.color.errorText
          : theme.color.informationText,
    },
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};
```

## 📝 Typography Usage

### 1. **Font Size Scale**

```typescript
// ✅ Good: Use theme font sizes
const styles = useThemedStyles(theme => ({
  heading: {
    fontSize: theme.typography.fontSize.heading,
    fontWeight: theme.typography.fontWeight.bold,
    lineHeight: theme.typography.lineHeight.heading,
    letterSpacing: theme.typography.letterSpacing.heading,
  },
  body: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.regular,
    lineHeight: theme.typography.lineHeight.base,
    letterSpacing: theme.typography.letterSpacing.base,
  },
  caption: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    lineHeight: theme.typography.lineHeight.sm,
    letterSpacing: theme.typography.letterSpacing.sm,
  },
}));
```

### 2. **Text Styles**

```typescript
// ✅ Good: Create reusable text style components
const TextStyles = {
  heading: (theme: CustomTheme) => ({
    fontSize: theme.typography.fontSize.heading,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.color.textHeading,
    lineHeight: theme.typography.lineHeight.heading,
  }),
  body: (theme: CustomTheme) => ({
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.color.textBody,
    lineHeight: theme.typography.lineHeight.base,
  }),
  label: (theme: CustomTheme) => ({
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.color.textLabel,
    lineHeight: theme.typography.lineHeight.sm,
  }),
};

// Usage
const styles = useThemedStyles(theme => ({
  title: TextStyles.heading(theme),
  description: TextStyles.body(theme),
  fieldLabel: TextStyles.label(theme),
}));
```

## 📏 Spacing Usage

### 1. **Consistent Spacing**

```typescript
// ✅ Good: Use theme spacing consistently
const styles = useThemedStyles(theme => ({
  container: {
    padding: theme.spacing.base,
    margin: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  item: {
    marginBottom: theme.spacing.sm,
  },
  button: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
}));
```

### 2. **Spacing Patterns**

```typescript
// ✅ Good: Create spacing patterns
const SpacingPatterns = {
  card: (theme: CustomTheme) => ({
    padding: theme.spacing.base,
    margin: theme.spacing.sm,
    borderRadius: theme.radius.button,
  }),
  form: (theme: CustomTheme) => ({
    padding: theme.spacing.base,
    gap: theme.spacing.md,
  }),
  list: (theme: CustomTheme) => ({
    padding: theme.spacing.sm,
    gap: theme.spacing.xs,
  }),
};

// Usage
const styles = useThemedStyles(theme => ({
  card: SpacingPatterns.card(theme),
  form: SpacingPatterns.form(theme),
  list: SpacingPatterns.list(theme),
}));
```

## 🔧 Component Patterns

### 1. **Themed Component Structure**

```typescript
// ✅ Good: Proper themed component structure
const ThemedComponent = ({variant = 'primary', size = 'medium', ...props}) => {
  const theme = useCustomTheme();

  const styles = useThemedStyles(theme => ({
    container: {
      backgroundColor:
        variant === 'primary'
          ? theme.color.buttonPrimary
          : theme.color.buttonSecondary,
      padding:
        size === 'large'
          ? theme.spacing.md
          : size === 'small'
          ? theme.spacing.xs
          : theme.spacing.sm,
      borderRadius: theme.radius.button,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: variant === 'primary' ? theme.color.white : theme.color.textBody,
      fontSize:
        size === 'large'
          ? theme.typography.fontSize.lg
          : size === 'small'
          ? theme.typography.fontSize.sm
          : theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.medium,
    },
  }));

  return (
    <TouchableOpacity style={styles.container} {...props}>
      <Text style={styles.text}>{props.children}</Text>
    </TouchableOpacity>
  );
};
```

### 2. **Conditional Styling**

```typescript
// ✅ Good: Clean conditional styling
const ConditionalComponent = ({isActive, isDisabled, variant}) => {
  const styles = useThemedStyles(theme => {
    const getBackgroundColor = () => {
      if (isDisabled) return theme.color.gray;
      if (isActive) return theme.color.successBackground;
      return variant === 'primary'
        ? theme.color.buttonPrimary
        : theme.color.buttonSecondary;
    };

    const getTextColor = () => {
      if (isDisabled) return theme.color.textSecondary;
      if (isActive) return theme.color.successText;
      return variant === 'primary' ? theme.color.white : theme.color.textBody;
    };

    return {
      container: {
        backgroundColor: getBackgroundColor(),
        padding: theme.spacing.sm,
        borderRadius: theme.radius.button,
        opacity: isDisabled ? 0.6 : 1,
      },
      text: {
        color: getTextColor(),
        fontSize: theme.typography.fontSize.md,
        fontWeight: theme.typography.fontWeight.medium,
      },
    };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Content</Text>
    </View>
  );
};
```

## 🚀 Performance Optimization

### 1. **Memoized Styles**

```typescript
// ✅ Good: Memoize style creation
const createStyles = (theme: CustomTheme) => ({
  container: {
    backgroundColor: theme.color.bgColor,
    padding: theme.spacing.base,
  },
  text: {
    color: theme.color.textBody,
    fontSize: theme.typography.fontSize.base,
  },
});

const MyComponent = () => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Content</Text>
    </View>
  );
};
```

### 2. **Avoid Inline Styles**

```typescript
// ❌ Bad: Inline styles with theme values
const MyComponent = () => {
  const theme = useCustomTheme();
  return (
    <View
      style={{backgroundColor: theme.color.bgColor, padding: theme.spacing.md}}>
      <Text style={{color: theme.color.textBody}}>Content</Text>
    </View>
  );
};

// ✅ Good: Use useThemedStyles
const MyComponent = () => {
  const styles = useThemedStyles(theme => ({
    container: {
      backgroundColor: theme.color.bgColor,
      padding: theme.spacing.md,
    },
    text: {
      color: theme.color.textBody,
    },
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Content</Text>
    </View>
  );
};
```

### 3. **Style Composition**

```typescript
// ✅ Good: Compose styles efficiently
const baseStyles = (theme: CustomTheme) => ({
  container: {
    backgroundColor: theme.color.bgColor,
    padding: theme.spacing.base,
    borderRadius: theme.radius.button,
  },
});

const variantStyles = {
  primary: (theme: CustomTheme) => ({
    container: {
      backgroundColor: theme.color.buttonPrimary,
    },
    text: {
      color: theme.color.white,
    },
  }),
  secondary: (theme: CustomTheme) => ({
    container: {
      backgroundColor: theme.color.buttonSecondary,
    },
    text: {
      color: theme.color.textBody,
    },
  }),
};

const ThemedButton = ({variant = 'primary', ...props}) => {
  const styles = useThemedStyles(theme => ({
    ...baseStyles(theme),
    ...variantStyles[variant](theme),
  }));

  return (
    <TouchableOpacity style={styles.container} {...props}>
      <Text style={styles.text}>{props.children}</Text>
    </TouchableOpacity>
  );
};
```

## 🛡️ Error Handling

### 1. **Theme Validation**

```typescript
// ✅ Good: Validate theme properties
const useSafeTheme = () => {
  const theme = useCustomTheme();

  // Validate essential properties
  if (!theme.color?.primaryColor) {
    Logger.warn('Primary color not available in theme');
  }

  if (!theme.typography?.fontSize?.base) {
    Logger.warn('Base font size not available in theme');
  }

  return theme;
};

// Usage
const MyComponent = () => {
  const theme = useSafeTheme();

  // Use with fallbacks
  const styles = useThemedStyles(theme => ({
    container: {
      backgroundColor: theme.color?.primaryColor || '#000',
      fontSize: theme.typography?.fontSize?.base || 14,
    },
  }));

  return <View style={styles.container} />;
};
```

### 2. **Fallback Values**

```typescript
// ✅ Good: Provide fallback values
const styles = useThemedStyles(theme => ({
  container: {
    backgroundColor: theme.color?.bgColor || '#ffffff',
    padding: theme.spacing?.base || 16,
    borderRadius: theme.radius?.button || 4,
  },
  text: {
    color: theme.color?.textBody || '#000000',
    fontSize: theme.typography?.fontSize?.base || 14,
    fontWeight: theme.typography?.fontWeight?.regular || 'normal',
  },
}));
```

## 📱 Responsive Design

### 1. **Responsive Scaling**

```typescript
// ✅ Good: Use responsive scaling
const styles = useThemedStyles(theme => ({
  container: {
    padding: theme.spacing.base, // Already scaled
    fontSize: theme.typography.fontSize.base, // Already scaled
  },
}));
```

### 2. **Device-Specific Adaptations**

```typescript
import {Dimensions} from 'react-native';

const ResponsiveComponent = () => {
  const {width, height} = Dimensions.get('window');
  const isTablet = width > 768;

  const styles = useThemedStyles(theme => ({
    container: {
      backgroundColor: theme.color.bgColor,
      padding: isTablet ? theme.spacing.lg : theme.spacing.md,
      flexDirection: isTablet ? 'row' : 'column',
    },
    text: {
      color: theme.color.textBody,
      fontSize: isTablet
        ? theme.typography.fontSize.lg
        : theme.typography.fontSize.base,
    },
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Responsive Content</Text>
    </View>
  );
};
```

## 🔍 Testing

### 1. **Theme Testing**

```typescript
// ✅ Good: Test theme integration
import {render} from '@testing-library/react-native';
import {ThemeProvider} from '../shared/providers/theme-provider';

const TestWrapper = ({children}) => <ThemeProvider>{children}</ThemeProvider>;

test('component uses theme colors', () => {
  const {getByTestId} = render(
    <TestWrapper>
      <ThemedComponent testID="test-component" />
    </TestWrapper>,
  );

  const component = getByTestId('test-component');
  expect(component.props.style.backgroundColor).toBe('#4e3f09'); // theme primary color
});
```

### 2. **Style Testing**

```typescript
// ✅ Good: Test style generation
test('generates correct styles for different variants', () => {
  const theme = mockTheme();

  const primaryStyles = createStyles(theme, 'primary');
  expect(primaryStyles.container.backgroundColor).toBe(
    theme.color.buttonPrimary,
  );

  const secondaryStyles = createStyles(theme, 'secondary');
  expect(secondaryStyles.container.backgroundColor).toBe(
    theme.color.buttonSecondary,
  );
});
```

## 📚 Documentation

### 1. **Component Documentation**

```typescript
/**
 * Themed Button Component
 *
 * A customizable button component that uses the theme system for consistent styling.
 *
 * @param variant - The button variant ('primary' | 'secondary' | 'outline')
 * @param size - The button size ('small' | 'medium' | 'large')
 * @param disabled - Whether the button is disabled
 * @param children - The button content
 */
const ThemedButton = ({
  variant = 'primary',
  size = 'medium',
  disabled,
  children,
}) => {
  // Component implementation
};
```

### 2. **Style Documentation**

```typescript
/**
 * Creates themed styles for a card component
 *
 * @param theme - The current theme object
 * @param variant - The card variant ('default' | 'elevated' | 'outlined')
 * @returns Themed styles object
 */
const createCardStyles = (
  theme: CustomTheme,
  variant: 'default' | 'elevated' | 'outlined',
) => {
  const baseStyles = {
    backgroundColor: theme.color.bgColor,
    padding: theme.spacing.base,
    borderRadius: theme.radius.button,
  };

  switch (variant) {
    case 'elevated':
      return {
        ...baseStyles,
        shadowColor: theme.color.black,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
      };
    case 'outlined':
      return {
        ...baseStyles,
        borderWidth: 1,
        borderColor: theme.color.dividerStokes,
      };
    default:
      return baseStyles;
  }
};
```

## 🔮 Future Considerations

1. **Theme Migration**: Plan for theme system updates
2. **Performance Monitoring**: Track theme usage and performance
3. **Accessibility**: Ensure theme supports accessibility requirements
4. **Internationalization**: Consider theme adaptations for different locales

---

This documentation covers best practices for working with the theme system. For more specific implementation details, refer to the other theme documentation sections.
