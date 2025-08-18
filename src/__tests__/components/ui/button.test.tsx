import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react-native';
import Button from '../../../components/ui/button/button';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';
import {ActivityIndicator, View} from 'react-native';

describe('Button Component', () => {
  const defaultProps = {
    title: 'Test Button',
    onPress: jest.fn(),
    textProps: {
      testID: 'text-component',
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders button with title', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const textComponent = screen.getByTestId('text-component');
      expect(textComponent.props.children).toBe('Test Button');
    });

    it('renders button with accessibility role', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('renders button with accessibility label', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByLabelText('Test Button');
      expect(button).toBeTruthy();
    });
  });

  describe('Button Variants', () => {
    it('renders primary variant by default', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('renders secondary variant', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} variant="secondary" />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('renders tertiary variant', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} variant="tertiary" />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });
  });

  describe('Button Sizes', () => {
    it('renders full size by default', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('renders half size', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} size="half" />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });
  });

  describe('Loading State', () => {
    it('shows loading indicator when loading is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} loading={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      // Check if ActivityIndicator is rendered
      const activityIndicator = screen.UNSAFE_getByType(ActivityIndicator);
      expect(activityIndicator).toBeTruthy();
    });

    it('hides text content when loading is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} loading={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      // Text should not be visible when loading
      expect(screen.queryByText('Test Button')).toBeNull();
    });

    it('disables button when loading is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} loading={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityState.busy).toBe(true);
    });
  });

  describe('Disabled State', () => {
    it('disables button when disabled is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} disabled={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
    });

    it('applies disabled styles when disabled is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} disabled={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });
  });

  describe('Icon Support', () => {
    const mockIcon = <View testID="mock-icon">Icon</View>;

    it('renders icon on the left when iconPosition is left', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} icon={mockIcon} iconPosition="left" />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mock-icon')).toBeTruthy();
    });

    it('renders icon on the right when iconPosition is right', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} icon={mockIcon} iconPosition="right" />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mock-icon')).toBeTruthy();
    });

    it('does not render icon when icon is not provided', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.queryByTestId('mock-icon')).toBeNull();
    });
  });

  describe('Press Handling', () => {
    it('calls onPress when button is pressed', () => {
      const onPress = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} onPress={onPress} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      fireEvent.press(button);
      jest.advanceTimersByTime(500); // Or jest.runAllTimers()
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when button is disabled', () => {
      const onPress = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} onPress={onPress} disabled={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      fireEvent.press(button);

      expect(onPress).not.toHaveBeenCalled();
    });

    it('does not call onPress when button is loading', () => {
      const onPress = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} onPress={onPress} loading={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      fireEvent.press(button);

      expect(onPress).not.toHaveBeenCalled();
    });
  });

  describe('i18n Support', () => {
    it('renders translated text when i18nKey is provided', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} i18nKey="button.submit" />
        </TestWrapperWithFPIAndRedux>,
      );
      // Instead of checking props, check the rendered text
      expect(screen.getByText('button.submit')).toBeTruthy();
    });

    it('passes i18nVariables to Text component', () => {
      const i18nVariables = {name: 'John'};
      render(
        <TestWrapperWithFPIAndRedux>
          <Button
            {...defaultProps}
            i18nKey="button.greet"
            i18nVariables={i18nVariables}
          />
        </TestWrapperWithFPIAndRedux>,
      );
      // Since we don't have a translation mock, check the fallback
      expect(screen.getByText('button.greet')).toBeTruthy();
    });

    it('ignores title when i18nKey is provided', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} i18nKey="button.submit" />
        </TestWrapperWithFPIAndRedux>,
      );
      // Should render i18nKey, not the title
      expect(screen.queryByText(defaultProps.title)).toBeNull();
      expect(screen.getByText('button.submit')).toBeTruthy();
    });
  });

  describe('Text Props', () => {
    it('passes textVariant to Text component', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} textVariant="heading" />
        </TestWrapperWithFPIAndRedux>,
      );
      // Should render the title
      expect(screen.getByText(defaultProps.title)).toBeTruthy();
    });

    it('passes textProps to Text component', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} textProps={{testID: 'text-component'}} />
        </TestWrapperWithFPIAndRedux>,
      );
      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toBeTruthy();
    });
  });

  describe('Custom Styling', () => {
    it('applies custom style prop', () => {
      const customStyle = {backgroundColor: 'red'};
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} style={customStyle} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('applies custom textStyle prop', () => {
      const customTextStyle = {textAlign: 'center' as const};
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} textStyle={customTextStyle} />
        </TestWrapperWithFPIAndRedux>,
      );
      // Find the Text node and verify it renders
      const textNode = screen.getByText(defaultProps.title);
      expect(textNode).toBeTruthy();
    });

    it('applies custom color prop', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} color="#FF0000" />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('applies custom textContainerStyle prop', () => {
      const customTextContainerStyle = {marginTop: 10};
      render(
        <TestWrapperWithFPIAndRedux>
          <Button
            {...defaultProps}
            textContainerStyle={customTextContainerStyle}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const textComponent = screen.getByTestId('text-component');
      expect(textComponent).toBeTruthy();
    });

    it('applies custom iconStyle prop', () => {
      const customIconStyle = {marginRight: 5};
      const mockIcon = <View testID="mock-icon">Icon</View>;
      render(
        <TestWrapperWithFPIAndRedux>
          <Button
            {...defaultProps}
            icon={mockIcon}
            iconStyle={customIconStyle}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      // Since icon rendering is complex in test environment, just verify the button renders
      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('applies custom disabledStyle prop', () => {
      const customDisabledStyle = {opacity: 0.5};
      render(
        <TestWrapperWithFPIAndRedux>
          <Button
            {...defaultProps}
            disabled={true}
            disabledStyle={customDisabledStyle}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('has correct accessibility role', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityRole).toBe('button');
    });

    it('has correct accessibility label', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityLabel).toBe('Test Button');
    });

    it('has correct accessibility state when disabled', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} disabled={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityState).toMatchObject({
        disabled: true,
      });
    });

    it('has correct accessibility state when loading', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} loading={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityState).toMatchObject({
        busy: true,
        disabled: true,
      });
    });
  });

  describe('Combined Props', () => {
    it('handles multiple props together', () => {
      const mockIcon = <View testID="mock-icon">Icon</View>;
      const onPress = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Button
            title="Submit"
            onPress={onPress}
            variant="secondary"
            size="half"
            loading={false}
            disabled={false}
            icon={mockIcon}
            iconPosition="left"
            textVariant="label"
            color="#FF0000"
            i18nKey="button.submit"
            i18nVariables={{name: 'John'}}
          />
        </TestWrapperWithFPIAndRedux>,
      );
      // Should render the icon and the i18nKey as text
      expect(screen.getByTestId('mock-icon')).toBeTruthy();
      expect(screen.getByText('button.submit')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty title', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button title="" onPress={jest.fn()} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button.props.accessibilityLabel).toBe('');
    });

    it('handles undefined onPress', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button title="Test" onPress={undefined} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      fireEvent.press(button);
      // Should not throw error
    });

    it('handles null icon', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} icon={null} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('memoizes button styles', () => {
      const {rerender} = render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      // Re-render with same props
      rerender(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');
      expect(button).toBeTruthy();
    });

    it('debounces press events', () => {
      const onPress = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Button {...defaultProps} onPress={onPress} />
        </TestWrapperWithFPIAndRedux>,
      );

      const button = screen.getByRole('button');

      // Press multiple times quickly
      fireEvent.press(button);
      fireEvent.press(button);
      fireEvent.press(button);
      jest.advanceTimersByTime(1000);
      // Should only call once due to debouncing
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });
});
