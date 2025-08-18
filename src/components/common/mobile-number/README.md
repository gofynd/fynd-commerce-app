# MobileInput Component

A highly optimized and intelligent mobile number input component for React Native applications that provides country picker integration, real-time validation, and comprehensive accessibility features.

## 🌟 Features

- 🌍 **Country Picker Integration**: Built-in country selection with flags and calling codes
- 📱 **Real-time Validation**: Uses Google's libphonenumber for accurate phone number validation
- 🎨 **Theme Integration**: Seamlessly integrates with your app's theme system
- 📊 **Comprehensive Logging**: Detailed logging for debugging and monitoring
- ♿ **Accessibility**: Full accessibility support with proper test IDs
- 🧪 **Test Ready**: Extensive testing support with controlled component behavior
- 🔧 **Memory Optimized**: Proper cleanup and memoization for performance
- 🎯 **Intelligent Validation**: Detailed error states and validation feedback
- 📝 **TypeScript Support**: Full TypeScript support with detailed type definitions
- 🚀 **Performance Optimized**: Uses React hooks for optimal rendering

## 📦 Installation

This component is part of the internal component library and requires the following dependencies:

```bash
npm install react-native-country-picker-modal google-libphonenumber
```

## 🚀 Quick Start

```tsx
import React, {useState} from 'react';
import MobileInput from './components/common/mobile-number/mobile-number';

const MyComponent = () => {
  const [mobileData, setMobileData] = useState({
    mobile: '',
    dialCode: '91',
    isValid: false,
    countryCode: 'IN',
  });

  const handleMobileChange = data => {
    setMobileData(data);
    console.log('Mobile data:', data);
  };

  return (
    <MobileInput
      value={mobileData.mobile}
      onChange={handleMobileChange}
      placeholder="Enter your mobile number"
      error={
        mobileData.mobile && !mobileData.isValid ? 'Invalid number' : undefined
      }
    />
  );
};
```

## 📋 Props

### Required Props

None - all props are optional with sensible defaults.

### Optional Props

| Prop                 | Type                                    | Default                 | Description                                                |
| -------------------- | --------------------------------------- | ----------------------- | ---------------------------------------------------------- |
| `onChange`           | `(data: MobileInputChangeData) => void` | `undefined`             | Callback triggered when mobile number or country changes   |
| `value`              | `string`                                | `''`                    | Current mobile number value                                |
| `error`              | `string`                                | `undefined`             | Error message to display below the input                   |
| `defaultCountryCode` | `CountryCode`                           | `'IN'`                  | Default country code for the picker                        |
| `placeholder`        | `string`                                | `'Enter mobile number'` | Input placeholder text                                     |
| `onBlur`             | `() => void`                            | `undefined`             | Blur event handler                                         |
| `onFocus`            | `() => void`                            | `undefined`             | Focus event handler                                        |
| `onSubmitEditing`    | `() => void`                            | `undefined`             | Submit editing event handler                               |
| `autoFocus`          | `boolean`                               | `false`                 | Auto focus the input on mount                              |
| `textInputProps`     | `object`                                | `{}`                    | Additional props to pass to the underlying Input component |

### MobileInputChangeData Interface

```tsx
interface MobileInputChangeData {
  mobile: string; // Current mobile number
  dialCode: string; // Country calling code
  isValid: boolean; // Validation result
  countryCode: CountryCode; // Selected country code
}
```

## 📝 Usage Examples

### Basic Usage

```tsx
import MobileInput from './components/common/mobile-number/mobile-number';

<MobileInput
  onChange={data => console.log('Mobile changed:', data)}
  placeholder="Enter phone number"
/>;
```

### Controlled Component

```tsx
import React, {useState} from 'react';
import MobileInput from './components/common/mobile-number/mobile-number';

const ControlledExample = () => {
  const [mobile, setMobile] = useState('');
  const [isValid, setIsValid] = useState(false);

  const handleChange = data => {
    setMobile(data.mobile);
    setIsValid(data.isValid);
  };

  return (
    <MobileInput
      value={mobile}
      onChange={handleChange}
      error={mobile && !isValid ? 'Please enter a valid number' : undefined}
    />
  );
};
```

### With Custom Country

