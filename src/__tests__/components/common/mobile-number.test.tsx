import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from '@testing-library/react-native';
import MobileInput from '../../../components/common/mobile-number/mobile-number';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';

describe('MobileInput Component', () => {
  const defaultProps = {
    onChange: jest.fn(),
    value: '',
    error: undefined,
    defaultCountryCode: 'IN' as const,
    placeholder: 'Enter mobile number',
    onBlur: jest.fn(),
    onFocus: jest.fn(),
    onSubmitEditing: jest.fn(),
    autoFocus: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders mobile input component correctly', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mobile-input-container')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-row')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-flag-button')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-text-container')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-field-input')).toBeTruthy();
      expect(screen.getByTestId('mock-country-picker')).toBeTruthy();
    });

    it('renders with default props', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mobile-input-container')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-field-input')).toBeTruthy();
    });

    it('displays placeholder text', () => {
      render(<MobileInput {...defaultProps} />);

      const input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.placeholder).toBe('Enter mobile number');
    });

    it('applies custom placeholder', () => {
      const customPlaceholder = 'Enter your phone number';
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} placeholder={customPlaceholder} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.placeholder).toBe(customPlaceholder);
    });
  });

  describe('Input Functionality', () => {
    it('handles mobile number input changes', () => {
      const mockOnChangeText = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={mockOnChangeText} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      act(() => {
        fireEvent.changeText(input, '9876543210');
      });

      expect(mockOnChangeText).toHaveBeenCalledWith({
        mobile: '9876543210',
        dialCode: '91',
        countryCode: 'IN',
        isValid: expect.any(Boolean),
      });
    });

    it('calls onChange when mobile number changes', async () => {
      const onChange = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={onChange} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      act(() => {
        fireEvent.changeText(input, '9876543210');
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          expect.objectContaining({
            mobile: '9876543210',
            dialCode: '91',
            countryCode: 'IN',
            isValid: expect.any(Boolean),
          }),
        );
      });
    });

    it('handles input focus events', () => {
      const onFocus = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onFocus={onFocus} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      act(() => {
        fireEvent(input, 'focus');
      });

      expect(onFocus).toHaveBeenCalled();
    });

    it('handles input blur events', () => {
      const onBlur = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onBlur={onBlur} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      act(() => {
        fireEvent(input, 'blur');
      });

      expect(onBlur).toHaveBeenCalled();
    });

    it('handles submit editing events', () => {
      const onSubmitEditing = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onSubmitEditing={onSubmitEditing} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      act(() => {
        fireEvent(input, 'submitEditing');
      });

      expect(onSubmitEditing).toHaveBeenCalled();
    });

    it('applies auto focus when specified', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} autoFocus={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.autoFocus).toBe(true);
    });
  });

  describe('Country Selection', () => {
    it('displays country picker with correct country code', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} defaultCountryCode="US" />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mock-country-code')).toHaveTextContent('US');
    });

    it('handles country selection', async () => {
      const onChange = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={onChange} />
        </TestWrapperWithFPIAndRedux>,
      );

      const selectButton = screen.getByTestId('mock-country-select-button');
      fireEvent.press(selectButton);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          expect.objectContaining({
            countryCode: 'US',
            dialCode: '1',
          }),
        );
      });
    });

    it('applies theme to country picker', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const themeText = screen.getByTestId('mock-country-theme');
      expect(themeText).toBeTruthy();
      expect(JSON.parse(themeText.props.children)).toHaveProperty(
        'primaryColor',
      );
    });
  });

  describe('Phone Number Validation', () => {
    it('validates phone numbers correctly', async () => {
      const onChange = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={onChange} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');

      // Test valid number (longer than 10 digits)
      act(() => {
        fireEvent.changeText(input, '98765432101');
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          expect.objectContaining({
            mobile: '98765432101',
            isValid: true,
          }),
        );
      });
    });

    it('handles invalid phone numbers', async () => {
      const onChange = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={onChange} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');

      // Test invalid number (shorter than 10 digits)
      act(() => {
        fireEvent.changeText(input, '123');
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          expect.objectContaining({
            mobile: '123',
            isValid: false,
          }),
        );
      });
    });

    it('handles empty phone numbers', async () => {
      const onChange = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={onChange} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      act(() => {
        fireEvent.changeText(input, '');
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          expect.objectContaining({
            mobile: '',
            isValid: false,
          }),
        );
      });
    });
  });

  describe('Error Handling', () => {
    it('displays error message when provided', () => {
      const errorMessage = 'Please enter a valid phone number';
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} error={errorMessage} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mobile-input-error-text')).toBeTruthy();
      expect(screen.getByText(errorMessage)).toBeTruthy();
    });

    it('does not display error text when no error', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.queryByTestId('mobile-input-error-text')).toBeNull();
    });

    it('applies error styling to container when error exists', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} error="Invalid number" />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('mobile-input-container');
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            borderColor: expect.any(String),
          }),
        ]),
      );
    });
  });

  describe('Value Synchronization', () => {
    it('syncs with external value changes', () => {
      const {rerender} = render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} value="1234567890" />
        </TestWrapperWithFPIAndRedux>,
      );

      let input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.value).toBe('1234567890');

      // Update external value
      rerender(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} value="9876543210" />
        </TestWrapperWithFPIAndRedux>,
      );

      input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.value).toBe('9876543210');
    });

    it('handles controlled component behavior', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} value="1234567890" />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.value).toBe('1234567890');
    });
  });

  describe('Accessibility', () => {
    it('provides proper test IDs for all interactive elements', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('mobile-input-container')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-row')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-flag-button')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-text-container')).toBeTruthy();
      expect(screen.getByTestId('mobile-input-field-input')).toBeTruthy();
    });

    it('maintains keyboard type for phone input', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.keyboardType).toBe('phone-pad');
    });

    it('applies max length constraint', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');
      expect(input.props.maxLength).toBe(15);
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined onChange callback', () => {
      expect(() => {
        render(
          <TestWrapperWithFPIAndRedux>
            <MobileInput />
          </TestWrapperWithFPIAndRedux>,
        );
      }).not.toThrow();
    });

    it('handles undefined event handlers', () => {
      expect(() => {
        render(
          <TestWrapperWithFPIAndRedux>
            <MobileInput />
          </TestWrapperWithFPIAndRedux>,
        );
      }).not.toThrow();
    });

    it('handles rapid input changes', async () => {
      const onChange = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <MobileInput {...defaultProps} onChange={onChange} />
        </TestWrapperWithFPIAndRedux>,
      );

      const input = screen.getByTestId('mobile-input-field-input');

      // Rapid input changes
      act(() => {
        fireEvent.changeText(input, '1');
        fireEvent.changeText(input, '12');
        fireEvent.changeText(input, '123');
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    });
  });
});
