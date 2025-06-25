// src/hooks/useLoginPassword.native.js

import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAccounts } from '../../../helper/hooks';

export default function useLoginPassword() {
  const navigation = useNavigation();
  const route      = useRoute();

  const [passwordError, setPasswordError] = useState(null);
  const { openForgotPassword, signIn }   = useAccounts();

  const onForgotPasswordClick = () => {
    // navigate to your ForgotPassword screen
    navigation.navigate('ForgotPassword', route.params);
  };

  const handleLoginWithPassword = ({ username, password }) => {
    if (!username || !password) return;

    signIn({ username, password, isRedirection: true })
      .catch(err => {
        // if this account is locked, redirect to AccountLocked screen
        if (err?.details?.meta?.is_deleted) {
          navigation.replace('AccountLocked', route.params);
        } else {
          setPasswordError({ message: err.message || 'Something went wrong' });
        }
      });
  };

  return {
    passwordError,
    onForgotPasswordClick,
    handleLoginWithPassword,
  };
}
