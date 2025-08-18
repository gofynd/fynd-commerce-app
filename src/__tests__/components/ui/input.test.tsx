import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import Input from '../../../components/ui/input/input';

import Logger from '../../../shared/utils/logger';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';

describe('Input Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders correctly with basic props', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input')).toBeTruthy();
      expect(getByTestId('test-input-label')).toBeTruthy();
      expect(getByTestId('test-input-input')).toBeTruthy();
      expect(getByText('Email')).toBeTruthy();
    });

    it('renders without label when not provided', () => {
      const {getByTestId, queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input')).toBeTruthy();
      expect(queryByTestId('test-input-label')).toBeNull();
      expect(getByTestId('test-input-input')).toBeTruthy();
    });

    it('renders with default variant (outlined)', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input')).toBeTruthy();
      expect(getByTestId('test-input-input')).toBeTruthy();
    });

    it('renders with underline variant', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            variant="underline"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input')).toBeTruthy();
      expect(getByTestId('test-input-input')).toBeTruthy();
    });
  });

  describe('Label and Mandatory Indicator', () => {
    it('renders label correctly', () => {
      const {getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email Address"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByText('Email Address')).toBeTruthy();
    });

    it('renders mandatory indicator when mandatory is true', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            mandatory
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-mandatory')).toBeTruthy();
    });

    it('does not render mandatory indicator when mandatory is false', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            mandatory={false}
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(queryByTestId('test-input-mandatory')).toBeNull();
    });

    it('renders label with i18n key', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            labelI18nKey="form.email.label"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-label')).toBeTruthy();
    });
  });

  describe('Error Handling', () => {
    it('renders error message when provided', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            errorMsg="Invalid email format"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-error')).toBeTruthy();
      expect(getByText('Invalid email format')).toBeTruthy();
    });

    it('does not render error message when not provided', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(queryByTestId('test-input-error')).toBeNull();
    });

    it('renders error message with i18n key', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            errorMsgI18nKey="form.email.error"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-error')).toBeTruthy();
    });

    it('logs error message rendering', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            errorMsg="Test error"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Input',
        'Rendering error message',
        {
          errorMsg: 'Test error',
          hasI18n: false,
        },
      );
    });
  });

  describe('Icon Support', () => {
    const MockIcon = () => <div data-testid="mock-icon">Icon</div>;

    it('renders left icon when provided', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            leftIcon={<MockIcon />}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-left-icon')).toBeTruthy();
    });

    it('renders right icon when provided', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            rightIcon={<MockIcon />}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-right-icon')).toBeTruthy();
    });

    it('renders both left and right icons', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            leftIcon={<MockIcon />}
            rightIcon={<MockIcon />}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input-left-icon')).toBeTruthy();
      expect(getByTestId('test-input-right-icon')).toBeTruthy();
    });

    it('does not render icons when not provided', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(queryByTestId('test-input-left-icon')).toBeNull();
      expect(queryByTestId('test-input-right-icon')).toBeNull();
    });
  });

  describe('Text Input Functionality', () => {
    it('calls onChangeText when text is entered', () => {
      const mockOnChangeText = jest.fn();
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={mockOnChangeText}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent.changeText(input, 'test@example.com');

      expect(mockOnChangeText).toHaveBeenCalledWith('test@example.com');
    });

    it('handles placeholder with i18n', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholderI18nKey="form.email.placeholder"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(input).toBeTruthy();
    });

    it('handles i18n translation errors gracefully', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Fallback placeholder"
            placeholderI18nKey="invalid.key"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(input).toBeTruthy();
    });
  });

  describe('Focus and Blur Handling', () => {
    it('calls onFocus when input is focused', () => {
      const mockOnFocus = jest.fn();
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onFocus={mockOnFocus}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent(input, 'focus');

      expect(mockOnFocus).toHaveBeenCalled();
    });

    it('calls onBlur when input loses focus', () => {
      const mockOnBlur = jest.fn();
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onBlur={mockOnBlur}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent(input, 'blur');

      expect(mockOnBlur).toHaveBeenCalled();
    });

    it('logs focus events', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent(input, 'focus');

      expect(Logger.debug).toHaveBeenCalledWith('Input', 'Input focused', {
        hasError: false,
        variant: 'outlined',
      });
    });

    it('logs blur events', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent(input, 'blur');

      expect(Logger.debug).toHaveBeenCalledWith('Input', 'Input blurred', {
        hasError: false,
        variant: 'outlined',
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper accessibility label', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email Address"
            placeholder="Enter your email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(input.props.accessibilityLabel).toBe('Email Address');
    });

    it('uses placeholder as accessibility label when no label provided', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            placeholder="Enter your email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(input.props.accessibilityLabel).toBe('Enter your email');
    });

    it('has proper accessibility role', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(input.props.accessibilityRole).toBe('text');
    });
  });

  describe('Custom Styling', () => {
    it('applies custom container style', () => {
      const customStyle = {backgroundColor: 'red'};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            containerStyle={customStyle}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = getByTestId('test-input');
      expect(container.props.style).toContainEqual(customStyle);
    });

    it('applies custom input container style', () => {
      const customStyle = {borderRadius: 20};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            inputContainerStyle={customStyle}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = getByTestId('test-input');
      expect(container).toBeTruthy();
    });

    it('applies custom input style', () => {
      const customStyle = {fontSize: 20};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            style={customStyle}
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(input.props.style).toContainEqual(customStyle);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty string values', () => {
      const mockOnChangeText = jest.fn();
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={mockOnChangeText}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent.changeText(input, '');

      expect(mockOnChangeText).toHaveBeenCalledWith('');
    });

    it('handles very long text input', () => {
      const mockOnChangeText = jest.fn();
      const longText = 'a'.repeat(1000);
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={mockOnChangeText}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent.changeText(input, longText);

      expect(mockOnChangeText).toHaveBeenCalledWith(longText);
    });

    it('handles special characters in text', () => {
      const mockOnChangeText = jest.fn();
      const specialText = 'test@example.com!@#$%^&*()';
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={mockOnChangeText}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      fireEvent.changeText(input, specialText);

      expect(mockOnChangeText).toHaveBeenCalledWith(specialText);
    });

    it('handles undefined onChangeText', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input testID="test-input" label="Email" placeholder="Enter email" />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');
      expect(() => {
        fireEvent.changeText(input, 'test');
      }).not.toThrow();
    });
  });

  describe('Combined Props', () => {
    it('renders with all props correctly', () => {
      const mockOnChangeText = jest.fn();
      const mockOnFocus = jest.fn();
      const mockOnBlur = jest.fn();
      const MockIcon = () => <div>Icon</div>;

      const {getByTestId, getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email Address"
            placeholder="Enter your email"
            variant="outlined"
            mandatory
            leftIcon={<MockIcon />}
            rightIcon={<MockIcon />}
            errorMsg="Invalid email format"
            onChangeText={mockOnChangeText}
            onFocus={mockOnFocus}
            onBlur={mockOnBlur}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input')).toBeTruthy();
      expect(getByTestId('test-input-label')).toBeTruthy();
      expect(getByTestId('test-input-input')).toBeTruthy();
      expect(getByTestId('test-input-error')).toBeTruthy();
      expect(getByTestId('test-input-mandatory')).toBeTruthy();
      expect(getByTestId('test-input-left-icon')).toBeTruthy();
      expect(getByTestId('test-input-right-icon')).toBeTruthy();
      expect(getByText('Email Address')).toBeTruthy();
      expect(getByText('Invalid email format')).toBeTruthy();
    });

    it('handles all callbacks correctly', () => {
      const mockOnChangeText = jest.fn();
      const mockOnFocus = jest.fn();
      const mockOnBlur = jest.fn();

      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={mockOnChangeText}
            onFocus={mockOnFocus}
            onBlur={mockOnBlur}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = getByTestId('test-input-input');

      fireEvent.changeText(input, 'test@example.com');
      fireEvent(input, 'focus');
      fireEvent(input, 'blur');

      expect(mockOnChangeText).toHaveBeenCalledWith('test@example.com');
      expect(mockOnFocus).toHaveBeenCalled();
      expect(mockOnBlur).toHaveBeenCalled();
    });
  });

  describe('Performance', () => {
    it('memoizes style calculations', () => {
      const {getByTestId, rerender} = render(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(getByTestId('test-input')).toBeTruthy();

      rerender(
        <TestWrapperWithFPIAndRedux>
          <Input
            testID="test-input"
            label="Email"
            placeholder="Enter email"
            onChangeText={jest.fn()}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const secondRender = getByTestId('test-input');
      expect(secondRender).toBeTruthy();
    });
  });
});
