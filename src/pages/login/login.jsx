import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';
import LoginPassword from '../../page-layouts/login/component/login-password/login-password.jsx';
import LoginOtp from '../../page-layouts/login/component/login-otp/login-otp.jsx';
import LoginModeButton from '../../page-layouts/login/component/login-mode-button/login-mode-button.jsx';
import LoginRegisterToggle from '../../page-layouts/auth/login-register-toggle/login-register-toggle.jsx';
import TermPrivacy from '../../page-layouts/login/component/term-privacy/term-privacy.jsx';
import { useGlobalTranslation } from '../../helper/hooks';

/**
 * Main Login screen
 */
export default function Login({
  logo = {},
  title,
  subTitle,
  isPassword = false,
  isOtp = true,
  showLoginToggleButton = true,
  isRegisterEnabled = true,
  registerButtonLabel,
  onLoginToggleClick = () => {},
  onRegisterButtonClick = () => {},
  onLoginFormSubmit = () => {},

  // OTP props
  mobileInfo,
  submittedMobile,
  setSubmittedMobile = () => {},
  otpResendTime,
  otpError,
  isFormSubmitSuccess,
  setIsFormSubmitSuccess = () => {},
  onOtpSubmit = () => {},
  onResendOtpClick = () => {},

  loginButtonText,
  isForgotPassword,
  passwordError,
  onForgotPasswordClick = () => {},
}) {
  const { t } = useGlobalTranslation('translation');

  const openLink = url => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {!isFormSubmitSuccess && (
        <View style={styles.header}>
          {logo.mobile?.url && (
            <TouchableOpacity onPress={() => openLink(logo.mobile.link)}>
              <Image
                source={{ uri: logo.mobile.url }}
                style={styles.logo}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
          {title && (
            <Text style={styles.title}>
              {title || t('resource.auth.login.login')}
            </Text>
          )}
          {subTitle && (
            <Text style={styles.subTitle}>
              {subTitle || t('resource.auth.login.login_to_shop')}
            </Text>
          )}
        </View>
      )}

      <View style={styles.formWrapper}>
      {isPassword && (
        <LoginPassword
          error={passwordError}
          loginButtonText={loginButtonText}
          isForgotPassword={isForgotPassword}
          onForgotPasswordClick={onForgotPasswordClick}
          onLoginFormSubmit={onLoginFormSubmit}
        />
      )}

      {isOtp && (
        <LoginOtp
          mobileInfo={mobileInfo}
          submittedMobile={submittedMobile}
          setSubmittedMobile={setSubmittedMobile}
          otpResendTime={otpResendTime}
          otpError={otpError}
          isFormSubmitSuccess={isFormSubmitSuccess}
          setIsFormSubmitSuccess={setIsFormSubmitSuccess}
          onOtpSubmit={onOtpSubmit}
          onResendOtpClick={onResendOtpClick}
          onLoginFormSubmit={onLoginFormSubmit}
        />
      )}
      </View>

      {!isFormSubmitSuccess && (
        <>
          <TermPrivacy />
          <View style={styles.buttonGroup}>
            {showLoginToggleButton && (
              <LoginModeButton
                isOtp={isOtp}
                onLoginToggleClick={onLoginToggleClick}
              />
            )}
            {isRegisterEnabled && (
              <LoginRegisterToggle
                label={registerButtonLabel || t('resource.common.go_to_register')}
                onClick={onRegisterButtonClick}
              />
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 150,
    height: 150,
    marginVertical: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    color: '#212529', // TextHeading token
    marginTop: 16,
  },
  subTitle: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: '#495057', // TextBody token
    marginTop: 8,
  },
  buttonGroup: {
    flexDirection: 'column',
    width: '100%',
    marginTop: 20,
    gap: 12,
  },
  formWrapper: {
    width: '100%',
  },  
});
