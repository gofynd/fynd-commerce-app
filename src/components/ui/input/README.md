# Input Component

A customizable, theme-aware input component that provides enhanced functionality over React Native's TextInput, including validation, error handling, icons, i18n support, and comprehensive logging.

## Overview

The `Input` component is a wrapper around React Native's `TextInput` that provides additional features like validation states, error messages, left/right icons, i18n support, and focus handling. It integrates with the application's theme system and provides comprehensive logging for debugging.

## Features

- 🎨 **Theme Integration**: Automatically applies theme-based colors, spacing, and styling
- 🏷️ **Variants**: Pre-defined input styles (outlined, underline)
- 🔍 **Validation**: Built-in error states and validation messages
- 🖼️ **Icon Support**: Optional left and right icons
- 🌐 **Internationalization**: i18n support for labels, placeholders, and error messages
- 📝 **Comprehensive Logging**: Detailed error and interaction logging
- 🛡️ **Type Safe**: Full TypeScript support
- ♿ **Accessibility**: Proper accessibility labels and roles
- 🧩 **Customizable**: Extensive styling and behavior options
- ⚡ **Debounced**: Text changes are debounced to prevent rapid firing

## Installation

The component is part of the UI components library and is automatically available when importing from the components directory:

```typescript
import Input from '../../components/ui/input/input';
```

## Basic Usage

### Simple Input

```tsx
<Input
  label="Email"
  placeholder="Enter your email"
  onChangeText={text => setEmail(text)}
/>
```

### With Validation

```tsx
<Input
  label="Email"
  placeholder="Enter your email"
  mandatory
  onChangeText={text => setEmail(text)}
  errorMsg={emailError}
/>
```

### With Icons

```tsx
import {EmailIcon, EyeIcon} from '../assets/icons';

<Input
  label="Email"
  placeholder="Enter your email"
  leftIcon={<EmailIcon />}
  rightIcon={<EyeIcon />}
  onChangeText={text => setEmail(text)}
/>;
```

### With i18n

```tsx
<Input
  labelI18nKey="form.email.label"
  placeholderI18nKey="form.email.placeholder"
  errorMsgI18nKey="form.email.error"
  onChangeText={text => setEmail(text)}
/>
```

## Props

| Prop                       | Type                        | Default       | Description                    |
| -------------------------- | --------------------------- | ------------- | ------------------------------ |
| `variant`                  | `'outlined' \| 'underline'` | `'underline'` | Input style variant            |
| `containerStyle`           | `ViewStyle`                 | —             | Container styles               |
| `leftIcon`                 | `React.ReactElement`        | —             | Icon to display on the left    |
| `rightIcon`                | `React.ReactElement`        | —             | Icon to display on the right   |
| `leftContainerStyle`       | `ViewStyle`                 | —             | Left icon container styles     |
| `rightComponentStyle`      | `ViewStyle`                 | —             | Right icon container styles    |
| `errorMsg`                 | `string`                    | —             | Error message to display       |
| `errorMsgContainerStyle`   | `ViewStyle`                 | —             | Error container styles         |
| `errorMsgStyle`            | `TextStyle`                 | —             | Error text styles              |
| `disabledStyle`            | `ViewStyle`                 | —             | Disabled state styles          |
| `labelStyle`               | `TextStyle`                 | —             | Label text styles              |
| `label`                    | `string`                    | —             | Input label text               |
| `labelContainer`           | `ViewStyle`                 | —             | Label container styles         |
| `mandatory`                | `boolean`                   | `false`       | Whether field is required      |
| `inputContainerStyle`      | `ViewStyle`                 | —             | Input container styles         |
| `labelI18nKey`             | `string`                    | —             | i18n key for label             |
| `labelI18nVariables`       | `Record<string, string>`    | —             | Variables for label i18n       |
| `errorMsgI18nKey`          | `string`                    | —             | i18n key for error message     |
| `errorMsgI18nVariables`    | `Record<string, string>`    | —             | Variables for error i18n       |
| `placeholderI18nKey`       | `string`                    | —             | i18n key for placeholder       |
| `placeholderI18nVariables` | `Record<string, string>`    | —             | Variables for placeholder i18n |
| `testID`                   | `string`                    | —             | Test ID for testing purposes   |

## Variants

### Underline (Default)

```tsx
<Input label="Email" placeholder="Enter your email" variant="underline" />
```

- Bottom border only
- Clean, minimal appearance

### Outlined

```tsx
<Input label="Email" placeholder="Enter your email" variant="outlined" />
```

- Full border around input
- More prominent appearance

## Validation & Error States

The component provides built-in error handling:

```tsx
<Input
  label="Email"
  placeholder="Enter your email"
  mandatory
  onChangeText={text => setEmail(text)}
  errorMsg={emailError}
/>
```

- **Error Styling**: Red borders when error is present
- **Error Messages**: Displayed below the input
- **Mandatory Indicator**: Red asterisk for required fields

## Icon Support

Add icons to enhance the input experience:

