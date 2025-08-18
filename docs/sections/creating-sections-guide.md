# Creating Sections - Practical Guide

## 🎯 Overview

This guide provides step-by-step instructions for creating custom sections in the Fynd Commerce App. It includes practical examples, best practices, and troubleshooting tips.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Section Development Workflow](#section-development-workflow)
3. [Step-by-Step Section Creation](#step-by-step-section-creation)
4. [Section Template Examples](#section-template-examples)
5. [Testing Your Section](#testing-your-section)
6. [Troubleshooting](#troubleshooting)
7. [Advanced Features](#advanced-features)

## ✅ Prerequisites

Before creating a section, ensure you have:

- **Development Environment**: React Native development setup
- **Code Editor**: VS Code or similar with TypeScript support
- **Understanding**: Basic knowledge of React Native and TypeScript
- **Access**: Theme Editor access in the Fynd Platform

## 🔄 Section Development Workflow

### 1. **Planning Phase**

- Define section purpose and functionality
- Identify required configuration options
- Plan responsive behavior
- Determine predicate requirements

### 2. **Development Phase**

- Create section directory structure
- Implement component logic
- Define settings configuration
- Add to section map

### 3. **Testing Phase**

- Test component functionality
- Verify configuration options
- Test responsive behavior
- Validate predicate logic

### 4. **Integration Phase**

- Add to theme configuration
- Test in Theme Editor
- Deploy to staging environment
- Monitor performance

## 🛠️ Step-by-Step Section Creation

### Step 1: Create Section Directory

```bash
# Navigate to sections directory
cd src/sections

# Create new section directory
mkdir my-custom-section
cd my-custom-section

# Create required files
touch index.ts
touch my-custom-section.tsx
touch styles.ts
touch README.md
```

### Step 2: Implement Section Component

```typescript
// src/sections/my-custom-section/my-custom-section.tsx
import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text, Button, Image} from '../../components/ui';
import {useThemedStyles} from '../../shared/hooks/use-themed-styles';
import {useNavigate} from '../../shared/hooks/use-navigate';
import getStyles from './styles';

interface MyCustomSectionProps {
  props: {
    heading?: {value: string};
    description?: {value: string};
    button_text?: {value: string};
    button_link?: {value: string};
    image_url?: {value: string};
    background_color?: {value: string};
  };
  blocks?: Array<{
    type: string;
    props: Record<string, any>;
  }>;
}

export function MyCustomSection({props, blocks}: MyCustomSectionProps) {
  const {
    heading,
    description,
    button_text,
    button_link,
    image_url,
    background_color,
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

  return (
    <View style={containerStyle}>
      {image_url?.value && (
        <Image
          src={image_url.value}
          style={styles.image}
          fallbackImage={require('../../assets/images/placeholder.png')}
        />
      )}

      <View style={styles.content}>
        {heading?.value && (
          <Text variant="heading" style={styles.heading}>
            {heading.value}
          </Text>
        )}

        {description?.value && (
          <Text variant="body" style={styles.description}>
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
    case 'custom_block':
      return <CustomBlock {...block.props} />;
    default:
      return null;
  }
}

function CustomBlock(props: any) {
  return (
    <View style={styles.block}>
      <Text>{props.content?.value}</Text>
    </View>
  );
}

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
      default: 'Discover amazing products and offers',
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
      label: 'Background Image',
      info: 'Upload or select a background image',
    },
    {
      type: 'color',
      id: 'background_color',
      default: '#ffffff',
      label: 'Background Color',
      info: 'Choose a background color for the section',
    },
  ],
  blocks: [
    {
      type: 'custom_block',
      label: 'Custom Content Block',
      props: [
        {
          type: 'text',
          id: 'content',
          default: 'Additional content',
          label: 'Block Content',
          info: 'Enter additional content for this block',
        },
      ],
    },
  ],
};
```

### Step 3: Create Styles

```typescript
// src/sections/my-custom-section/styles.ts
import {StyleSheet} from 'react-native';
import {useTheme} from '../../shared/hooks/use-custom-theme';

export default function getMyCustomSectionStyles() {
  const theme = useTheme();

  return StyleSheet.create({
    container: {
      padding: 16,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 200,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginBottom: 16,
    },
    content: {
      alignItems: 'center',
      maxWidth: 400,
    },
    heading: {
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 12,
      color: theme.colors.text.primary,
    },
    description: {
      fontSize: 16,
      textAlign: 'center',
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
  });
}
```

### Step 4: Create Index File

```typescript
// src/sections/my-custom-section/index.ts
import {MyCustomSection} from './my-custom-section';

export default MyCustomSection;
```

### Step 5: Add to Section Map

```typescript
// src/sections/index.tsx
import React from 'react';

export const sectionMap: Record<
  string,
  React.LazyExoticComponent<React.ComponentType<any>>
> = {
  'hero-image': React.lazy(() => import('./hero-image')),
  'my-custom-section': React.lazy(() => import('./my-custom-section')),
  // Add more sections here
};
```

### Step 6: Create README

```markdown
# My Custom Section

A customizable section component for displaying promotional content with image, text, and call-to-action button.

## Features

- Configurable heading and description
- Background image support
- Customizable button with link
- Background color customization
- Responsive design
- Block support for additional content

## Configuration Options

### Props

- **heading**: Main section heading
- **description**: Section description text
- **button_text**: Call-to-action button text
- **button_link**: Button destination URL
- **image_url**: Background image URL
- **background_color**: Section background color

### Blocks

- **custom_block**: Additional content block with text

## Usage

Add this section to your section page through the Theme Editor and configure the properties as needed.

## Dependencies

- React Native components
- Theme system
- Navigation hooks
```

## 📝 Section Template Examples

### 1. **Simple Text Section**

```typescript
// src/sections/text-section/text-section.tsx
import React from 'react';
import {View} from 'react-native';
import {Text} from '../../components/ui';
import {useThemedStyles} from '../../shared/hooks/use-themed-styles';
import getStyles from './styles';

export function TextSection({props}: any) {
  const {heading, content, text_align} = props;
  const styles = useThemedStyles(getStyles);

  return (
    <View style={styles.container}>
      {heading?.value && (
        <Text
          variant="heading"
          style={[styles.heading, {textAlign: text_align?.value}]}>
          {heading.value}
        </Text>
      )}
      {content?.value && (
        <Text
          variant="body"
          style={[styles.content, {textAlign: text_align?.value}]}>
          {content.value}
        </Text>
      )}
    </View>
  );
}

export const settings = {
  label: 'Text Section',
  props: [
    {
      type: 'text',
      id: 'heading',
      default: 'Section Heading',
      label: 'Heading',
      info: 'Enter section heading',
    },
    {
      type: 'textarea',
      id: 'content',
      default: 'Section content goes here...',
      label: 'Content',
      info: 'Enter section content',
    },
    {
      type: 'select',
      id: 'text_align',
      default: 'left',
      label: 'Text Alignment',
      info: 'Choose text alignment',
      options: [
        {label: 'Left', value: 'left'},
        {label: 'Center', value: 'center'},
        {label: 'Right', value: 'right'},
      ],
    },
  ],
  blocks: [],
};
```

### 2. **Product Grid Section**

```typescript
// src/sections/product-grid/product-grid.tsx
import React from 'react';
import {View, FlatList} from 'react-native';
import {Text, Image, Button} from '../../components/ui';
import {useThemedStyles} from '../../shared/hooks/use-themed-styles';
import {useNavigate} from '../../shared/hooks/use-navigate';
import getStyles from './styles';

export function ProductGridSection({props, blocks}: any) {
  const {heading, columns, show_prices} = props;
  const styles = useThemedStyles(getStyles);
  const {navigateToWeb} = useNavigate();

  const products = blocks.filter((block: any) => block.type === 'product');

  const renderProduct = ({item}: {item: any}) => (
    <View style={styles.productCard}>
      <Image
        src={item.props.image?.value}
        style={styles.productImage}
        fallbackImage={require('../../assets/images/product-placeholder.png')}
      />
      <Text variant="body" style={styles.productName}>
        {item.props.name?.value}
      </Text>
      {show_prices?.value && item.props.price?.value && (
        <Text variant="heading" style={styles.productPrice}>
          ₹{item.props.price.value}
        </Text>
      )}
      <Button
        title="View Details"
        onPress={() => navigateToWeb(item.props.link?.value)}
        style={styles.productButton}
        variant="secondary"
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {heading?.value && (
        <Text variant="heading" style={styles.heading}>
          {heading.value}
        </Text>
      )}
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item, index) => index.toString()}
        numColumns={columns?.value || 2}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

export const settings = {
  label: 'Product Grid',
  props: [
    {
      type: 'text',
      id: 'heading',
      default: 'Featured Products',
      label: 'Section Heading',
      info: 'Enter section heading',
    },
    {
      type: 'select',
      id: 'columns',
      default: 2,
      label: 'Columns',
      info: 'Number of columns in grid',
      options: [
        {label: '1 Column', value: 1},
        {label: '2 Columns', value: 2},
        {label: '3 Columns', value: 3},
      ],
    },
    {
      type: 'checkbox',
      id: 'show_prices',
      default: true,
      label: 'Show Prices',
      info: 'Display product prices',
    },
  ],
  blocks: [
    {
      type: 'product',
      label: 'Product',
      props: [
        {
          type: 'text',
          id: 'name',
          default: 'Product Name',
          label: 'Product Name',
        },
        {
          type: 'image',
          id: 'image',
          default: '',
          label: 'Product Image',
        },
        {
          type: 'number',
          id: 'price',
          default: 0,
          label: 'Product Price',
        },
        {
          type: 'url',
          id: 'link',
          default: '',
          label: 'Product Link',
        },
      ],
    },
  ],
};
```

## 🧪 Testing Your Section

### 1. **Unit Testing**

```typescript
// src/sections/my-custom-section/__tests__/my-custom-section.test.tsx
import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {MyCustomSection} from '../my-custom-section';

describe('MyCustomSection', () => {
  const mockProps = {
    props: {
      heading: {value: 'Test Heading'},
      description: {value: 'Test Description'},
      button_text: {value: 'Test Button'},
      button_link: {value: 'https://example.com'},
    },
    blocks: [],
  };

  it('renders correctly with all props', () => {
    const {getByText} = render(<MyCustomSection {...mockProps} />);

    expect(getByText('Test Heading')).toBeTruthy();
    expect(getByText('Test Description')).toBeTruthy();
    expect(getByText('Test Button')).toBeTruthy();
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
});
```

### 2. **Integration Testing**

```typescript
// src/__tests__/sections/section-renderer.test.tsx
import React from 'react';
import {render} from '@testing-library/react-native';
import SectionRenderer from '../../components/common/section-renderer/section-renderer';

describe('SectionRenderer', () => {
  const mockSections = [
    {
      id: 'test-1',
      name: 'my-custom-section',
      props: {
        heading: {value: 'Test Section'},
      },
    },
  ];

  it('renders sections correctly', () => {
    const {getByText} = render(<SectionRenderer sections={mockSections} />);
    expect(getByText('Test Section')).toBeTruthy();
  });

  it('handles missing sections gracefully', () => {
    const {container} = render(<SectionRenderer sections={[]} />);
    expect(container).toBeTruthy();
  });
});
```

### 3. **Manual Testing Checklist**

- [ ] Section renders correctly in app
- [ ] All configuration options work
- [ ] Responsive behavior on different screen sizes
- [ ] Predicate logic functions correctly
- [ ] Navigation works as expected
- [ ] Performance is acceptable
- [ ] Error handling works properly

## 🔧 Troubleshooting

### Common Issues

#### 1. **Section Not Rendering**

**Problem**: Section doesn't appear on the page

**Solutions**:

- Check if section is added to `sectionMap`
- Verify section name matches exactly
- Check predicate conditions
- Look for console errors

```typescript
// Debug section rendering
console.log('Section props:', props);
console.log('Section blocks:', blocks);
console.log('Section predicate:', predicate);
```

#### 2. **Configuration Not Working**

**Problem**: Settings changes don't reflect in the component

**Solutions**:

- Verify prop structure matches settings
- Check prop value access pattern
- Ensure default values are set
- Validate prop types

```typescript
// Debug prop access
console.log('Raw props:', props);
console.log('Heading value:', props.heading?.value);
```

#### 3. **Styling Issues**

**Problem**: Styles not applying correctly

**Solutions**:

- Check theme integration
- Verify style function structure
- Test on different devices
- Check for style conflicts

```typescript
// Debug styles
console.log('Theme:', theme);
console.log('Computed styles:', styles);
```

#### 4. **Performance Issues**

**Problem**: Section causes performance problems

**Solutions**:

- Implement React.memo
- Use useMemo for expensive calculations
- Optimize image loading
- Check for unnecessary re-renders

```typescript
// Optimize with memo
export const MyCustomSection = React.memo(function MyCustomSection({
  props,
  blocks,
}) {
  // Component implementation
});
```

## 🚀 Advanced Features

### 1. **Dynamic Content Loading**

```typescript
export function DynamicSection({props}: any) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(props.api_url?.value);
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (props.api_url?.value) {
      fetchData();
    }
  }, [props.api_url?.value]);

  if (loading) {
    return <Loader />;
  }

  return <View style={styles.container}>{/* Render dynamic content */}</View>;
}
```

### 2. **Interactive Elements**

```typescript
export function InteractiveSection({props}: any) {
  const [state, setState] = useState({});

  const handleInteraction = (action: string, data: any) => {
    // Handle user interactions
    setState(prev => ({...prev, [action]: data}));

    // Send analytics
    analytics.track('section_interaction', {
      section: 'interactive-section',
      action,
      data,
    });
  };

  return <View style={styles.container}>{/* Interactive elements */}</View>;
}
```

### 3. **Animation Support**

```typescript
import {Animated} from 'react-native';

export function AnimatedSection({props}: any) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim}]}>
      {/* Animated content */}
    </Animated.View>
  );
}
```

## 📚 Additional Resources

- [Section Pages Overview](./section-pages-overview.md)
- [Theme System Documentation](../theme/theme-overview.md)
- [Component Library](../components/README.md)
- [Navigation System](../navigation/navigation-overview.md)
- [Platform Integration](../platform/README.md)

## 🤝 Contributing

When contributing new sections:

1. Follow the established patterns
2. Add comprehensive tests
3. Include proper documentation
4. Test on multiple devices
5. Optimize for performance
6. Follow accessibility guidelines