```tsx
<MobileInput
  defaultCountryCode="US"
  onChange={handleChange}
  placeholder="Enter US phone number"
/>
```

### With Event Handlers

```tsx
<MobileInput
  onChange={handleChange}
  onFocus={() => console.log('Input focused')}
  onBlur={() => console.log('Input blurred')}
  onSubmitEditing={() => console.log('Submit editing')}
  autoFocus={true}
/>
```

### With Additional Input Props

```tsx
<MobileInput
  onChange={handleChange}
  textInputProps={{
    editable: true,
    secureTextEntry: false,
    returnKeyType: 'done',
  }}
/>
```

## 🎨 Styling

The component uses the theme system and provides consistent styling. Error states are automatically handled:

```tsx
// Error styling is applied automatically when error prop is provided
<MobileInput
  error="Invalid phone number"
  // Container will have error border color applied
/>
```

## 🧪 Testing

The component includes comprehensive test IDs for easy testing:

```tsx
// Test IDs available:
// - mobile-input-container
// - mobile-input-row
// - mobile-input-flag-button
// - mobile-input-text-container
// - mobile-input-field-input
// - mobile-input-error-text
```

### Testing Example

```tsx
import {render, fireEvent} from '@testing-library/react-native';
import MobileInput from './mobile-number';

test('handles input changes', () => {
  const onChange = jest.fn();
  const {getByTestId} = render(<MobileInput onChange={onChange} />);

  const input = getByTestId('mobile-input-field-input');
  fireEvent.changeText(input, '9876543210');

  expect(onChange).toHaveBeenCalledWith({
    mobile: '9876543210',
    dialCode: '91',
    countryCode: 'IN',
    isValid: expect.any(Boolean),
  });
});
```

## 🔧 Advanced Usage

### Custom Validation

```tsx
const CustomValidationExample = () => {
  const [customError, setCustomError] = useState('');

  const handleChange = data => {
    // Custom validation logic
    if (data.mobile.length < 10) {
      setCustomError('Number too short');
    } else if (!data.isValid) {
      setCustomError('Invalid phone number');
    } else {
      setCustomError('');
    }
  };

  return <MobileInput onChange={handleChange} error={customError} />;
};
```

### Integration with Forms

```tsx
import {useFormik} from 'formik';

const FormExample = () => {
  const formik = useFormik({
    initialValues: {mobile: ''},
    onSubmit: values => console.log(values),
  });

  return (
    <MobileInput
      value={formik.values.mobile}
      onChange={data => formik.setFieldValue('mobile', data.mobile)}
      error={formik.touched.mobile && formik.errors.mobile}
    />
  );
};
```

## 🚨 Error Handling

The component handles various error scenarios gracefully:

- **Invalid phone numbers**: Validation errors are logged and reported
- **Network issues**: Fallback to default dial code if country code fetching fails
- **Missing dependencies**: Graceful degradation with sensible defaults

## 📊 Logging

The component provides comprehensive logging for debugging:

```tsx
// Log levels available:
// - debug: Detailed component state changes
// - info: Important events like country selection
// - warn: Validation failures and edge cases
// - error: Network failures and critical errors
```

## 🔄 Performance Optimizations

- **Memoized styles**: Container and theme styles are memoized
- **Callback optimization**: Event handlers use useCallback
- **Effect dependencies**: Proper dependency arrays for all effects
- **Controlled component**: Efficient re-rendering with proper value syncing

## 🎯 Best Practices

1. **Always handle onChange**: Even if you don't need the data, provide a handler
2. **Use controlled mode**: For forms, always use the `value` prop
3. **Provide meaningful errors**: Use the `error` prop for user feedback
4. **Test thoroughly**: Use the provided test IDs for comprehensive testing
5. **Handle edge cases**: Consider empty states and validation scenarios

## 🔗 Dependencies

- `react-native-country-picker-modal`: Country picker functionality
- `google-libphonenumber`: Phone number validation
- `react-native`: Core React Native components
- Internal theme system and logger utilities

## 📄 License

This component is part of the internal component library and follows the project's licensing terms.

---

**Note**: This component is optimized for React Native applications and includes comprehensive TypeScript support, accessibility features, and extensive testing capabilities.
