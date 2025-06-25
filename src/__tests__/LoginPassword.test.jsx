import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginPassword from '../../src/page-layouts/login/component/login-password/login-password.jsx';

// Mock translation
jest.mock('../helper/hooks', () => ({
  useGlobalTranslation: () => ({
    t: key => key,
  }),
}));

describe('LoginPassword', () => {
  const mockSubmit = jest.fn();
  const mockForgot = jest.fn();

  const setup = (props = {}) => {
    return render(
      <LoginPassword
        loginButtonText="Login"
        onLoginFormSubmit={mockSubmit}
        onForgotPasswordClick={mockForgot}
        {...props}
      />
    );
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders inputs and submit button', () => {
    const { getByPlaceholderText, getByText } = setup();

    expect(getByPlaceholderText('resource.auth.login.email_or_phone')).toBeTruthy();
    expect(getByPlaceholderText('resource.auth.login.password')).toBeTruthy();
    expect(getByText('Login')).toBeTruthy();
  });

  it('calls onLoginFormSubmit with correct values', async () => {
    const { getByPlaceholderText, getByText } = setup();

    const usernameInput = getByPlaceholderText('resource.auth.login.email_or_phone');
    const passwordInput = getByPlaceholderText('resource.auth.login.password');
    const loginButton = getByText('Login');

    fireEvent.changeText(usernameInput, 'test@example.com');
    fireEvent.changeText(passwordInput, 'Valid@123');
    fireEvent.press(loginButton);

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        username: 'test@example.com',
        password: 'Valid@123',
      });
    });
  });

  it('calls onForgotPasswordClick when Forgot Password is pressed', () => {
    const { getByText } = setup();
    const forgotBtn = getByText('resource.auth.login.forgot_password');
    fireEvent.press(forgotBtn);
    expect(mockForgot).toHaveBeenCalled();
  });

  it('displays external error if `error` prop is passed', () => {
    const { getAllByText } = setup({ error: 'Login failed' });
    expect(getAllByText('Login failed').length).toBeGreaterThan(0);
    
  });
});