```tsx
// Left icon
<Input
  label="Email"
  leftIcon={<EmailIcon />}
  placeholder="Enter your email"
/>

// Right icon
<Input
  label="Password"
  rightIcon={<EyeIcon />}
  placeholder="Enter your password"
/>

// Both icons
<Input
  label="Search"
  leftIcon={<SearchIcon />}
  rightIcon={<ClearIcon />}
  placeholder="Search..."
/>
```

## Internationalization (i18n)

The component supports i18n for all text elements:

```tsx
<Input
  labelI18nKey="form.email.label"
  labelI18nVariables={{field: 'email'}}
  placeholderI18nKey="form.email.placeholder"
  errorMsgI18nKey="form.email.error"
  errorMsgI18nVariables={{minLength: '8'}}
  onChangeText={text => setEmail(text)}
/>
```

## Focus States

The component automatically handles focus states:

- **Focus**: Border color changes to theme text color
- **Blur**: Returns to default border color
- **Error**: Red border overrides focus state

## Accessibility

The component includes proper accessibility features:

- `accessibilityLabel` from label or placeholder
- `accessibilityRole="text"`
- Proper focus handling
- Screen reader compatibility

```tsx
<Input
  label="Email Address"
  placeholder="Enter your email address"
  testID="email-input"
/>
```

## Theme Integration

The component integrates with the application's theme system:

- Uses theme colors for borders, backgrounds, and text
- Consistent spacing and typography
- Adapts to theme changes

## Logging

The component provides comprehensive logging:

- **Debug**: Text changes, focus/blur events
- **Error**: i18n translation failures
- **Info**: Error message rendering

```typescript
// Example log output
Logger.debug('Input', 'Text changed', {
  text: 'user@example...',
  hasError: false,
});

Logger.debug('Input', 'Input focused', {
  hasError: false,
  variant: 'outlined',
});
```

## Best Practices

### Do's

- ✅ Always provide meaningful labels for accessibility
- ✅ Use error messages for validation feedback
- ✅ Use i18n for all user-facing text
- ✅ Provide testID for testing purposes
- ✅ Use appropriate variants for your design

### Don'ts

- ❌ Don't use inputs without labels
- ❌ Don't rely on placeholder text for critical information
- ❌ Don't forget to handle validation states
- ❌ Don't use hardcoded colors (use theme colors)

## Performance Considerations

- Text changes are debounced to prevent excessive re-renders
- Focus/blur events are optimized with useCallback
- Style calculations are memoized
- Error states are efficiently managed

## Troubleshooting

### Common Issues

1. **Error message not showing**: Check if `errorMsg` prop is set
2. **Icons not displaying**: Verify icon components are valid React elements
3. **i18n not working**: Check translation keys and variables
4. **Focus styles not applying**: Verify theme colors are properly set

### Debug Tips

- Check console logs for detailed interaction information
- Verify theme integration is working
- Test with different validation states
- Use React Native Debugger for style inspection

## File Structure

```
src/components/ui/input/
├── input.tsx         # Main component implementation
├── input.type.ts     # TypeScript type definitions
├── input.style.ts    # Style generation functions
└── README.md         # This documentation file
```

## Contributing

When contributing to the Input component:

1. Follow the existing code style and patterns
2. Add comprehensive logging for new features
3. Update type definitions for new props
4. Add examples to this documentation
5. Test with different validation scenarios
6. Ensure accessibility compliance
7. Test i18n functionality

## Related Components

- **Button** – For form submission actions
- **Text** – For labels and error messages
- **Card** – For form containers
- **Modal** – For form dialogs

## Examples

### Email Input with Validation

```tsx
<Input
  label="Email Address"
  placeholder="Enter your email address"
  variant="outlined"
  mandatory
  leftIcon={<EmailIcon />}
  onChangeText={text => setEmail(text)}
  errorMsg={emailError}
  testID="email-input"
/>
```

### Password Input with Toggle

```tsx
<Input
  label="Password"
  placeholder="Enter your password"
  variant="underline"
  mandatory
  leftIcon={<LockIcon />}
  rightIcon={showPassword ? <EyeOffIcon /> : <EyeIcon />}
  secureTextEntry={!showPassword}
  onChangeText={text => setPassword(text)}
  errorMsg={passwordError}
  testID="password-input"
/>
```

### Search Input

```tsx
<Input
  placeholder="Search products..."
  variant="outlined"
  leftIcon={<SearchIcon />}
  rightIcon={searchText ? <ClearIcon /> : null}
  onChangeText={text => setSearchText(text)}
  testID="search-input"
/>
```

### Form Input with i18n

```tsx
<Input
  labelI18nKey="form.phone.label"
  placeholderI18nKey="form.phone.placeholder"
  errorMsgI18nKey="form.phone.error"
  errorMsgI18nVariables={{format: 'XXX-XXX-XXXX'}}
  variant="outlined"
  mandatory
  keyboardType="phone-pad"
  onChangeText={text => setPhone(text)}
  errorMsg={phoneError}
  testID="phone-input"
/>
```
