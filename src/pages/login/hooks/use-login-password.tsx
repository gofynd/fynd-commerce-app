// src/hooks/useLoginPassword.native.js

import {useState} from 'react';
import {useAccounts} from '../../../shared/hooks/use-account';
import {useToast} from '../../../shared/hooks/use-toast';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useSelector} from 'react-redux';
import {useNavigate} from '../../../shared/hooks/use-navigate';
import {PlatformConfig} from '../../../app/types/flatform-config.type';

export default function useLoginPassword() {
  const {fpi} = useFpi();
  const platfromData: PlatformConfig = useSelector(fpi?.getters?.PLATFORM_DATA);
  const {navigate} = useNavigate();

  const {showError, showSuccess} = useToast();

  const [passwordError, setPasswordError] = useState(null);
  const {signIn} = useAccounts();

  const onForgotPasswordClick = () => {
    navigate('ForgotPassword');
  };

  const handleLoginWithPassword = ({
    username,
    password,
  }: {
    username: string;
    password: string;
  }) => {
    if (!username || !password) {
      return;
    }

    signIn({username, password, isRedirection: true})
      .then(res => {
        if (res.user_exists) {
          showSuccess('Login successful');
        }
      })
      .catch(err => {
        // if this account is locked, redirect to AccountLocked screen
        if (err?.details?.meta?.is_deleted) {
          showError('Account locked');
          // navigation.replace('AccountLocked', route.params);
        } else {
          setPasswordError(err?.message || 'Something went wrong');
          showError(err?.message || 'Something went wrong');
        }
      });
  };

  return {
    passwordError,
    onForgotPasswordClick,
    handleLoginWithPassword,
    showForgotPassword: platfromData?.forgot_password,
  };
}
