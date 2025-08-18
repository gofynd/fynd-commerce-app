import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Button, Image, Text} from '../../../../components/ui';
import {getLoginRendererStyles} from './login-renderer.style';
import {useCustomTheme} from '../../../../shared/hooks/use-custom-theme';
import useLogin from '../../hooks/use-login';
import LoginOtp from '../login-otp/login-otp';
import TermPrivacy from '../term-privacy/term-privacy';
import SvgWrapper from '../../../../components/ui/svg-wrapper/Svg-wrapper';
import LoginPassword from '../login-password/login-password';
import {useThemedStyles} from '../../../../shared/hooks/use-themed-styles';

export default function LoginRenderer({}) {
  const {t} = useTranslation('');
  const theme = useCustomTheme();
  const styles = useThemedStyles(getLoginRendererStyles);
  const {
    logo,
    title,
    subTitle,
    isPassword,
    isOtp,
    isRegisterEnabled,
    otpSent,
    handleLoginModeToggle,
    onRegisterButtonClick,
    onSkipButtonClick,
    showLoginToggleButton,
  } = useLogin();

  const renderHeader = () => {
    return (
      <View style={styles.header}>
        {logo.mobile?.url && (
          <Image
            src={logo.mobile.url}
            containerStyle={styles.logo}
            // resizeMode="contain"
          />
        )}
        {title && (
          <Text variant="heading" style={{marginTop: theme.spacing.md}}>
            {title || t('resource.auth.login.login')}
          </Text>
        )}
        {subTitle && (
          <Text variant="body" style={{marginTop: theme.spacing.md}}>
            {subTitle || t('resource.auth.login.login_to_shop')}
          </Text>
        )}
      </View>
    );
  };

  const loginModeButton = () => {
    const label = `${t('resource.auth.login.login_with_caps')} ${
      isOtp
        ? t('resource.auth.login.password_caps')
        : t('resource.auth.login.otp')
    }`;

    return (
      <Button
        style={styles.button}
        variant="secondary"
        onPress={handleLoginModeToggle}
        title={label}
        iconPosition="left"
        icon={<SvgWrapper svgSrc="login_icon" />}
      />
    );
  };

  return (
    <View style={styles.container}>
      {otpSent ? null : renderHeader()}

      {isPassword && !otpSent && <LoginPassword />}

      {isOtp && <LoginOtp />}

      {!otpSent && (
        <>
          <TermPrivacy />
          <View style={styles.buttonGroup}>
            {showLoginToggleButton ? loginModeButton() : null}
            {isRegisterEnabled && (
              <Button
                style={styles.button}
                variant="secondary"
                onPress={onRegisterButtonClick}
                title={t('resource.common.go_to_register')}
                iconPosition="left"
                icon={<SvgWrapper svgSrc="login_icon" />}
              />
            )}
            <Button
              style={styles.button}
              variant="secondary"
              onPress={onSkipButtonClick}
              title={t('resource.profile.skip_caps')}
              iconPosition="left"
              icon={<SvgWrapper svgSrc="login_icon" />}
            />
          </View>
        </>
      )}
    </View>
  );
}
