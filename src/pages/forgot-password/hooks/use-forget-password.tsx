import {useState} from 'react';
import {useAccounts} from '../../../shared/hooks/use-account';
import {useToast} from '../../../shared/hooks/use-toast';

export interface UseForgetPasswordReturn {
  isFormSubmitSuccess: boolean;
  error: string | null;
  onForgotPasswordSubmit: (email: string) => void;
  onBackToLoginClick: () => void;
  onResendEmailClick: (email: string) => void;
}

const useForgetPassword = () => {
  const [isFormSubmitSuccess, setIsFormSubmitSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState('');
  const {showError, showSuccess} = useToast();

  const {openLogin, sendResetPasswordEmail} = useAccounts();

  const handleForgotPasswordSubmit = (userEmail: string) => {
    const payload = {email: userEmail};
    sendResetPasswordEmail(payload)
      .then(() => {
        setIsFormSubmitSuccess(true);
        setEmail(email);
        showSuccess('Reset Link has been sent to your email address');
      })
      .catch(err => {
        setIsFormSubmitSuccess(false);
        setError(err?.details?.error || err?.message || 'Something went wrong');
        showError(
          err?.details?.error || err?.message || 'Something went wrong',
        );
      });
  };

  const handleBackToLogin = () => {
    openLogin();
  };

  return {
    isFormSubmitSuccess,
    error,
    onForgotPasswordSubmit: handleForgotPasswordSubmit,
    onResendEmailClick: handleForgotPasswordSubmit,
    onBackToLoginClick: handleBackToLogin,
    email,
  };
};

export default useForgetPassword;
