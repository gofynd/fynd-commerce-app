# Button Component

A customizable, theme-aware button component that provides consistent styling and behavior across the application, supporting multiple variants, sizes, icons, loading/disabled states, and full accessibility.

## Overview

The `Button` component is a wrapper around React Native's `Pressable` that integrates with the application's theme system. It provides a consistent way to display interactive buttons with predefined styles, while allowing customization through props.

## Features

- 🎨 **Theme Integration**: Automatically applies theme-based colors, spacing, and border radius
- 🏷️ **Variants**: Pre-defined button styles (primary, secondary, tertiary)
- 📏 **Sizes**: Full-width and half-width options
- 🏃 **Loading State**: Built-in loading indicator disables interaction
- 🚫 **Disabled State**: Visual and functional disabled state
- 🖼️ **Icon Support**: Optional icons on left or right
- 🌐 **Internationalization**: i18n support for button text
- 🛡️ **Type Safe**: Full TypeScript support
- ♿ **Accessibility**: Proper roles, labels, and states
- 🧩 **Customizable**: Override any style property through props

## Installation

The component is part of the UI components library and is automatically available when importing from the components directory:

```typescript
import {Button} from '../../components/ui/button/button';
```

## Basic Usage

### Simple Button

```tsx
<Button title="Click Me" onPress={() => alert('Clicked!')} />
```

### With Variant and Size

```tsx
<Button title="Primary" variant="primary" size="full" onPress={handlePress} />
<Button title="Secondary" variant="secondary" size="half" onPress={handlePress} />
<Button title="Tertiary" variant="tertiary" onPress={handlePress} />
```

### With Icon

```tsx
import {MyIcon} from '../assets/icons';
<Button
  title="With Icon"
  icon={<MyIcon />}
  iconPosition="left"
  onPress={handlePress}
/>;
```

### Loading and Disabled

```tsx
<Button title="Loading..." loading onPress={handlePress} />
<Button title="Disabled" disabled onPress={handlePress} />
```

### Internationalization (i18n)

```tsx
<Button i18nKey="button.submit" onPress={handleSubmit} />
<Button i18nKey="button.greet" i18nVariables={{name: 'John'}} onPress={handleGreet} />
```

## Props

| Prop                 | Type                                     | Default     | Description                                        |
| -------------------- | ---------------------------------------- | ----------- | -------------------------------------------------- |
| `title`              | `React.ReactNode`                        | —           | The button text (ignored if `i18nKey` is provided) |
| `onPress`            | `() => void`                             | —           | Function to call on button press                   |
| `variant`            | `'primary' \| 'secondary' \| 'tertiary'` | `'primary'` | Button style variant                               |
| `size`               | `'half' \| 'full'`                       | `'full'`    | Button width/height preset                         |
| `loading`            | `boolean`                                | `false`     | Shows loading indicator and disables button        |
| `disabled`           | `boolean`                                | `false`     | Disables the button                                |
| `icon`               | `React.ReactNode`                        | —           | Icon to display                                    |
| `iconPosition`       | `'left' \| 'right'`                      | `'left'`    | Position of the icon                               |
| `iconStyle`          | `StyleProp<ViewStyle>`                   | —           | Custom style for the icon container                |
| `style`              | `StyleProp<ViewStyle>`                   | —           | Custom style for the button container              |
| `textStyle`          | `StyleProp<TextStyle>`                   | —           | Custom style for the button text                   |
| `textProps`          | `TextProps`                              | —           | Props to pass to the inner Text component          |
| `textVariant`        | `TextProps['variant']`                   | `'label'`   | Text variant for the button text                   |
| `color`              | `string`                                 | —           | Custom background color                            |
| `textContainerStyle` | `StyleProp<ViewStyle>`                   | —           | Custom style for the text container                |
| `disabledStyle`      | `StyleProp<ViewStyle>`                   | —           | Custom style for the disabled state                |
| `i18nKey`            | `string`                                 | —           | i18n translation key for button text               |
| `i18nVariables`      | `Record<string, any>`                    | —           | Variables for i18n interpolation                   |

## Variants

- **Primary**: Solid background, main action
- **Secondary**: Outlined, secondary action
- **Tertiary**: Minimal, link-style button

## Sizes

- **Full**: 90% of screen width, 50px height
- **Half**: 50% of screen width, 40px height

## Icon Support

- Pass any React node as `icon`
- Use `iconPosition` to place left or right
- Style with `iconStyle`

## Loading and Disabled States

- `loading` shows an `ActivityIndicator` and disables the button
- `disabled` applies disabled styles and disables interaction

## Custom Styling

- Use `style` for the button container
- Use `textStyle` for the button text
- Use `iconStyle` for the icon
- Use `disabledStyle` for custom disabled appearance
- Use `textContainerStyle` for the text wrapper

## Accessibility

- Sets `accessibilityRole="button"`
- Sets `accessibilityLabel` to the button text
- Sets `accessibilityState` for `disabled` and `loading`
- Fully compatible with screen readers

## Theme & i18n Integration

- Uses theme colors, spacing, and radius via `useCustomTheme`
- Button text supports i18n via `i18nKey` and `i18nVariables`
- Passes all extra props to the underlying `Pressable`

## Best Practices

- Use variants for consistent UI
- Use loading state for async actions
- Prefer i18n for all user-facing text
- Use icons for visual cues, but never as the only content
- Always provide an `onPress` handler unless the button is purely decorative

## Troubleshooting

- If the button does not respond, check `disabled` and `loading` props
- If the text does not appear, ensure `title` or `i18nKey` is set
- For custom styles, use the appropriate style prop (`style`, `textStyle`, etc.)

## File Structure

```
src/components/ui/button/
├── button.tsx         # Main component implementation
├── button.type.ts     # TypeScript type definitions
├── button.style.ts    # Style generation functions
└── README.md          # This documentation file
```

## Contributing

- Follow the existing code style and patterns
- Add comprehensive logging for new features
- Update type definitions for new props
- Add examples to this documentation
- Test with different theme configurations
- Ensure accessibility compliance

## Related Components

- **Text** – For styled text inside or outside buttons
- **Input** – For form input fields
- **Card** – For content containers with actions
- **Modal** – For modal dialogs with action buttons
