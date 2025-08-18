# Section Template Example

## 🎯 Overview

This document provides a complete, ready-to-use section template that you can copy and modify for your own custom sections. The template includes all necessary files and demonstrates best practices.

## 📁 Directory Structure

```
my-custom-section/
├── index.ts                    # Default export
├── my-custom-section.tsx       # Main component
├── styles.ts                   # Styled components
├── types.ts                    # TypeScript interfaces
├── README.md                   # Documentation
└── __tests__/
    └── my-custom-section.test.tsx  # Unit tests
```

## 🧩 Complete Section Template

### 1. **Main Component** (`my-custom-section.tsx`)

```typescript
import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text, Button, Image} from '../../components/ui';
import {useThemedStyles} from '../../shared/hooks/use-themed-styles';
import {useNavigate} from '../../shared/hooks/use-navigate';
import {MyCustomSectionProps} from './types';
import getStyles from './styles';

export function MyCustomSection({props, blocks}: MyCustomSectionProps) {
  const {
    heading,
    description,
    button_text,
    button_link,
    image_url,
    background_color,
    text_alignment,
    show_image,
  } = props;

  const styles = useThemedStyles(getStyles);
  const {navigateToWeb} = useNavigate();

  const handleButtonPress = () => {
    if (button_link?.value) {
      navigateToWeb(button_link.value);
    }
  };

  const containerStyle = [
    styles.container,
    background_color?.value && {backgroundColor: background_color.value},
  ];

  const textStyle = {
    textAlign: text_alignment?.value || 'left',
  };

  return (
    <View style={containerStyle}>
      <View style={styles.content}>
        {show_image?.value && image_url?.value && (
          <Image
            src={image_url.value}
            style={styles.image}
            fallbackImage={require('../../assets/images/placeholder.png')}
          />
        )}

        <View style={styles.textContainer}>
          {heading?.value && (
            <Text variant="heading" style={[styles.heading, textStyle]}>
              {heading.value}
            </Text>
          )}

          {description?.value && (
            <Text variant="body" style={[styles.description, textStyle]}>
              {description.value}
            </Text>
          )}

          {button_text?.value && (
            <Button
              title={button_text.value}
              onPress={handleButtonPress}
              style={styles.button}
              variant="primary"
            />
          )}
        </View>
      </View>

      {/* Render blocks if any */}
      {blocks?.map((block, index) => (
        <BlockRenderer key={index} block={block} />
      ))}
    </View>
  );
}

// Block renderer component
function BlockRenderer({block}: {block: any}) {
  switch (block.type) {
    case 'content_block':
      return <ContentBlock {...block.props} />;
    case 'feature_block':
      return <FeatureBlock {...block.props} />;
    default:
      return null;
  }
}

function ContentBlock(props: any) {
  const styles = useThemedStyles(getStyles);

  return (
    <View style={styles.block}>
      {props.title?.value && (
        <Text variant="subheading" style={styles.blockTitle}>
          {props.title.value}
        </Text>
      )}
      {props.content?.value && (
        <Text variant="body" style={styles.blockContent}>
          {props.content.value}
        </Text>
      )}
    </View>
  );
}

function FeatureBlock(props: any) {
  const styles = useThemedStyles(getStyles);

  return (
    <View style={styles.featureBlock}>
      {props.icon?.value && (
        <Image
          src={props.icon.value}
          style={styles.featureIcon}
          fallbackImage={require('../../assets/images/icon-placeholder.png')}
        />
      )}
      <View style={styles.featureContent}>
        {props.title?.value && (
          <Text variant="subheading" style={styles.featureTitle}>
            {props.title.value}
          </Text>
        )}
        {props.description?.value && (
          <Text variant="body" style={styles.featureDescription}>
            {props.description.value}
          </Text>
        )}
      </View>
    </View>
  );
}

// Settings configuration
export const settings = {
  label: 'My Custom Section',
  props: [
    {
      type: 'text',
      id: 'heading',
      default: 'Welcome to Our Store',
      label: 'Section Heading',
      info: 'Enter the main heading for this section',
    },
    {
      type: 'textarea',
      id: 'description',
      default: 'Discover amazing products and offers tailored just for you.',
      label: 'Description',
      info: 'Enter a description for this section',
    },
    {
      type: 'text',
      id: 'button_text',
      default: 'Shop Now',
      label: 'Button Text',
      info: 'Enter the text for the call-to-action button',
    },
    {
      type: 'url',
      id: 'button_link',
      default: '',
      label: 'Button Link',
      info: 'Enter the URL where the button should navigate',
    },
    {
      type: 'image',
      id: 'image_url',
      default: '',
      label: 'Section Image',
      info: 'Upload or select an image for this section',
    },
    {
      type: 'color',
      id: 'background_color',
      default: '#ffffff',
      label: 'Background Color',
      info: 'Choose a background color for the section',
    },
    {
      type: 'select',
      id: 'text_alignment',
      default: 'left',
      label: 'Text Alignment',
      info: 'Choose how text should be aligned',
      options: [
        {label: 'Left', value: 'left'},
        {label: 'Center', value: 'center'},
        {label: 'Right', value: 'right'},
      ],
    },
    {
      type: 'checkbox',
      id: 'show_image',
      default: true,
      label: 'Show Image',
      info: 'Toggle image visibility',
    },
  ],
  blocks: [
    {
      type: 'content_block',
      label: 'Content Block',
      props: [
        {
          type: 'text',
          id: 'title',
          default: 'Block Title',
          label: 'Block Title',
          info: 'Enter the title for this content block',
        },
        {
          type: 'textarea',
          id: 'content',
          default: 'Block content goes here...',
          label: 'Block Content',
          info: 'Enter the content for this block',
        },
      ],
    },
    {
      type: 'feature_block',
      label: 'Feature Block',
      props: [
        {
          type: 'image',
          id: 'icon',
          default: '',
          label: 'Feature Icon',
          info: 'Upload an icon for this feature',
        },
        {
          type: 'text',
          id: 'title',
          default: 'Feature Title',
          label: 'Feature Title',
          info: 'Enter the title for this feature',
        },
        {
          type: 'textarea',
          id: 'description',
          default: 'Feature description...',
          label: 'Feature Description',
          info: 'Enter the description for this feature',
        },
      ],
    },
  ],
};
```

