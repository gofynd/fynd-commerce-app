# Image Component

A customizable, theme-aware image component that provides enhanced functionality over React Native's Image, including loading states, error handling, placeholders, overlays, and comprehensive logging.

## Overview

The `Image` component is a wrapper around React Native's `Image` that provides additional features like loading indicators, error fallbacks, aspect ratio control, and overlay support. It integrates with the application's theme system and provides comprehensive logging for debugging.

## Features

- 🖼️ **Enhanced Loading**: Built-in loading indicator with theme integration
- 🔄 **Error Handling**: Automatic fallback to placeholder images
- 📐 **Aspect Ratio Control**: Flexible aspect ratio management
- 🎨 **Overlay Support**: Optional overlay with custom colors
- 🌐 **Theme Integration**: Uses theme colors for backgrounds and overlays
- ♿ **Accessibility**: Proper accessibility labels and roles
- 📝 **Comprehensive Logging**: Detailed error and success logging
- 🛡️ **Type Safe**: Full TypeScript support
- 🧪 **Testable**: Built-in testID support
- 🎯 **Customizable**: Extensive styling and behavior options

## Installation

The component is part of the UI components library and is automatically available when importing from the components directory:

```typescript
import Image from '../../components/ui/image/image';
```

## Basic Usage

### Simple Image

```tsx
<Image src="https://example.com/image.jpg" alt="Product image" />
```

### With Placeholder

```tsx
<Image
  src="https://example.com/image.jpg"
  placeholder="https://example.com/placeholder.jpg"
  alt="Product image"
/>
```

### With Aspect Ratio

```tsx
<Image
  src="https://example.com/image.jpg"
  aspectRatio={16 / 9}
  alt="Wide image"
/>
```

### With Loading and Error Callbacks

```tsx
<Image
  src="https://example.com/image.jpg"
  onLoad={() => console.log('Image loaded successfully')}
  onError={() => console.log('Image failed to load')}
  alt="Product image"
/>
```

### With Overlay

```tsx
<Image
  src="https://example.com/image.jpg"
  showOverlay
  overlayColor="rgba(0, 0, 0, 0.3)"
  alt="Image with overlay"
/>
```

### Fill Mode

```tsx
<Image
  src="https://example.com/image.jpg"
  isImageFill
  aspectRatio={1}
  alt="Square fill image"
/>
```

## Props

| Prop                 | Type                    | Default     | Description                              |
| -------------------- | ----------------------- | ----------- | ---------------------------------------- |
| `src`                | `string`                | —           | Source URL for the image (required)      |
| `placeholder`        | `string`                | —           | Fallback image URL when main image fails |
| `alt`                | `string`                | —           | Accessibility label for screen readers   |
| `aspectRatio`        | `number`                | `1`         | Aspect ratio for the image container     |
| `backgroundColor`    | `string`                | `'#ffffff'` | Background color while loading           |
| `isImageFill`        | `boolean`               | `false`     | Whether image should fill container      |
| `isFixedAspectRatio` | `boolean`               | `true`      | Whether to maintain aspect ratio         |
| `showOverlay`        | `boolean`               | `false`     | Whether to show overlay on image         |
| `overlayColor`       | `string`                | —           | Custom overlay color (overrides theme)   |
| `style`              | `StyleProp<ImageStyle>` | —           | Additional styles for the image          |
| `onLoad`             | `() => void`            | —           | Callback when image loads successfully   |
| `onError`            | `() => void`            | —           | Callback when image fails to load        |
| `testID`             | `string`                | —           | Test ID for testing purposes             |

## Image Modes

### Contain Mode (Default)

```tsx
<Image src="image.jpg" alt="Contained image" />
```

- Image fits within container while maintaining aspect ratio
- May have empty space around image

### Fill Mode

```tsx
<Image src="image.jpg" isImageFill alt="Fill image" />
```

- Image fills entire container
- May crop parts of image to fit

## Aspect Ratio Control

### Fixed Aspect Ratio (Default)

```tsx
<Image src="image.jpg" aspectRatio={16 / 9} alt="16:9 image" />
```

- Container maintains specified aspect ratio
- Image scales within container

### Flexible Aspect Ratio

```tsx
<Image src="image.jpg" isFixedAspectRatio={false} alt="Flexible image" />
```

- Container adapts to image dimensions
- No forced aspect ratio

## Error Handling

The component provides robust error handling:

1. **Primary Image Fails**: Falls back to placeholder if available
2. **Placeholder Also Fails**: Shows loading state until resolved
3. **Comprehensive Logging**: All errors are logged with details
4. **User Callbacks**: `onError` callback for custom handling

