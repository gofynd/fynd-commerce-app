# Loader Component

A customizable, theme-aware loading spinner component that provides visual feedback during asynchronous operations with optional loading text and conditional rendering.

## Overview

The `Loader` component is a wrapper around React Native's `ActivityIndicator` that provides additional features like conditional rendering, loading text, custom styling, and accessibility support. It integrates with the application's theme system and provides a consistent loading experience across the app.

## Features

- 🎯 **Conditional Rendering**: Show/hide loader based on loading state
- 🎨 **Theme Integration**: Automatically applies theme-based colors and styling
- 📏 **Size Variants**: Pre-defined sizes (small, large) or custom numeric sizes
- 🌈 **Color Customization**: Customizable spinner color
- 📝 **Loading Text**: Optional text display below the spinner
- 🛡️ **Type Safe**: Full TypeScript support
- ♿ **Accessibility**: Proper accessibility roles and labels
- 🧩 **Customizable**: Extensive styling and behavior options
- ⚡ **Lightweight**: Minimal performance impact

## Installation

The component is part of the UI components library and is automatically available when importing from the components directory:

```typescript
import Loader from '../../components/ui/loader/loader';
```

## Basic Usage

### Simple Loader

```tsx
<Loader />
```

### Conditional Loading

```tsx
<Loader loading={isLoading} />
```

### With Loading Text

```tsx
<Loader loadingText="Loading..." />
```

### Custom Size and Color

```tsx
<Loader size="large" color="#FF0000" loadingText="Processing..." />
```

## Props

| Prop          | Type                           | Default     | Description                                    |
| ------------- | ------------------------------ | ----------- | ---------------------------------------------- |
| `loading`     | `boolean`                      | `true`      | Whether to show the loader                     |
| `size`        | `'small' \| 'large' \| number` | `'large'`   | Size of the spinner                            |
| `color`       | `string`                       | `'#007AFF'` | Color of the spinner                           |
| `style`       | `StyleProp<ViewStyle>`         | —           | Container styles                               |
| `loadingText` | `string`                       | —           | Optional loading text to display below spinner |
| `textStyle`   | `TextStyle`                    | —           | Optional style for the loading text            |
| `testID`      | `string`                       | `'loader'`  | Test ID for testing purposes                   |

## Size Variants

### Small

```tsx
<Loader size="small" />
```

- Compact spinner for inline loading states

### Large (Default)

```tsx
<Loader size="large" />
```

- Standard size for most loading scenarios

### Custom Size

```tsx
<Loader size={50} />
```

- Numeric size for precise control

## Color Customization

### Default Color

```tsx
<Loader />
```

