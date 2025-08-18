# Theme Customization Documentation

This document explains how to extend and customize themes in the Fynd Commerce App, including adding custom fonts, colors, sizes, and other design tokens.

## 🎯 Overview

The theme system is designed to be highly extensible, allowing you to:

- Add custom colors and color variants
- Define custom typography configurations
- Create custom spacing and layout values
- Extend theme types for new properties
- Override default theme values
- Create theme presets and variants

## 🎨 Color Customization

### 1. **Adding Custom Colors**

#### Extend Color Palette Type

```typescript
// src/app/types/theme.type.ts
export type CustomColorPallete =
  | 'primaryColor'
  | 'secondaryColor'
  | 'accentColor'
  // ... existing colors
  | 'customBrandColor' // Add your custom colors
  | 'customAccentColor'
  | 'customNeutralColor'
  | 'customSuccessColor'
  | 'customWarningColor'
  | 'customErrorColor';
```

#### Add Custom Colors to Theme Mapping

```typescript
// In ThemeProvider createThemeMapping function
const mappedTheme = {
  color: {
    // ... existing colors

    // Custom brand colors
    customBrandColor: generalColor?.custom?.brand_color || '#FF6B35',
    customAccentColor: generalColor?.custom?.accent_color || '#4ECDC4',
    customNeutralColor: generalColor?.custom?.neutral_color || '#95A5A6',

    // Custom semantic colors
    customSuccessColor: generalColor?.custom?.success_color || '#27AE60',
    customWarningColor: generalColor?.custom?.warning_color || '#F39C12',
    customErrorColor: generalColor?.custom?.error_color || '#E74C3C',

    // Custom color variants
    customBrandColorLight: generalColor?.custom?.brand_color_light || '#FF8A65',
    customBrandColorDark: generalColor?.custom?.brand_color_dark || '#D84315',
  },
  // ... rest of theme
};
```

#### Server Configuration Structure

```typescript
// Server theme configuration
{
  palette: {
    general_setting: {
      // ... existing settings
      custom: {
        brand_color: string;
        accent_color: string;
        neutral_color: string;
        success_color: string;
        warning_color: string;
        error_color: string;
        brand_color_light: string;
        brand_color_dark: string;
      }
    }
  }
}
```

### 2. **Color Variants System**

#### Create Color Variants

```typescript
// Utility function to generate color variants
const generateColorVariants = (baseColor: string) => {
  return {
    base: baseColor,
    light: lightenColor(baseColor, 0.2),
    dark: darkenColor(baseColor, 0.2),
    lighter: lightenColor(baseColor, 0.4),
    darker: darkenColor(baseColor, 0.4),
  };
};

// Usage in theme mapping
const customBrandVariants = generateColorVariants(
  generalColor?.custom?.brand_color || '#FF6B35',
);

const mappedTheme = {
  color: {
    // ... existing colors
    customBrand: customBrandVariants.base,
    customBrandLight: customBrandVariants.light,
    customBrandDark: customBrandVariants.dark,
    customBrandLighter: customBrandVariants.lighter,
    customBrandDarker: customBrandVariants.darker,
  },
};
```

### 3. **Semantic Color System**

#### Define Semantic Colors

```typescript
// Create semantic color system
const semanticColors = {
  // Status colors
  success: {
    primary: generalColor?.custom?.success_color || '#27AE60',
    light: lightenColor(generalColor?.custom?.success_color || '#27AE60', 0.3),
    dark: darkenColor(generalColor?.custom?.success_color || '#27AE60', 0.3),
  },
  warning: {
    primary: generalColor?.custom?.warning_color || '#F39C12',
    light: lightenColor(generalColor?.custom?.warning_color || '#F39C12', 0.3),
    dark: darkenColor(generalColor?.custom?.warning_color || '#F39C12', 0.3),
  },
  error: {
    primary: generalColor?.custom?.error_color || '#E74C3C',
    light: lightenColor(generalColor?.custom?.error_color || '#E74C3C', 0.3),
    dark: darkenColor(generalColor?.custom?.error_color || '#E74C3C', 0.3),
  },
  info: {
    primary: generalColor?.custom?.info_color || '#3498DB',
    light: lightenColor(generalColor?.custom?.info_color || '#3498DB', 0.3),
    dark: darkenColor(generalColor?.custom?.info_color || '#3498DB', 0.3),
  },
};

// Add to theme mapping
const mappedTheme = {
  color: {
    // ... existing colors
    ...semanticColors,
  },
};
```

## 📝 Typography Customization

### 1. **Custom Font Families**

#### Extend Font Family Types

```typescript
// src/app/types/theme.type.ts
export type Typography = {
  fontFamily: {
    regular: string;
    medium: string;
    bold: string;
    // Add custom font families
    display: string;
    mono: string;
    serif: string;
    customBrand: string;
  };
  // ... rest of typography
};
```

#### Add Custom Fonts to Theme

