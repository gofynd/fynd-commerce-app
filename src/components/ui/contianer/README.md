# Container Component

A flexible, theme-aware container component that provides scrollable content, keyboard avoidance, loading states, and consistent styling across your React Native application.

## Overview

The `Container` component is a versatile layout wrapper that handles common mobile app patterns like scrolling, keyboard avoidance, and loading states. It integrates with the application's theme system and provides a consistent foundation for content layout.

## Features

- 📱 **Keyboard Avoidance**: Automatic keyboard handling for better UX
- 📜 **Scrollable Content**: Optional scroll functionality with customizable behavior
- ⏳ **Loading States**: Integrated loading indicator with the Loader component
- 🎨 **Theme Integration**: Consistent styling with your app's theme
- 🔧 **Flexible Layout**: Multiple layout options for different use cases
- 🛡️ **Type Safe**: Full TypeScript support
- ♿ **Accessibility**: Proper testID support for testing
- ⚡ **Performance**: Optimized rendering with useMemo

## Installation

The component is part of the UI components library and is automatically available when importing from the components directory:

```typescript
import Container from '../../components/ui/container/container';
```

## Basic Usage

### Simple Container

```tsx
<Container>
  <Text>Your content here</Text>
</Container>
```

### Scrollable Container

```tsx
<Container scrollEnable>
  <Text>Long content that needs scrolling</Text>
</Container>
```

### With Keyboard Avoidance

```tsx
<Container keyBoardAvoid>
  <TextInput placeholder="Enter text" />
</Container>
```

### With Loading State

```tsx
<Container loading={isLoading}>
  <Text>Content will show when loading is complete</Text>
</Container>
```

## Props

| Prop                   | Type              | Default | Description                               |
| ---------------------- | ----------------- | ------- | ----------------------------------------- |
| `scrollEnable`         | `boolean`         | `false` | Enable scroll functionality               |
| `containerStyle`       | `ViewStyle`       | —       | Custom styles for the main container      |
| `scrollProps`          | `ScrollViewProps` | —       | Props to pass to the ScrollView component |
| `children`             | `React.ReactNode` | —       | Child components to render                |
| `keyBoardAvoid`        | `boolean`         | `false` | Enable keyboard avoidance behavior        |
| `containerScrollStyle` | `ViewStyle`       | —       | Custom styles for the scroll container    |
| `keyBoardStyle`        | `ViewStyle`       | —       | Custom styles for keyboard avoiding view  |
| `loading`              | `boolean`         | `false` | Show loading state with integrated loader |

## Layout Modes

### Standard Container

```tsx
<Container>
  <Text>Fixed content</Text>
</Container>
```

- No scrolling
- No keyboard avoidance
- Simple flex layout

### Scrollable Container

```tsx
<Container scrollEnable>
  <Text>Scrollable content</Text>
</Container>
```

- Enables scrolling for long content
- Handles nested scrolling properly
- Keyboard dismiss on drag

### Keyboard Avoiding Container

```tsx
<Container keyBoardAvoid>
  <TextInput placeholder="Input field" />
</Container>
```

- Automatically adjusts for keyboard
- Platform-specific behavior
- Centers content when keyboard is shown

### Combined Features

```tsx
<Container scrollEnable keyBoardAvoid loading={isLoading}>
  <TextInput placeholder="Input field" />
  <Text>Long scrollable content</Text>
</Container>
```

- All features combined
- Optimal for forms with long content

## Keyboard Handling

The component provides intelligent keyboard handling:

### iOS Behavior

- Uses `padding` behavior
- 50px vertical offset
- Smooth animations

### Android Behavior

- Uses `height` behavior
- 70px vertical offset
- Native keyboard handling

```tsx
// Platform-specific behavior is handled automatically
<Container keyBoardAvoid>
  <TextInput placeholder="This will work on both platforms" />
</Container>
```

## Loading States

Integrated loading functionality with the Loader component:

```tsx
// Show loading state
<Container loading={true}>
  <Text>Content will show when loading is complete</Text>
</Container>

// Hide loading state
<Container loading={false}>
  <Text>Content is now visible</Text>
</Container>

// With custom loading text (via Loader component)
<Container loading={true}>
  <Text>Your content</Text>
</Container>
```

## Custom Styling

### Container Styling

```tsx
<Container
  containerStyle={{
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
  }}>
  <Text>Styled content</Text>
</Container>
```

### Scroll Container Styling

```tsx
<Container
  scrollEnable
  containerScrollStyle={{
    paddingHorizontal: 16,
    paddingBottom: 20,
  }}>
  <Text>Scrollable styled content</Text>
</Container>
```

### Keyboard Avoidance Styling

```tsx
<Container
  keyBoardAvoid
  keyBoardStyle={{
    backgroundColor: 'rgba(0,0,0,0.1)',
  }}>
  <TextInput placeholder="Input with custom keyboard style" />
</Container>
```

## ScrollView Props

Pass custom ScrollView props for advanced scrolling behavior:

```tsx
<Container
  scrollEnable
  scrollProps={{
    showsVerticalScrollIndicator: false,
    refreshControl: (
      <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
    ),
    onScroll: handleScroll,
    scrollEventThrottle: 16,
  }}>
  <Text>Custom scroll behavior</Text>
</Container>
```

