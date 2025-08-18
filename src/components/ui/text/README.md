# Text Component

A customizable, theme-aware text component that provides consistent typography across the application with support for various text variants, colors, sizes, and styling options.

## Overview

The `Text` component is a wrapper around React Native's `Text` component that integrates with the application's theme system. It provides a consistent way to display text with predefined styles while allowing customization through props.

## Features

- 🎨 **Theme Integration**: Automatically applies theme-based colors, typography, and spacing
- 🏷️ **Text Variants**: Pre-defined text styles for common use cases (body, heading, label, etc.)
- 🎯 **Customizable**: Override any style property through props
- 📱 **Responsive**: Adapts to different screen sizes and orientations
- 🔍 **Debugging**: Comprehensive logging for troubleshooting styling issues
- 🛡️ **Type Safe**: Full TypeScript support with proper type definitions
- 🌐 **Internationalization**: Support for i18n translations with interpolation

## Installation

The component is part of the UI components library and is automatically available when importing from the components directory:

```typescript
import Text from '../../components/ui/Text/Text';
```

## Basic Usage

### Simple Text

```tsx
import Text from '../../components/ui/Text/Text';

// Basic text with default styling
<Text>Hello, World!</Text>;
```

### Using Variants

```tsx
// Heading text
<Text variant="heading">Welcome to our app</Text>

// Body text
<Text variant="body">This is the main content of our application.</Text>

// Label text
<Text variant="label">Form Label</Text>

// Error text
<Text variant="error">This field is required</Text>

// Success text
<Text variant="success">Operation completed successfully</Text>
```

### Custom Styling

```tsx
// Custom color and size
<Text color="textHeading" size="lg">
  Custom styled text
</Text>

// Custom font weight and line height
<Text fontWeight="bold" lineHeight="xl">
  Bold text with custom line height
</Text>

// Combining variant with custom properties
<Text variant="heading" color="textHeading" size="xxl">
  Custom heading
</Text>
```

### Internationalization (i18n)

```tsx
// Simple translation
<Text i18nKey="common.welcome" />

// Translation with variables
<Text
  i18nKey="common.delivery_by"
  i18nVariables={{date: "Dec 25"}}
/>

// Translation with styling
<Text
  i18nKey="auth.login.login_to_shop"
  variant="heading"
  color="textHeading"
  size="xl"
/>

// Complex translation with multiple variables
<Text
  i18nKey="common.welcome_back"
  i18nVariables={{name: "John"}}
  variant="heading"
  color="textHeading"
  size="xl"
  fontWeight="bold"
/>

// Error handling with fallback
<Text i18nKey="invalid.key" variant="error" color="errorText">
  Fallback text when translation fails
</Text>
```

## Props

### Core Props

| Prop       | Type                   | Default     | Description                                                    |
| ---------- | ---------------------- | ----------- | -------------------------------------------------------------- |
| `children` | `React.ReactNode`      | `undefined` | The text content to display (ignored if `i18nKey` is provided) |
| `style`    | `StyleProp<TextStyle>` | `undefined` | Additional custom styles to apply                              |

### Theme Props

| Prop            | Type                  | Default      | Description                    |
| --------------- | --------------------- | ------------ | ------------------------------ |
| `variant`       | `TextVariant`         | `undefined`  | Pre-defined text style variant |
| `color`         | `TextColor`           | `'textBody'` | Theme color key for text color |
| `size`          | `keyof FontSize`      | `'base'`     | Theme font size key            |
| `fontWeight`    | `keyof FontWeight`    | `'regular'`  | Theme font weight key          |
| `lineHeight`    | `keyof LineHeight`    | `'base'`     | Theme line height key          |
| `letterSpacing` | `keyof LetterSpacing` | `'base'`     | Theme letter spacing key       |

### Internationalization Props

| Prop            | Type                  | Default     | Description                               |
| --------------- | --------------------- | ----------- | ----------------------------------------- |
| `i18nKey`       | `string`              | `undefined` | i18n translation key (overrides children) |
| `i18nVariables` | `Record<string, any>` | `undefined` | Variables for i18n interpolation          |

### Text Variants

The component supports the following predefined variants:

- `'body'` - Standard body text
- `'heading'` - Page or section headings
- `'label'` - Form labels and small text
- `'secondary'` - Secondary or muted text
- `'error'` - Error messages and warnings
- `'success'` - Success messages and confirmations
- `'saleBadge'` - Sale and promotional text
- `'footerBody'` - Footer content text
- `'information'` - Informational messages
- `'saleDiscount'` - Discount and price text
- `'footerHeading'` - Footer section headings

### Color Options

Available theme colors for text:

- `'textBody'` - Primary body text color
- `'textHeading'` - Heading text color
- `'textLabel'` - Label text color
- `'textSecondary'` - Secondary text color
- `'errorText'` - Error text color
- `'successText'` - Success text color
- `'saleBadgeText'` - Sale badge text color
- `'footerBodyText'` - Footer body text color
- `'informationText'` - Information text color
- `'saleDiscountText'` - Sale discount text color
- `'footerHeadingText'` - Footer heading text color

## Examples

### Form Labels

```tsx
<Text variant="label" color="textLabel">
  Email Address
</Text>
```

### Page Headings