### 2. **Types** (`types.ts`)

```typescript
export interface MyCustomSectionProps {
  props: {
    heading?: {value: string};
    description?: {value: string};
    button_text?: {value: string};
    button_link?: {value: string};
    image_url?: {value: string};
    background_color?: {value: string};
    text_alignment?: {value: 'left' | 'center' | 'right'};
    show_image?: {value: boolean};
  };
  blocks?: Array<{
    type: string;
    props: Record<string, any>;
  }>;
  predicate?: {
    user?: {
      anonymous?: boolean;
      authenticated?: boolean;
    };
    screen?: {
      mobile?: boolean;
      tablet?: boolean;
    };
    platform?: {
      ios?: boolean;
      android?: boolean;
    };
  };
}
```

### 3. **Styles** (`styles.ts`)

```typescript
import {StyleSheet} from 'react-native';
import {useTheme} from '../../shared/hooks/use-custom-theme';

export default function getMyCustomSectionStyles() {
  const theme = useTheme();

  return StyleSheet.create({
    container: {
      padding: 16,
      minHeight: 200,
    },
    content: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginBottom: 16,
    },
    textContainer: {
      alignItems: 'center',
      maxWidth: 400,
      width: '100%',
    },
    heading: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 12,
      color: theme.colors.text.primary,
    },
    description: {
      fontSize: 16,
      marginBottom: 20,
      lineHeight: 24,
      color: theme.colors.text.secondary,
    },
    button: {
      minWidth: 120,
    },
    block: {
      marginTop: 16,
      padding: 12,
      backgroundColor: theme.colors.background.secondary,
      borderRadius: 8,
    },
    blockTitle: {
      fontSize: 18,
      fontWeight: '600',
      marginBottom: 8,
      color: theme.colors.text.primary,
    },
    blockContent: {
      fontSize: 14,
      lineHeight: 20,
      color: theme.colors.text.secondary,
    },
    featureBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 16,
      padding: 12,
      backgroundColor: theme.colors.background.secondary,
      borderRadius: 8,
    },
    featureIcon: {
      width: 40,
      height: 40,
      marginRight: 12,
      borderRadius: 20,
    },
    featureContent: {
      flex: 1,
    },
    featureTitle: {
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 4,
      color: theme.colors.text.primary,
    },
    featureDescription: {
      fontSize: 14,
      lineHeight: 18,
      color: theme.colors.text.secondary,
    },
  });
}
```

