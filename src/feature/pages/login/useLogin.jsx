import { useState, useMemo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { useNavigation, useRoute } from '@react-navigation/native';
import useLoginOtp from './useLoginOtp';
import useLoginPassword from './useLoginPassword';

import { fetchPlatformConfigThunk } from '../../../store/platform/platformThunk';

export default function useLogin() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();
  const [isPasswordToggle, setIsPasswordToggle] = useState(false);

  console.log('🔍 useLogin called');

  useEffect(() => {
    console.log('📦 dispatching platform + features...');
    dispatch(fetchPlatformConfigThunk('platform-ui-config'));
  }, [dispatch]);

  // Redux selectors
  const platformData = useSelector(state => state.platform.config);

  // OTP & password sub-hooks
  const {
    mobileInfo,
    submittedMobile,
    otpResendTime,
    otpError,
    isFormSubmitSuccess,
    onOtpSubmit,
    onResendOtpClick,
    handleLoginWithOtp
  } = useLoginOtp({ isLoginToggle: isPasswordToggle, navigation, route });

  const {
    passwordError,
    onForgotPasswordClick,
    handleLoginWthPassword
  } = useLoginPassword({ navigation, route });

  // register flow
//   const { openRegister } = useAccounts({ fpi });
  const handleRegisterClick = () => {
    navigation.navigate('Register', route.params);
  };

  // logo config
  const logo = useMemo(() => ({
    desktop: {
      link: '/',
      url: platformData?.desktop_image,
      alt: 'Logo Image Desktop'
    },
    mobile: {
      link: '/',
      url: platformData?.mobile_image || platformData?.desktop_image,
      alt: 'Logo Image Mobile'
    }
  }), [platformData]);

  // which forms to show
  const showLoginToggleButton = !!(platformData?.login?.otp && platformData?.login?.password);
  const isPassword = showLoginToggleButton
    ? isPasswordToggle
    : Boolean(platformData?.login?.password);
  const isOtp      = showLoginToggleButton
    ? !isPasswordToggle
    : Boolean(platformData?.login?.otp);

  const handleLoginModeToggle = () => {
    setIsPasswordToggle(prev => !prev);
  };

  const handleLoginFormSubmit = data => {
    if (isOtp)      handleLoginWithOtp(data);
    if (isPassword) handleLoginWthPassword(data);
  };

  return {
    // presentation
    logo,
    title:      platformData?.display,
    subTitle:   platformData?.subtext,
    // which login mode
    isPassword,
    isOtp,
    showLoginToggleButton,
    // register / forgot-password
    isRegisterEnabled:   platformData?.register,
    registerButtonLabel: 'GO TO REGISTER',
    onRegisterButtonClick: handleRegisterClick,
    isForgotPassword:    platformData?.forgot_password,
    onForgotPasswordClick,
    // button text
    loginButtonText:     'login',
    // OTP props
    mobileInfo,
    submittedMobile,
    otpResendTime,
    otpError,
    isFormSubmitSuccess,
    onOtpSubmit,
    onResendOtpClick,
    // Password props
    passwordError,
    // toggle & submit
    onLoginToggleClick: handleLoginModeToggle,
    onLoginFormSubmit:  handleLoginFormSubmit
  };
}
