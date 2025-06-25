import React, { useMemo } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import LoginIcon from '../../../../assets/images/login_icon.svg';
import { useGlobalTranslation } from '../../../../helper/hooks';

/**
 * A toggle button for switching between OTP and password login modes.
 */
const LoginModeButton = ({ isOtp = true, onLoginToggleClick = () => {} }) => {
  const { t } = useGlobalTranslation('translation');
  const label = useMemo(
    () =>
      `${t('resource.auth.login.login_with_caps')} ${
        isOtp
          ? t('resource.auth.login.password_caps')
          : t('resource.auth.login.otp')
      }`,
    [isOtp, t]
  );

  return (
    <TouchableOpacity style={styles.button} onPress={onLoginToggleClick}>
      {/* <Image source={LoginIcon} style={{ width: 24, height: 24 }} /> */}
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default LoginModeButton;

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // centers everything horizontally
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#CED4DA',
    width: '100%',
    marginTop: 12,
    height: 48,
  },
  icon: {
    width: 24,
    height: 24,
  },
  label: {
    flex: 1,
    textAlign: 'center',
    color: '#212529',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.6,
    textTransform: 'uppercase',
  },
});
