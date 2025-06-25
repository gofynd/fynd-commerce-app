// __tests__/Login.test.jsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Login from '../pages/login/login'; // update path as needed

describe('Login screen', () => {
  const mockProps = {
    logo: { mobile: { url: 'https://logo.com/logo.png', link: 'https://logo.com' } },
    title: 'Login to Your Account',
    subTitle: 'Secure access begins here',
    isPassword: true,
    isOtp: true,
    isFormSubmitSuccess: false,
    showLoginToggleButton: true,
    isRegisterEnabled: true,
    registerButtonLabel: 'Register Now',
    onLoginToggleClick: jest.fn(),
    onRegisterButtonClick: jest.fn(),
    onLoginFormSubmit: jest.fn(),
    onForgotPasswordClick: jest.fn(),
    mobileInfo: {},
    submittedMobile: '',
    setSubmittedMobile: jest.fn(),
    otpResendTime: 30,
    otpError: '',
    setIsFormSubmitSuccess: jest.fn(),
    onOtpSubmit: jest.fn(),
    onResendOtpClick: jest.fn(),
    loginButtonText: 'LOGIN',
    isForgotPassword: true,
    passwordError: '',
  };

  it('renders title and subtitle', () => {
    const { getByText } = render(<Login {...mockProps} />);
    expect(getByText('Login to Your Account')).toBeTruthy();
    expect(getByText('Secure access begins here')).toBeTruthy();
  });

  it('renders Register button and triggers callback', () => {
    const { getByText } = render(<Login {...mockProps} />);
    const registerBtn = getByText('Register Now');
    fireEvent.press(registerBtn);
    expect(mockProps.onRegisterButtonClick).toHaveBeenCalled();
  });

  it('renders LoginPassword and LoginOtp components', () => {
    const { getByText } = render(<Login {...mockProps} />);
    expect(getByText('Email or Phone')).toBeTruthy();
    expect(getByText('LOGIN')).toBeTruthy();
  });
});
