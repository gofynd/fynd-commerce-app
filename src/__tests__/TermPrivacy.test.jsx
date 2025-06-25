// __tests__/TermPrivacy.test.jsx
import React from 'react';
import { render } from '@testing-library/react-native';
import TermPrivacy from '../../src/page-layouts/login/component/term-privacy/term-privacy.jsx';

jest.mock('react-native/Libraries/Linking/Linking', () => ({
  openURL: jest.fn(),
}));

describe('TermPrivacy', () => {
  it('renders plain text version with terms and privacy links', () => {
    const { getByText } = render(<TermPrivacy isRegisterPage={false} />);
    expect(getByText(/terms of service/i)).toBeTruthy();
    expect(getByText(/privacy policy/i)).toBeTruthy();
  });
});