- Uses iOS blue (#007AFF) by default

### Custom Color

```tsx
<Loader color="#FF0000" />
```

- Any valid color string (hex, rgb, named colors)

### Theme Color

```tsx
<Loader color={theme.colors.primary} />
```

- Integrate with your theme system

## Loading Text

### Basic Text

```tsx
<Loader loadingText="Loading..." />
```

### Custom Styled Text

```tsx
<Loader
  loadingText="Processing your request..."
  textStyle={{fontSize: 18, color: '#666'}}
/>
```

### No Text (Default)

```tsx
<Loader />
```

- Spinner only, no text displayed

## Conditional Rendering

### Show/Hide Based on State

```tsx
const [isLoading, setIsLoading] = useState(false);

<Loader loading={isLoading} />;
```

### With Loading Text

```tsx
<Loader loading={isLoading} loadingText="Fetching data..." />
```

### Complete Example

```tsx
const [isLoading, setIsLoading] = useState(false);
const [data, setData] = useState(null);

useEffect(() => {
  setIsLoading(true);
  fetchData()
    .then(setData)
    .finally(() => setIsLoading(false));
}, []);

return (
  <View>
    {isLoading ? (
      <Loader loadingText="Loading data..." />
    ) : (
      <DataDisplay data={data} />
    )}
  </View>
);
```

## Custom Styling

### Container Styling

```tsx
<Loader
  style={{
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 20,
  }}
/>
```

### Text Styling

```tsx
<Loader
  loadingText="Loading..."
  textStyle={{
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  }}
/>
```

### Combined Styling

```tsx
<Loader
  style={containerStyle}
  textStyle={textStyle}
  loadingText="Processing..."
/>
```

## Accessibility

The component includes proper accessibility features:

- `accessibilityRole="progressbar"` for the container
- `accessibilityRole="text"` for the loading text
- Proper testID support for testing

```tsx
<Loader loadingText="Loading user data" testID="user-loader" />
```

## Theme Integration

The component integrates with the application's theme system:

- Uses theme colors when available
- Consistent spacing and typography
- Adapts to theme changes

```tsx
<Loader color={theme.colors.primary} textStyle={{color: theme.colors.text}} />
```

## Best Practices

### Do's

- ✅ Use conditional rendering with the `loading` prop
- ✅ Provide meaningful loading text for better UX
- ✅ Use appropriate sizes for different contexts
- ✅ Integrate with your theme system
- ✅ Provide testID for testing purposes
- ✅ Use semantic colors for better accessibility

### Don'ts

- ❌ Don't use loaders without proper loading states
- ❌ Don't use overly long loading text
- ❌ Don't use hardcoded colors (use theme colors)
- ❌ Don't forget to handle loading state changes
- ❌ Don't use loaders for very short operations (< 200ms)

## Performance Considerations

- **Lightweight**: Minimal performance impact
- **Conditional Rendering**: Only renders when needed
- **Efficient**: Uses native ActivityIndicator
- **Memory Friendly**: No unnecessary re-renders

## Troubleshooting

### Common Issues

1. **Loader not showing**: Check if `loading` prop is `true`
2. **Text not displaying**: Verify `loadingText` prop is set
3. **Wrong size**: Check `size` prop value
4. **Color not applying**: Verify color format is correct

### Debug Tips

- Use testID to verify component rendering
- Check console for any style warnings
- Verify theme integration is working
- Test with different loading states

## File Structure

```
src/components/ui/loader/
├── loader.tsx         # Main component implementation
├── loader.type.ts     # TypeScript type definitions
└── README.md          # This documentation file
```

## Contributing

When contributing to the Loader component:

1. Follow the existing code style and patterns
2. Update type definitions for new props
3. Add examples to this documentation
4. Test with different loading scenarios
5. Ensure accessibility compliance
6. Test theme integration

## Related Components

- **Button** – For actions that trigger loading states
- **Text** – For loading text styling
- **Card** – For loading content containers
- **Modal** – For loading overlays

## Examples

### Data Loading

```tsx
const DataLoader = ({isLoading, data}) => {
  if (isLoading) {
    return (
      <Loader loadingText="Loading data..." size="large" testID="data-loader" />
    );
  }

  return <DataDisplay data={data} />;
};
```

### Form Submission

```tsx
const SubmitButton = ({isSubmitting, onSubmit}) => {
  return (
    <View>
      {isSubmitting ? (
        <Loader size="small" loadingText="Submitting..." color="#4CAF50" />
      ) : (
        <Button onPress={onSubmit} title="Submit" />
      )}
    </View>
  );
};
```

### Image Loading

```tsx
const ImageWithLoader = ({imageUrl}) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <View>
      <Image source={{uri: imageUrl}} onLoad={() => setIsLoading(false)} />
      {isLoading && (
        <Loader loadingText="Loading image..." style={styles.overlay} />
      )}
    </View>
  );
};
```

### API Request

```tsx
const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser()
      .then(setUser)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Loader
        loadingText="Loading profile..."
        size="large"
        testID="profile-loader"
      />
    );
  }

  return <ProfileView user={user} />;
};
```

### Custom Styled Loader

```tsx
const CustomLoader = () => (
  <Loader
    size="large"
    color="#FF6B6B"
    loadingText="Please wait..."
    style={{
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius: 12,
      padding: 24,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    }}
    textStyle={{
      fontSize: 18,
      fontWeight: '600',
      color: '#333',
      marginTop: 12,
    }}
  />
);
```
