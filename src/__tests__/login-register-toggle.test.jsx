// __tests__/LoginRegisterToggle.test.jsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import LoginRegisterToggle from '../../src/page-layouts/auth/login-register-toggle/login-register-toggle.jsx';

describe('LoginRegisterToggle', () => {
  it('renders label and triggers onClick', () => {
    const mockFn = jest.fn();
    const { getByText } = render(
      <LoginRegisterToggle label="Sign Up" onClick={mockFn} />
    );
    const button = getByText('Sign Up');
    fireEvent.press(button);
    expect(mockFn).toHaveBeenCalled();
  });
});