## Accessibility

The component includes proper accessibility features:

- `testID="container-main"` for main container
- `testID="container-scroll-view"` for scroll view
- `testID="container-keyboard-avoiding-view"` for keyboard avoiding view
- `testID="container-loader"` for loading component

```tsx
<Container testID="my-container">
  <Text>Accessible content</Text>
</Container>
```

## Theme Integration

The component integrates with the application's theme system:

- Uses theme background colors
- Consistent spacing and layout
- Adapts to theme changes

```tsx
// Theme colors are applied automatically
<Container>
  <Text>Theme-aware content</Text>
</Container>
```

## Best Practices

### Do's

- ✅ Use `scrollEnable` for content that might overflow
- ✅ Use `keyBoardAvoid` for forms and input fields
- ✅ Use `loading` prop for async operations
- ✅ Provide meaningful testID for testing
- ✅ Use theme colors for consistent styling
- ✅ Combine features appropriately for your use case

### Don'ts

- ❌ Don't use keyboard avoidance for read-only content
- ❌ Don't enable scrolling for short content
- ❌ Don't forget to handle loading state changes
- ❌ Don't use hardcoded colors (use theme colors)
- ❌ Don't nest containers unnecessarily

## Performance Considerations

- **Optimized Rendering**: Uses useMemo for platform-specific values
- **Conditional Rendering**: Only renders features when needed
- **Efficient Layout**: Minimal re-renders with proper structure
- **Memory Friendly**: Proper cleanup and optimization

## Troubleshooting

### Common Issues

1. **Keyboard not avoiding properly**: Check if `keyBoardAvoid` is enabled
2. **Content not scrolling**: Verify `scrollEnable` is set to true
3. **Loading not showing**: Check if `loading` prop is true
4. **Styling not applying**: Verify style props are correctly formatted

### Debug Tips

- Use testID to verify component rendering
- Check platform-specific behavior differences
- Verify theme integration is working
- Test with different content lengths

## File Structure

```
src/components/ui/container/
├── container.tsx         # Main component implementation
├── container.type.ts     # TypeScript type definitions
├── container.style.ts    # Style generation functions
└── README.md             # This documentation file
```

## Contributing

When contributing to the Container component:

1. Follow the existing code style and patterns
2. Update type definitions for new props
3. Add examples to this documentation
4. Test with different layout scenarios
5. Ensure accessibility compliance
6. Test theme integration
7. Verify keyboard behavior on both platforms

## Related Components

- **Loader** – For loading states within containers
- **Text** – For content within containers
- **Button** – For actions within containers
- **Input** – For forms within containers

## Examples

### Form Container

```tsx
const FormContainer = ({isSubmitting, onSubmit}) => {
  return (
    <Container
      scrollEnable
      keyBoardAvoid
      loading={isSubmitting}
      containerStyle={{padding: 20}}>
      <TextInput placeholder="Name" />
      <TextInput placeholder="Email" />
      <TextInput placeholder="Message" multiline />
      <Button onPress={onSubmit} title="Submit" />
    </Container>
  );
};
```

### Content List Container

```tsx
const ContentList = ({items, isLoading}) => {
  return (
    <Container
      scrollEnable
      loading={isLoading}
      containerScrollStyle={{paddingBottom: 20}}>
      {items.map(item => (
        <Text key={item.id}>{item.title}</Text>
      ))}
    </Container>
  );
};
```

### Modal Content Container

```tsx
const ModalContent = ({content, onClose}) => {
  return (
    <Container
      keyBoardAvoid
      containerStyle={{
        backgroundColor: 'white',
        borderRadius: 12,
        margin: 20,
        padding: 20,
      }}>
      <Text>{content}</Text>
      <Button onPress={onClose} title="Close" />
    </Container>
  );
};
```

### Profile Container

```tsx
const ProfileContainer = ({user, isLoading}) => {
  return (
    <Container
      scrollEnable
      loading={isLoading}
      containerScrollStyle={{padding: 16}}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
      <Text style={styles.bio}>{user.bio}</Text>
      <Button title="Edit Profile" onPress={handleEdit} />
    </Container>
  );
};
```

### Chat Container

```tsx
const ChatContainer = ({messages, isTyping}) => {
  return (
    <Container
      scrollEnable
      keyBoardAvoid
      scrollProps={{
        inverted: true,
        showsVerticalScrollIndicator: false,
      }}>
      {messages.map(message => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isTyping && <TypingIndicator />}
    </Container>
  );
};
```

### Settings Container

```tsx
const SettingsContainer = ({settings, onSave}) => {
  return (
    <Container
      scrollEnable
      keyBoardAvoid
      loading={isSaving}
      containerScrollStyle={{padding: 16}}>
      <SettingItem
        title="Notifications"
        value={settings.notifications}
        onToggle={toggleNotifications}
      />
      <SettingItem
        title="Dark Mode"
        value={settings.darkMode}
        onToggle={toggleDarkMode}
      />
      <SettingItem
        title="Language"
        value={settings.language}
        onSelect={selectLanguage}
      />
      <Button title="Save Settings" onPress={onSave} />
    </Container>
  );
};
```
