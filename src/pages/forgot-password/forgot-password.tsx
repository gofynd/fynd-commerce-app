import React, {useEffect} from 'react';
import {View} from 'react-native';
import {Button, Container, Input, Text} from '../../components/ui';
import SvgWrapper from '../../components/ui/svg-wrapper/Svg-wrapper';
import useForgetPassword from './hooks/use-forget-password';
import {Controller, useForm} from 'react-hook-form';
import {getForgotPasswordStyle} from './forgot-password.style';
import {useTranslation} from 'react-i18next';
import {useThemedStyles} from '../../shared/hooks/use-themed-styles';
import {ForgotPasswordScreenProps} from './forgot-password.type';

type ForgotPasswordForm = {
  email: string;
};

export default function ForgotPassword({}: ForgotPasswordScreenProps) {
  const {t} = useTranslation();
  const {
    error,
    isFormSubmitSuccess,
    onBackToLoginClick,
    onForgotPasswordSubmit,
    onResendEmailClick,

    email,
  } = useForgetPassword();

  const styles = useThemedStyles(getForgotPasswordStyle);

  const {control, handleSubmit, setError} = useForm<ForgotPasswordForm>();

  useEffect(() => {
    if (error) {
      setError('email', {message: error});
    }
  }, [error, setError]);

  const onSubmit = (data: ForgotPasswordForm) => {
    onForgotPasswordSubmit(data.email);
  };
  const renderForgotPasswordForm = () => {
    return (
      <View style={styles.formContainer}>
        <Controller
          control={control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email address',
            },
          }}
          render={({
            field: {onChange, onBlur, value},
            fieldState: {error: fieldError},
          }) => (
            <Input
              label={t('resource.common.email')}
              containerStyle={styles.input}
              placeholder={t('resource.common.enter_your_email')}
              errorMsg={fieldError?.message}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
            />
          )}
        />
        <Button
          title={t('resource.auth.reset_password_caps')}
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
        />
        <Button
          variant="secondary"
          onPress={onBackToLoginClick}
          title={t('resource.common.back_to_login_caps')}
          iconPosition="left"
          style={styles.button}
          icon={<SvgWrapper svgSrc="login_icon" />}
        />
      </View>
    );
  };

  const renderForgotPasswordSuccess = () => {
    return (
      <View style={styles.formContainer}>
        <Text style={styles.textCenter} variant="body">
          {`Reset Link has been sent to ${email} Email Address.`}
        </Text>
        <Button
          title={t('resource.auth.resend_email')}
          style={styles.button}
          variant="tertiary"
          onPress={() => onResendEmailClick(email)}
        />
        <Button
          variant="secondary"
          onPress={onBackToLoginClick}
          title={t('resource.common.back_to_login_caps')}
          iconPosition="left"
          style={styles.button}
          icon={<SvgWrapper svgSrc="login_icon" />}
        />
      </View>
    );
  };

  return (
    <Container keyBoardAvoid>
      <View style={styles.headerContainer}>
        <Text variant="heading">Reset your Password</Text>
      </View>
      {isFormSubmitSuccess
        ? renderForgotPasswordSuccess()
        : renderForgotPasswordForm()}
    </Container>
  );
}