### 4. **Index** (`index.ts`)

```typescript
import {MyCustomSection} from './my-custom-section';

export default MyCustomSection;
```

### 5. **Tests** (`__tests__/my-custom-section.test.tsx`)

```typescript
import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {MyCustomSection} from '../my-custom-section';

// Mock dependencies
jest.mock('../../shared/hooks/use-themed-styles', () => ({
  useThemedStyles: () => ({
    container: {},
    content: {},
    image: {},
    textContainer: {},
    heading: {},
    description: {},
    button: {},
    block: {},
    blockTitle: {},
    blockContent: {},
    featureBlock: {},
    featureIcon: {},
    featureContent: {},
    featureTitle: {},
    featureDescription: {},
  }),
}));

jest.mock('../../shared/hooks/use-navigate', () => ({
  useNavigate: () => ({
    navigateToWeb: jest.fn(),
  }),
}));

describe('MyCustomSection', () => {
  const mockProps = {
    props: {
      heading: {value: 'Test Heading'},
      description: {value: 'Test Description'},
      button_text: {value: 'Test Button'},
      button_link: {value: 'https://example.com'},
      image_url: {value: 'https://example.com/image.jpg'},
      background_color: {value: '#f0f0f0'},
      text_alignment: {value: 'center'},
      show_image: {value: true},
    },
    blocks: [],
  };

  it('renders correctly with all props', () => {
    const {getByText, getByTestId} = render(<MyCustomSection {...mockProps} />);

    expect(getByText('Test Heading')).toBeTruthy();
    expect(getByText('Test Description')).toBeTruthy();
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('renders image when show_image is true', () => {
    const {getByTestId} = render(<MyCustomSection {...mockProps} />);

    // Add testID to Image component for testing
    // expect(getByTestId('section-image')).toBeTruthy();
  });

  it('does not render image when show_image is false', () => {
    const propsWithoutImage = {
      ...mockProps,
      props: {
        ...mockProps.props,
        show_image: {value: false},
      },
    };

    const {queryByTestId} = render(<MyCustomSection {...propsWithoutImage} />);

    // expect(queryByTestId('section-image')).toBeNull();
  });

  it('renders blocks correctly', () => {
    const propsWithBlocks = {
      ...mockProps,
      blocks: [
        {
          type: 'content_block',
          props: {
            title: {value: 'Block Title'},
            content: {value: 'Block Content'},
          },
        },
      ],
    };

    const {getByText} = render(<MyCustomSection {...propsWithBlocks} />);

    expect(getByText('Block Title')).toBeTruthy();
    expect(getByText('Block Content')).toBeTruthy();
  });

  it('handles button press correctly', () => {
    const {getByText} = render(<MyCustomSection {...mockProps} />);
    const button = getByText('Test Button');

    fireEvent.press(button);
    // Add assertions for navigation behavior
  });

  it('renders without optional props', () => {
    const minimalProps = {
      props: {},
      blocks: [],
    };

    const {container} = render(<MyCustomSection {...minimalProps} />);
    expect(container).toBeTruthy();
  });

  it('applies background color correctly', () => {
    const {container} = render(<MyCustomSection {...mockProps} />);

    // Test background color application
    // This would require checking the style prop of the container
  });
});
```

### 6. **README** (`README.md`)

````markdown
# My Custom Section

A customizable section component for displaying promotional content with image, text, call-to-action button, and optional content blocks.

## Features