```typescript
// In ThemeProvider
const mappedTheme = {
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
      // Custom fonts
      display: fonts?.display_family || 'System',
      mono: fonts?.mono_family || 'Courier',
      serif: fonts?.serif_family || 'Times',
      customBrand: fonts?.brand_family || 'System',
    },
    // ... rest of typography
  },
};
```

### 2. **Custom Font Sizes**

#### Extend Font Size System

```typescript
export type FontSize = {
  xs: number;
  sm: number;
  base: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  heading: number;
  // Add custom sizes
  display: number;
  hero: number;
  micro: number;
  nano: number;
};
```

#### Add Custom Font Sizes

```typescript
const mappedTheme = {
  typography: {
    fontSize: {
      // ... existing sizes
      display: fontScale(48),
      hero: fontScale(64),
      micro: fontScale(8),
      nano: fontScale(6),
    },
    lineHeight: {
      // ... existing line heights
      display: lineHeightScale(48, 1.1),
      hero: lineHeightScale(64, 1.05),
      micro: lineHeightScale(8, 1.5),
      nano: lineHeightScale(6, 1.5),
    },
    letterSpacing: {
      // ... existing letter spacing
      display: moderateScale(2.0, 0.5),
      hero: moderateScale(3.0, 0.5),
      micro: moderateScale(0.1, 0.5),
      nano: moderateScale(0.05, 0.5),
    },
  },
};
```

### 3. **Custom Font Weights**

#### Extend Font Weight System

```typescript
export type FontWeight = {
  regular: TextStyle['fontWeight'];
  medium: TextStyle['fontWeight'];
  bold: TextStyle['fontWeight'];
  // Add custom weights
  light: TextStyle['fontWeight'];
  semibold: TextStyle['fontWeight'];
  extrabold: TextStyle['fontWeight'];
  black: TextStyle['fontWeight'];
};
```

#### Add Custom Font Weights

```typescript
const mappedTheme = {
  typography: {
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },
  },
};
```

## 📏 Spacing Customization

### 1. **Custom Spacing Scale**

#### Extend Spacing Types

```typescript
export type Spacing = {
  none: number;
  xs: number;
  sm: number;
  md: number;
  base: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
  // Add custom spacing
  micro: number;
  nano: number;
  huge: number;
  massive: number;
};
```

#### Add Custom Spacing Values

```typescript
const mappedTheme = {
  spacing: {
    // ... existing spacing
    micro: normalScale(2),
    nano: normalScale(1),
    huge: normalScale(64),
    massive: normalScale(96),
  },
};
```

### 2. **Component-Specific Spacing**

#### Create Component Spacing

```typescript
const componentSpacing = {
  // Button spacing
  buttonPadding: {
    small: normalScale(8),
    medium: normalScale(12),
    large: normalScale(16),
  },

  // Card spacing
  cardPadding: {
    compact: normalScale(12),
    comfortable: normalScale(16),
    spacious: normalScale(24),
  },

  // Form spacing
  formSpacing: {
    fieldGap: normalScale(16),
    sectionGap: normalScale(24),
    groupGap: normalScale(8),
  },
};

// Add to theme
const mappedTheme = {
  spacing: {
    // ... existing spacing
    ...componentSpacing,
  },
};
```

## 🔄 Layout Customization

### 1. **Custom Layout Properties**

#### Extend Layout Types

```typescript
export type Layout = {
  productImgAspectRatio: number;
  // Add custom layout properties
  containerMaxWidth: number;
  sidebarWidth: number;
  headerHeight: number;
  footerHeight: number;
  borderRadius: {
    small: number;
    medium: number;
    large: number;
    round: number;
  };
  shadows: {
    small: object;
    medium: object;
    large: object;
  };
};
```

#### Add Custom Layout Values

```typescript
const mappedTheme = {
  layout: {
    productImgAspectRatio: generalColor?.shape?.product_img_aspect_ratio || 0.8,
    // Custom layout properties
    containerMaxWidth: 1200,
    sidebarWidth: normalScale(280),
    headerHeight: normalScale(64),
    footerHeight: normalScale(80),
    borderRadius: {
      small: normalScale(4),
      medium: normalScale(8),
      large: normalScale(12),
      round: normalScale(50),
    },
    shadows: {
      small: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      },
      medium: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
      },
      large: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
      },
    },
  },
};
```

## 🎨 Theme Presets

### 1. **Create Theme Presets**

#### Define Theme Presets

```typescript
// src/app/config/theme-presets.ts
export const themePresets = {
  default: {
    name: 'Default',
    colors: {
      primaryColor: '#4e3f09',
      secondaryColor: '#26201a',
      accentColor: '#e7dbc2',
    },
  },
  modern: {
    name: 'Modern',
    colors: {
      primaryColor: '#2563eb',
      secondaryColor: '#1e293b',
      accentColor: '#3b82f6',
    },
  },
  warm: {
    name: 'Warm',
    colors: {
      primaryColor: '#dc2626',
      secondaryColor: '#7f1d1d',
      accentColor: '#fbbf24',
    },
  },
  cool: {
    name: 'Cool',
    colors: {
      primaryColor: '#059669',
      secondaryColor: '#064e3b',
      accentColor: '#10b981',
    },
  },
};
```