```tsx
<Image
  src="https://example.com/image.jpg"
  placeholder="https://example.com/placeholder.jpg"
  onError={() => {
    // Custom error handling
    analytics.track('image_load_failed', {src: 'image.jpg'});
  }}
  alt="Image with error handling"
/>
```

## Loading States

- **Loading Indicator**: Shows while image is loading
- **Background Color**: Customizable background during load
- **Theme Integration**: Uses theme colors for consistency

```tsx
<Image
  src="https://example.com/image.jpg"
  backgroundColor="#f5f5f5"
  alt="Image with custom loading background"
/>
```

## Overlay Support

Add overlays for visual effects:

```tsx
// Default overlay (theme color)
<Image src="image.jpg" showOverlay alt="Image with overlay" />

// Custom overlay color
<Image
  src="image.jpg"
  showOverlay
  overlayColor="rgba(0, 0, 0, 0.5)"
  alt="Image with dark overlay"
/>
```

## Accessibility

The component includes proper accessibility features:

- `accessibilityLabel` from `alt` prop
- `accessibilityRole="image"`
- Proper focus handling
- Screen reader compatibility

```tsx
<Image
  src="product.jpg"
  alt="Red Nike running shoes with white sole"
  testID="product-image"
/>
```

## Theme Integration

The component integrates with the application's theme system:

- Uses theme colors for overlays
- Consistent with design system
- Adapts to theme changes

## Logging

The component provides comprehensive logging:

- **Debug**: Successful image loads
- **Error**: Failed image loads with details
- **Info**: Fallback to placeholder images

```typescript
// Example log output
Logger.debug('Image', 'Image loaded successfully', {
  src: 'https://example.com/image.jpg',
  wasError: false,
});

Logger.error('Image', 'Image failed to load', {
  src: 'https://example.com/image.jpg',
  error: 'Network error',
  hasPlaceholder: true,
});
```

## Best Practices

### Do's

- ✅ Always provide meaningful `alt` text for accessibility
- ✅ Use appropriate aspect ratios for your content
- ✅ Provide placeholder images for better UX
- ✅ Handle loading and error states gracefully
- ✅ Use testID for testing purposes

### Don'ts

- ❌ Don't use images without alt text
- ❌ Don't rely on images for critical information
- ❌ Don't use extremely large images without optimization
- ❌ Don't forget to handle error states

## Performance Considerations

- Images are cached by React Native
- Loading states prevent layout shifts
- Error handling prevents broken image states
- Aspect ratio control maintains consistent layouts

## Troubleshooting

### Common Issues

1. **Image not loading**: Check network connectivity and URL validity
2. **Placeholder not showing**: Ensure placeholder URL is accessible
3. **Aspect ratio issues**: Verify `isFixedAspectRatio` and `aspectRatio` props
4. **Overlay not visible**: Check `showOverlay` prop and `overlayColor`

### Debug Tips

- Check console logs for detailed error information
- Verify image URLs are accessible
- Test with different network conditions
- Use React Native Debugger for network inspection

## File Structure

```
src/components/ui/image/
├── image.tsx         # Main component implementation
├── image.type.ts     # TypeScript type definitions
├── image.style.ts    # Style generation functions
└── README.md         # This documentation file
```

## Contributing

When contributing to the Image component:

1. Follow the existing code style and patterns
2. Add comprehensive logging for new features
3. Update type definitions for new props
4. Add examples to this documentation
5. Test with different image types and sizes
6. Ensure accessibility compliance
7. Test error handling scenarios

## Related Components

- **Button** – For interactive elements with images
- **Card** – For content containers with images
- **Carousel** – For image galleries and sliders
- **Avatar** – For user profile images

## Examples

### Product Image Gallery

```tsx
<Image
  src={product.images[0]}
  placeholder={product.placeholderImage}
  alt={`${product.name} - Main product image`}
  aspectRatio={1}
  showOverlay={product.onSale}
  overlayColor="rgba(255, 0, 0, 0.2)"
  onLoad={() => setImageLoaded(true)}
  testID="product-main-image"
/>
```

### Hero Image

```tsx
<Image
  src="https://example.com/hero.jpg"
  isImageFill
  aspectRatio={21 / 9}
  showOverlay
  overlayColor="rgba(0, 0, 0, 0.4)"
  alt="Hero banner image"
  testID="hero-image"
/>
```

### User Avatar

```tsx
<Image
  src={user.avatar}
  placeholder="https://example.com/default-avatar.jpg"
  alt={`${user.name}'s profile picture`}
  aspectRatio={1}
  backgroundColor="#e0e0e0"
  testID="user-avatar"
/>
```