```tsx
<Text variant="heading" color="textHeading">
  Product Details
</Text>
```

### Error Messages

```tsx
<Text variant="error" color="errorText">
  Please enter a valid email address
</Text>
```

### Success Messages

```tsx
<Text variant="success" color="successText">
  Your order has been placed successfully!
</Text>
```

### Promotional Text

```tsx
<Text variant="saleBadge" color="saleBadgeText">
  SALE: 50% OFF
</Text>
```

### Footer Content

```tsx
<Text variant="footerHeading" color="footerHeadingText">
  About Us
</Text>
<Text variant="footerBody" color="footerBodyText">
  Learn more about our company and mission.
</Text>
```

### Custom Styling

```tsx
// Large, bold text with custom color
<Text
  size="xl"
  fontWeight="bold"
  color="textHeading"
  lineHeight="lg"
>
  Custom styled heading
</Text>

// Small text with custom letter spacing
<Text
  size="sm"
  letterSpacing="md"
  color="textSecondary"
>
  Fine print text
</Text>
```

## Theme Integration

The component automatically integrates with the application's theme system through the `useCustomTheme` hook. It accesses the following theme properties:

- `theme.color` - Color palette for text colors
- `theme.typography.fontSize` - Font size definitions
- `theme.typography.fontWeight` - Font weight definitions
- `theme.typography.lineHeight` - Line height definitions
- `theme.typography.letterSpacing` - Letter spacing definitions

## Internationalization Integration

The component integrates with `react-i18next` for internationalization support:

- **Translation Lookup**: Uses `useTranslation` hook for translation resolution
- **Variable Interpolation**: Supports dynamic content with interpolation variables
- **Fallback Handling**: Gracefully falls back to children when translation fails
- **Error Logging**: Comprehensive error logging for debugging translation issues

### i18n Best Practices

- ✅ Use descriptive, hierarchical translation keys (e.g., `auth.login.welcome`)
- ✅ Always provide fallback text in `children` for critical content
- ✅ Use semantic variable names for interpolation
- ✅ Test translations with different languages and content lengths
- ✅ Keep translation keys consistent across the application

### Default Values

When theme properties are not available, the component falls back to these default values:

- **Font Size**: `16`
- **Font Weight**: `'400'`
- **Line Height**: `fontSize * 1.2`
- **Letter Spacing**: `0.2`
- **Color**: `theme.color.textBody`

## Styling Priority

The component applies styles in the following order (later styles override earlier ones):

1. **Base styles** - Default theme styles
2. **Variant styles** - Pre-defined text variants (if specified)
3. **Individual prop styles** - Custom color, size, weight, etc.
4. **Custom styles** - Additional styles passed via the `style` prop

## Performance Considerations

- The component uses direct theme property access for optimal performance
- Style generation is done on each render but is lightweight
- No complex memoization is used to avoid dependency management issues
- Logging is only active in development mode

## Debugging

The component provides comprehensive logging for debugging styling issues:

```typescript
// Enable debug logging to see style decisions
Logger.debug('Text', 'Rendering Text component', {
  variant: 'heading',
  color: 'textHeading',
  size: 'lg',
  fontWeight: 'bold',
});
```

### Common Debug Information

- Component rendering with props
- Style property applications
- Theme property access
- Fallback value usage
- Final style object generation

## TypeScript Support

The component is fully typed with TypeScript and provides:

- Proper prop type definitions
- Theme integration types
- Style property types
- Variant and color option types

### Type Definitions

```typescript
interface TextProps {
  style?: StyleProp<TextStyle>;
  color?: TextColor;
  size?: keyof FontSize;
  fontWeight?: keyof FontWeight;
  lineHeight?: keyof LineHeight;
  letterSpacing?: keyof LetterSpacing;
  children?: React.ReactNode;
  variant?: TextVariant;
  /** i18n translation key - if provided, children will be ignored */
  i18nKey?: string;
  /** Variables for i18n interpolation */
  i18nVariables?: Record<string, any>;
}
```

## Best Practices

### Do's

- ✅ Use variants for consistent styling across the app
- ✅ Leverage theme colors for brand consistency
- ✅ Combine variants with custom props for flexibility
- ✅ Use semantic color names (error, success, etc.)
- ✅ Provide meaningful text content for accessibility

### Don'ts

- ❌ Don't override too many props at once (use variants instead)
- ❌ Don't use hardcoded colors (use theme colors)
- ❌ Don't forget to provide fallback text for screen readers
- ❌ Don't use inappropriate variants for the content type

## Accessibility

The component supports accessibility features:

- Proper text scaling with system font size settings
- Semantic color usage for better contrast
- Screen reader compatibility
- High contrast mode support through theme colors

## Related Components

- **Button** - For interactive text elements
- **Input** - For form input labels
- **Card** - For content containers with text
- **Modal** - For modal content text

## File Structure

```
src/components/ui/Text/
├── Text.tsx          # Main component implementation
├── text.type.ts      # TypeScript type definitions
├── text.style.ts     # Style generation functions
└── README.md         # This documentation file
```

## Contributing

When contributing to the Text component:

1. Follow the existing code style and patterns
2. Add comprehensive logging for new features
3. Update type definitions for new props
4. Add examples to this documentation
5. Test with different theme configurations
6. Ensure accessibility compliance
