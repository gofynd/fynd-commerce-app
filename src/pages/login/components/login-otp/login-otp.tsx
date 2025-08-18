import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Button, Input, Text} from '../../../../components/ui';
import {Controller, useForm} from 'react-hook-form';
import {CountryCode} from 'react-native-country-picker-modal';
import useLoginOtp, {MobileOtp} from '../../hooks/use-login-otp';
import MobileInput from '../../../../components/common/mobile-number/mobile-number';
import {getLoginOtpStyles} from './login-otp.style';
import {useThemedStyles} from '../../../../shared/hooks/use-themed-styles';
import {useTranslation} from 'react-i18next';

interface LoginOtpForm {
  mobileOtp: MobileOtp;
}

interface VerifyOtpForm {
  otp: string;
}

export default function LoginOtp() {
  const {
    submittedMobile,
    otpResendTime,
    isFormSubmitSuccess,
    onOtpSubmit,
    onResendOtpClick,
    handleLoginWithOtp,
    mobileInfo,
    resetOtpState,
  } = useLoginOtp();
  const {t} = useTranslation();
  const {control: mobileFormControl, handleSubmit: mobileFormHandleSubmit} =
    useForm<LoginOtpForm>({
      defaultValues: {
        mobileOtp: mobileInfo,
      },
    });

  const {control: otpFormControl, handleSubmit: otpFormHandleSubmit} =
    useForm<VerifyOtpForm>({
      defaultValues: {
        otp: '',
      },
    });
  const styles = useThemedStyles(getLoginOtpStyles);

  const handleSubmitOtp = (data: LoginOtpForm) => {
    handleLoginWithOtp(data.mobileOtp);
  };

  const renderMobileForm = () => {
    return (
      <View style={styles.formContainer}>
        <Controller
          control={mobileFormControl}
          render={({field: {onChange, onBlur, value}, formState: {errors}}) => (
            <MobileInput
              value={value?.mobile || ''}
              error={errors.mobileOtp?.message}
              defaultCountryCode={(value?.countryCode as CountryCode) || 'IN'}
              onChange={val => {
                onChange({
                  mobile: val.mobile,
                  countryCode: val.countryCode as CountryCode,
                  isValidNumber: val.isValid,
                  dialCode: val.dialCode,
                });
              }}
              onBlur={onBlur}
              onSubmitEditing={mobileFormHandleSubmit(handleSubmitOtp)}
            />
          )}
          name="mobileOtp"
          rules={{
            required: {
              value: true,
              message: 'Mobile number is required',
            },
            validate: value => {
              return value.isValidNumber
                ? true
                : t('resource.common.invalid_mobile_number');
            },
          }}
        />

        <Button
          title={t('resource.auth.login.get_otp')}
          style={styles.marginTop}
          onPress={mobileFormHandleSubmit(handleSubmitOtp)}
        />
      </View>
    );
  };

  const handleOtpSubmit = (data: VerifyOtpForm) => {
    onOtpSubmit({mobileOtp: data.otp});
  };

  const renderOtpForm = () => {
    return (
      <View style={styles.formContainer}>
        <Text variant="heading" style={styles.marginTop}>
          Verify Account
        </Text>
        <View style={styles.otpHeader}>
          <Text variant="body">
            {`OTP sent to + ${submittedMobile?.dialCode} ${submittedMobile?.mobile} `}
          </Text>
          <TouchableOpacity onPress={resetOtpState}>
            <Text variant="body" fontWeight="bold">
              Change
            </Text>
          </TouchableOpacity>
        </View>
        <Controller
          control={otpFormControl}
          name="otp"
          rules={{
            required: true,
            validate: value => {
              return value.length === 4;
            },
            maxLength: 4,
          }}
          render={({field: {onChange, onBlur, value}, formState: {errors}}) => (
            <Input
              placeholder={t('resource.common.enter_otp')}
              label="OTP"
              mandatory
              style={styles.otpInput}
              errorMsg={errors.otp?.message}
              keyboardType="number-pad"
              maxLength={4}
              onBlur={onBlur}
              onChangeText={(text: string) => {
                const digitsOnly = text.replace(/\D/g, '').slice(0, 4);
                onChange(digitsOnly);
              }}
              value={value}
              onSubmitEditing={otpFormHandleSubmit(handleOtpSubmit)}
            />
          )}
        />

        <Button
          style={styles.marginTop}
          title={t('resource.common.continue_caps')}
          onPress={otpFormHandleSubmit(handleOtpSubmit)}
        />
        <Button
          variant="tertiary"
          style={styles.marginTop}
          title={`Resend OTP ${otpResendTime > 0 ? `(${otpResendTime}S)` : ''}`}
          onPress={onResendOtpClick}
          disabled={otpResendTime > 0}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {isFormSubmitSuccess ? renderOtpForm() : renderMobileForm()}
    </View>
  );
}