#### Apply Theme Preset

```typescript
// Function to apply theme preset
const applyThemePreset = (presetName: string) => {
  const preset = themePresets[presetName];
  if (preset) {
    // Update theme with preset values
    setTheme(prev => ({
      ...prev,
      color: {
        ...prev.color,
        ...preset.colors,
      },
    }));
  }
};
```

### 2. **Dynamic Theme Switching**

#### Theme Switcher Component

```typescript
const ThemeSwitcher = () => {
  const theme = useCustomTheme();

  const styles = useThemedStyles(theme => ({
    container: {
      padding: theme.spacing.md,
      backgroundColor: theme.color.bgColor,
    },
    button: {
      backgroundColor: theme.color.buttonPrimary,
      padding: theme.spacing.sm,
      borderRadius: theme.radius.button,
      marginBottom: theme.spacing.sm,
    },
    buttonText: {
      color: theme.color.white,
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.medium,
    },
  }));

  return (
    <View style={styles.container}>
      {Object.keys(themePresets).map(presetName => (
        <TouchableOpacity
          key={presetName}
          style={styles.button}
          onPress={() => applyThemePreset(presetName)}>
          <Text style={styles.buttonText}>{themePresets[presetName].name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
```

## 🔧 Advanced Customization

### 1. **Custom Theme Hooks**

#### Create Custom Theme Hook

```typescript
// src/shared/hooks/use-custom-theme-extensions.ts
import {useCustomTheme} from './use-custom-theme';

export const useCustomThemeExtensions = () => {
  const theme = useCustomTheme();

  // Custom color utilities
  const getColorVariant = (color: string, variant: 'light' | 'dark') => {
    // Implementation for color variant generation
  };

  // Custom spacing utilities
  const getResponsiveSpacing = (base: number, multiplier: number) => {
    return theme.spacing.base * multiplier;
  };

  // Custom typography utilities
  const getTextStyle = (
    size: keyof typeof theme.typography.fontSize,
    weight?: keyof typeof theme.typography.fontWeight,
  ) => {
    return {
      fontSize: theme.typography.fontSize[size],
      fontWeight: weight
        ? theme.typography.fontWeight[weight]
        : theme.typography.fontWeight.regular,
      lineHeight: theme.typography.lineHeight[size],
      letterSpacing: theme.typography.letterSpacing[size],
    };
  };

  return {
    theme,
    getColorVariant,
    getResponsiveSpacing,
    getTextStyle,
  };
};
```

### 2. **Theme Utilities**

#### Create Theme Utility Functions

```typescript
// src/shared/utils/theme-utils.ts
import {CustomTheme} from '../../app/types/theme.type';

export const themeUtils = {
  // Color utilities
  lightenColor: (color: string, amount: number) => {
    // Implementation for lightening colors
  },

  darkenColor: (color: string, amount: number) => {
    // Implementation for darkening colors
  },

  // Spacing utilities
  createSpacingScale: (base: number, ratio: number) => {
    return {
      xs: base * Math.pow(ratio, 0),
      sm: base * Math.pow(ratio, 1),
      md: base * Math.pow(ratio, 2),
      lg: base * Math.pow(ratio, 3),
      xl: base * Math.pow(ratio, 4),
    };
  },

  // Typography utilities
  createTypographyScale: (base: number, ratio: number) => {
    return {
      xs: base * Math.pow(ratio, -2),
      sm: base * Math.pow(ratio, -1),
      base: base,
      md: base * Math.pow(ratio, 1),
      lg: base * Math.pow(ratio, 2),
      xl: base * Math.pow(ratio, 3),
      xxl: base * Math.pow(ratio, 4),
      heading: base * Math.pow(ratio, 5),
    };
  },
};
```

## 🚀 Best Practices

### 1. **Type Safety**

- Always extend TypeScript types when adding new properties
- Use strict typing for all custom theme properties
- Validate theme data at runtime

### 2. **Naming Conventions**

- Use consistent naming for custom properties
- Follow existing naming patterns
- Use descriptive names for custom values

### 3. **Responsive Design**

- Use responsive scaling functions for all dimensional values
- Consider different screen sizes when defining custom values
- Test custom themes on various devices

### 4. **Performance**

- Memoize custom theme calculations
- Avoid expensive operations in theme mapping
- Use efficient color manipulation libraries

### 5. **Maintainability**

- Document custom theme properties
- Create reusable theme utilities
- Keep customizations organized and modular

## 🔮 Future Enhancements

1. **Theme Builder UI**: Visual theme customization interface
2. **Theme Templates**: Pre-built theme templates for common use cases
3. **Theme Export/Import**: Theme sharing and distribution
4. **Advanced Color Tools**: Color palette generators and analyzers

---

This documentation covers theme customization. For more specific implementation details, refer to the other theme documentation sections.
