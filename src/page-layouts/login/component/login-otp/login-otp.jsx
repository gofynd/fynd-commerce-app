import React, { useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import MobileNumber from '../../../auth/mobile-number/mobile-number';
import { useGlobalTranslation } from '../../../../helper/hooks';

// OTP Verification Form
function OtpForm({
  submittedMobile,
  mobileInfo,
  otpResendTime,
  error,
  onOtpSubmit = () => {},
  onResendOtpClick = () => {},
  onChangeButton = () => {},
}) {
  const { t } = useGlobalTranslation('translation');
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({ defaultValues: { mobileOtp: '' } });

  const mobileOtp = watch('mobileOtp');
  const isResendDisabled = otpResendTime > 0;

  // Clear root error when OTP changes length
  useEffect(() => {
    if (mobileOtp && mobileOtp.length < 4) {
      clearErrors('root');
    }
  }, [mobileOtp, clearErrors]);

  // Sync external error
  useEffect(() => {
    if (error) {
      setError('root', { type: 'manual', message: error });
    } else {
      clearErrors('root');
    }
  }, [error, setError, clearErrors]);

  const handleResend = () => {
    setValue('mobileOtp', '');
    onResendOtpClick(mobileInfo);
  };

  return (
    <ScrollView contentContainerStyle={styles.otpContainer} keyboardShouldPersistTaps="handled">
      <Text style={styles.otpTitle}>{t('resource.localization.verify_account')}</Text>
      <Text style={styles.otpSentMsg}>
        {`${t('resource.common.otp_sent_to')} ${submittedMobile}`}
        <TouchableOpacity onPress={onChangeButton}>
          <Text style={styles.changeText}>{t('resource.common.change_caps')}</Text>
        </TouchableOpacity>
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, (errors.root || errors.mobileOtp) && styles.errorLabel]}>
          {t('resource.common.enter_otp')} <Text style={styles.required}>*</Text>
        </Text>
        <Controller
          control={{ register }}
          name="mobileOtp"
          rules={{ required: t('resource.common.enter_valid_otp'), maxLength: 4 }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Enter OTP"
              style={[styles.input, (errors.root || errors.mobileOtp) && styles.errorInput]}
              keyboardType="number-pad"
              maxLength={4}
              value={value}
              onChangeText={text => onChange(text.replace(/[^0-9]/g, ''))}
            />
          )}
        />
        {(errors.root || errors.mobileOtp) && (
          <Text style={styles.errorText}>{errors.root?.message || errors.mobileOtp?.message}</Text>
        )}

        <TouchableOpacity style={styles.verifyButton} onPress={handleSubmit(onOtpSubmit)}>
          <Text style={styles.verifyText}>{t('resource.common.continue')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resendButton} onPress={handleResend} disabled={isResendDisabled}>
          <Text style={[styles.resendText, isResendDisabled && styles.disabledText]}>
            {`${t('resource.common.resend_otp')}${isResendDisabled ? ` (${otpResendTime}s)` : ''}`}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Main LoginOtp Component
export default function LoginOtp({
  mobileInfo,
  submittedMobile,
  setSubmittedMobile = () => {},
  otpResendTime,
  otpError,
  isFormSubmitSuccess,
  setIsFormSubmitSuccess = () => {},
  onLoginFormSubmit = () => {},
  onOtpSubmit = () => {},
  onResendOtpClick = () => {},
}) {
  const { t } = useGlobalTranslation('translation');
  const { handleSubmit, control, reset } = useForm({
    defaultValues: { phone: mobileInfo },
    mode: 'onChange',
  });

  const onChangeButton = () => {
    reset({ phone: mobileInfo });
    setIsFormSubmitSuccess(false);
    setSubmittedMobile('');
  };

  return (
    <View style={styles.wrapper}>
      {!isFormSubmitSuccess ? (
        <View>
          <Controller
            control={control}
            name="phone"
            rules={{ validate: v => v.isValidNumber || t('resource.common.enter_valid_phone_number') }}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <MobileNumber
                mobile={value.mobile}
                countryCode={value.countryCode}
                error={error}
                onChange={onChange}
              />
            )}
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSubmit(onLoginFormSubmit)}>
            <Text style={styles.sendText}>{t('resource.auth.login.get_otp')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <OtpForm
          submittedMobile={submittedMobile}
          mobileInfo={mobileInfo}
          otpResendTime={otpResendTime}
          error={otpError}
          onOtpSubmit={onOtpSubmit}
          onResendOtpClick={onResendOtpClick}
          onChangeButton={onChangeButton}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: 32, paddingHorizontal: 16 },
  sendButton: { marginTop: 24, backgroundColor: '#0E0E0E', borderRadius: 4, height: 48, justifyContent: 'center', alignItems: 'center' },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '600', textTransform: 'uppercase' },
  wrapperOtp: { flex: 1 },
  otpContainer: { padding: 16 },
  otpTitle: { fontSize: 32, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  otpSentMsg: { fontSize: 14, textAlign: 'center', marginBottom: 32 },
  changeText: { color: '#007bff', fontSize: 14, fontWeight: '600', marginLeft: 8 },
  inputGroup: { marginBottom: 24 },
  label: { fontSize: 12, marginBottom: 4, backgroundColor: '#fff', paddingHorizontal: 4, position: 'absolute', top: -8, left: 12 },
  required: { color: '#d9534f' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 16, borderRadius: 4, fontSize: 14, backgroundColor: 'transparent' },
  errorInput: { borderColor: '#d9534f' },
  errorLabel: { color: '#d9534f' },
  errorText: { color: '#d9534f', fontSize: 12, marginTop: 8 },
  verifyButton: { marginTop: 16, backgroundColor: '#007bff', borderRadius: 4, height: 48, justifyContent: 'center', alignItems: 'center' },
  verifyText: { color: '#fff', fontSize: 16, fontWeight: '600', textTransform: 'uppercase' },
  resendButton: { marginTop: 32, justifyContent: 'center', alignItems: 'center' },
  resendText: { fontSize: 14, fontWeight: '600' },
  disabledText: { opacity: 0.5 },
});
