import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginOtp from '../../src/page-layouts/login/component/login-otp/login-otp.jsx';

describe('LoginOtp component', () => {
  const baseProps = {
    mobileInfo: { mobile: '9999999999', countryCode: '91', isValidNumber: true },
    submittedMobile: '+919999999999',
    setSubmittedMobile: jest.fn(),
    otpResendTime: 30,
    otpError: '',
    isFormSubmitSuccess: false,
    setIsFormSubmitSuccess: jest.fn(),
    onLoginFormSubmit: jest.fn(),
    onOtpSubmit: jest.fn(),
    onResendOtpClick: jest.fn(),
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders mobile input form when isFormSubmitSuccess is false', () => {
    const { getByText } = render(<LoginOtp {...baseProps} />);
    expect(getByText(/get otp/i)).toBeTruthy();
  });

  it('calls onLoginFormSubmit when Get OTP button is pressed', async () => {
    const { getByText } = render(<LoginOtp {...baseProps} />);
    const button = getByText(/get otp/i);
    fireEvent.press(button);
    expect(baseProps.onLoginFormSubmit).toHaveBeenCalled();
  });

  it('renders OTP form when isFormSubmitSuccess is true', () => {
    const props = { ...baseProps, isFormSubmitSuccess: true };
    const { getByText } = render(<LoginOtp {...props} />);
    expect(getByText(/verify your account/i)).toBeTruthy();
    expect(getByText(/resend otp/i)).toBeTruthy();
  });

  it('calls onOtpSubmit when Continue is pressed', async () => {
    const props = { ...baseProps, isFormSubmitSuccess: true };
    const { getByPlaceholderText, getByText } = render(<LoginOtp {...props} />);
    
    const otpInput = getByPlaceholderText('Enter OTP');
    fireEvent.changeText(otpInput, '1234');

    const submitButton = getByText(/continue/i);
    fireEvent.press(submitButton);
    
    await waitFor(() => {
      expect(props.onOtpSubmit).toHaveBeenCalled();
    });
  });

  it('calls onResendOtpClick when Resend OTP is pressed', async () => {
    const props = { ...baseProps, isFormSubmitSuccess: true, otpResendTime: 0 };
    const { getByText } = render(<LoginOtp {...props} />);
    
    const resendButton = getByText(/resend otp/i);
    fireEvent.press(resendButton);

    expect(props.onResendOtpClick).toHaveBeenCalled();
  });

  it('calls onChangeButton when "Change" is pressed', () => {
    const props = { ...baseProps, isFormSubmitSuccess: true };
    const { getByText } = render(<LoginOtp {...props} />);
    const changeLink = getByText(/change/i);
    fireEvent.press(changeLink);
    expect(props.setIsFormSubmitSuccess).toHaveBeenCalledWith(false);
    expect(props.setSubmittedMobile).toHaveBeenCalledWith('');
  });
});
