import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { checkIfNumber, validatePasswordField } from '../../../../helper/utils';
import MobileNumber from '../../../auth/mobile-number/mobile-number';
import SvgWrapper from '../../../../components/core/svgWrapper/SvgWrapper';
import { useGlobalTranslation } from '../../../../helper/hooks';

const LoginPassword = ({
  loginButtonText,
  error = null,
  isForgotPassword = true,
  onForgotPasswordClick = () => {},
  onLoginFormSubmit = () => {},
}) => {
  const { t } = useGlobalTranslation('translation');
  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [showInputNumber, setShowInputNumber] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: '',
      phone: { countryCode: '91', mobile: '', isValidNumber: false },
      password: '',
    },
    mode: 'onChange',
  });

  // Gather watched fields for stable dependencies
  const watchedUsername = watch('username');
  const watchedPassword = watch('password');
  const watchedPhone = watch('phone');

  // Sync external error
  useEffect(() => {
    if (error) {
      clearErrors();
      setError('root', { type: 'manual', message: error });
    } else {
      clearErrors('root');
    }
  }, [error, clearErrors, setError]);

  // Detect phone number input
  // useEffect(() => {
  //   if (checkIfNumber(watchedUsername)) {
  //     setValue('phone.mobile', watchedUsername);
  //     setShowInputNumber(true);
  //   } else {
  //     setShowInputNumber(false);
  //   }
  // }, [watchedUsername, setValue]);

  // // Clear root error on field change
  // useEffect(() => {
  //   if (errors.root) {
  //     clearErrors('root');
  //   }
  // }, [watchedUsername, watchedPassword, watchedPhone, errors.root, clearErrors]);

  const onSubmit = ({ username, phone, password }) => {
    const payload = {
      username: showInputNumber ? `${phone.countryCode}${phone.mobile}` : username,
      password,
    };
    onLoginFormSubmit(payload);
  };

  return (
    <View style={styles.container}>
      {/* Username or Phone */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>{t('resource.auth.login.email_or_phone')}</Text>
        {!showInputNumber ? (
          <Controller
            control={control}
            name="username"
            rules={{
              validate: value => !!value || t('resource.common.enter_valid_username'),
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.username && styles.errorInput]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder={t('resource.auth.login.email_or_phone')}
              />
            )}
          />
        ) : (
          <Controller
            control={control}
            name="phone"
            rules={{
              validate: val => val.isValidNumber || t('resource.common.enter_valid_phone_number'),
            }}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <MobileNumber
                isShowLabel={false}
                mobile={value.mobile}
                countryCode={value.countryCode}
                error={error}
                onChange={onChange}
              />
            )}
          />
        )}
        {(errors.username || errors.phone || errors.root) && (
          <Text style={styles.errorText}>
            {errors.phone?.message || errors.username?.message || errors.root?.message}
          </Text>
        )}
      </View>

      {/* Password */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>{t('resource.auth.login.password')}</Text>
        <Controller
          control={control}
          name="password"
          rules={{
            validate: value => validatePasswordField(value) || t('resource.common.password_message'),
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <TextInput
                style={[styles.input, errors.password && styles.errorInput]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                secureTextEntry={!isPasswordShow}
                placeholder={t('resource.auth.login.password')}
              />
              {value.length > 0 && (
                <TouchableOpacity style={styles.toggle} onPress={() => setIsPasswordShow(prev => !prev)}>
                  {/* <SvgWrapper svgSrc={!isPasswordShow ? 'show-password' : 'hide-password'} /> */}
                </TouchableOpacity>
              )}
            </View>
          )}
        />
        {(errors.password || errors.root) && (
          <Text style={styles.errorText}>
            {errors.password?.message || errors.root?.message}
          </Text>
        )}
      </View>

      {/* Forgot password */}
      {isForgotPassword && (
        <TouchableOpacity style={styles.forgotButton} onPress={onForgotPasswordClick}>
          <Text style={styles.forgotText}>{t('resource.auth.login.forgot_password')}</Text>
        </TouchableOpacity>
      )}

      {/* Submit */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.submitText}>
          {loginButtonText || t('resource.auth.login.login_caps')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginPassword;

const styles = StyleSheet.create({
  container: { paddingTop: 16 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: '400', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  errorInput: { borderColor: '#d9534f' },
  errorText: { color: '#d9534f', fontSize: 12, marginTop: 4 },
  toggle: { position: 'absolute', right: 12, top: 18 },
  forgotButton: { alignSelf: 'flex-end', marginBottom: 24 },
  forgotText: { fontSize: 14, fontWeight: '600' },
  submitButton: {
    backgroundColor: '#0E0E0E',
    borderRadius: 4,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});