- Configurable heading and description
- Background image support with toggle
- Customizable button with link navigation
- Background color customization
- Text alignment options
- Content blocks for additional information
- Feature blocks with icons
- Responsive design
- Predicate support for conditional rendering

## Configuration Options

### Props

- **heading**: Main section heading text
- **description**: Section description text
- **button_text**: Call-to-action button text
- **button_link**: Button destination URL
- **image_url**: Background image URL
- **background_color**: Section background color
- **text_alignment**: Text alignment (left, center, right)
- **show_image**: Toggle image visibility

### Blocks

- **content_block**: Additional content block with title and text
- **feature_block**: Feature block with icon, title, and description

## Usage

1. Add this section to your section page through the Theme Editor
2. Configure the properties as needed
3. Add content blocks for additional information
4. Set up predicates for conditional rendering

## Dependencies

- React Native components
- Theme system (`useThemedStyles`)
- Navigation hooks (`useNavigate`)
- UI components (`Text`, `Button`, `Image`)

## Testing

Run the test suite:

```bash
npm test src/sections/my-custom-section
```
````

## Examples

### Basic Usage

```json
{
  "heading": {"value": "Welcome to Our Store"},
  "description": {"value": "Discover amazing products"},
  "button_text": {"value": "Shop Now"},
  "button_link": {"value": "/products"},
  "text_alignment": {"value": "center"}
}
```

### With Blocks

```json
{
  "heading": {"value": "Our Features"},
  "blocks": [
    {
      "type": "feature_block",
      "props": {
        "icon": {"value": "/icons/shipping.png"},
        "title": {"value": "Free Shipping"},
        "description": {"value": "On orders over $50"}
      }
    }
  ]
}
```

## Predicates

This section supports all predicate types:

- **User predicates**: Show/hide based on authentication
- **Screen predicates**: Responsive behavior
- **Platform predicates**: Platform-specific rendering

````

## 🔧 How to Use This Template

### 1. **Copy the Template**

```bash
# Copy the template directory
cp -r docs/sections/template src/sections/my-new-section

# Rename files
cd src/sections/my-new-section
mv my-custom-section.tsx my-new-section.tsx
````

### 2. **Update Component Name**

Replace all occurrences of `MyCustomSection` with your section name:

```typescript
// Change component name
export function MyNewSection({props, blocks}: MyNewSectionProps) {
  // Implementation
}

// Update settings
export const settings = {
  label: 'My New Section',
  // ... rest of settings
};
```

### 3. **Customize Configuration**

Modify the `settings` object to match your section's requirements:

```typescript
export const settings = {
  label: 'Your Section Name',
  props: [
    // Add your configuration options
  ],
  blocks: [
    // Add your block types
  ],
};
```

### 4. **Add to Section Map**

```typescript
// src/sections/index.tsx
export const sectionMap = {
  'hero-image': React.lazy(() => import('./hero-image')),
  'my-new-section': React.lazy(() => import('./my-new-section')),
  // Add your section here
};
```

### 5. **Test Your Section**

```bash
# Run tests
npm test src/sections/my-new-section

# Test in app
npm run ios  # or npm run android
```

## 📝 Customization Tips

### Adding New Prop Types

```typescript
// In your component
const {new_prop} = props;

// In settings
{
  type: "your_custom_type",
  id: "new_prop",
  default: "default_value",
  label: "Your Label",
  info: "Help text"
}
```

### Adding New Block Types

```typescript
// In BlockRenderer
switch (block.type) {
  case 'your_block_type':
    return <YourBlockComponent {...block.props} />;
  // ... other cases
}

// In settings blocks array
{
  type: "your_block_type",
  label: "Your Block",
  props: [
    // Block configuration
  ]
}
```

### Adding Predicates

```typescript
// The predicate system is handled automatically
// Just ensure your component handles the predicate prop
const {predicate} = props;
```

## 🚀 Next Steps

1. **Customize the template** for your specific needs
2. **Add your business logic** and functionality
3. **Test thoroughly** on different devices
4. **Document your section** with examples
5. **Deploy and monitor** performance

This template provides a solid foundation for creating custom sections that follow the established patterns and best practices in the Fynd Commerce App.
