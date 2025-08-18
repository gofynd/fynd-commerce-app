import React, {useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useForm} from 'react-hook-form';
import {useTranslation} from 'react-i18next';

export interface VerifyBothProps {
  isShowMobileOtp?: boolean;
  isShowEmailOtp?: boolean;
  submittedMobile?: string;
  mobileOtpResendTime?: number;
  mobileFormError?: {type: string; message: string} | null;
  submittedEmail?: string;
  emailOtpResendTime?: number;
  emailFormError?: {type: string; message: string} | null;
  onVerifyMobileSubmit?: (data: {otp: string}) => void;
  onResendMobileOtpClick?: () => void;
  onVerifyEmailSubmit?: (data: {otp: string}) => void;
  onResendEmailOtpClick?: () => void;
}

const VerifyBoth: React.FC<VerifyBothProps> = ({
  isShowMobileOtp = true,
  isShowEmailOtp = true,
  submittedMobile = '',
  mobileOtpResendTime = 0,
  mobileFormError = null,
  submittedEmail = '',
  emailOtpResendTime = 0,
  emailFormError = null,
  onVerifyMobileSubmit = () => {},
  onResendMobileOtpClick = () => {},
  onVerifyEmailSubmit = () => {},
  onResendEmailOtpClick = () => {},
}) => {
  return (
    <View style={styles.container}>
      {isShowMobileOtp && (
        <OtpBlock
          type="Mobile"
          submittedTo={submittedMobile}
          resendTime={mobileOtpResendTime}
          error={mobileFormError}
          onSubmit={onVerifyMobileSubmit}
          onResend={onResendMobileOtpClick}
        />
      )}
      {isShowEmailOtp && (
        <OtpBlock
          type="Email"
          submittedTo={submittedEmail}
          resendTime={emailOtpResendTime}
          error={emailFormError}
          onSubmit={onVerifyEmailSubmit}
          onResend={onResendEmailOtpClick}
        />
      )}
    </View>
  );
};

interface OtpBlockProps {
  type: 'Mobile' | 'Email';
  submittedTo: string;
  resendTime: number;
  error: {type: string; message: string} | null;
  onSubmit: (data: {otp: string}) => void;
  onResend: () => void;
}

const OtpBlock: React.FC<OtpBlockProps> = ({
  type,
  submittedTo,
  resendTime,
  error,
  onSubmit,
  onResend,
}) => {
  const {t} = useTranslation();
  const {
    handleSubmit,
    register,
    setValue,
    formState: {errors, isValid},
    resetField,
    setError,
    clearErrors,
  } = useForm({
    defaultValues: {otp: ''},
    mode: 'onChange',
  });

  useEffect(() => {
    register('otp', {
      validate: value =>
        /^[0-9]{4}$/.test(value) || 'Please enter a valid 4-digit OTP',
    });
  }, [register]);

  useEffect(() => {
    if (error) {
      setError('otp', error);
    } else {
      clearErrors('otp');
    }
  }, [error, clearErrors, setError]);

  const isDisabled = resendTime > 0;

  return (
    <View style={styles.formBlock}>
      <Text style={styles.header}>Verify {type}</Text>
      <Text style={styles.otpSentMessage}>OTP sent to {submittedTo}</Text>

      <TextInput
        style={[styles.input, errors.otp && styles.inputError]}
        keyboardType="number-pad"
        maxLength={4}
        placeholder={t('resource.common.enter_otp')}
        onChangeText={text =>
          setValue('otp', text.replace(/[^0-9]/g, '').slice(0, 4), {
            shouldValidate: true,
          })
        }
      />

      {errors.otp && <Text style={styles.errorText}>{errors.otp.message}</Text>}

      <TouchableOpacity
        style={[
          styles.submitBtn,
          //   !isValid && { backgroundColor: '#999' },
        ]}
        onPress={handleSubmit(onSubmit)}
        disabled={!isValid}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>

      <View style={styles.resendWrapper}>
        <TouchableOpacity
          onPress={() => {
            resetField('otp');
            onResend();
          }}
          disabled={isDisabled}>
          <Text style={[styles.resendText, isDisabled && styles.disabledText]}>
            Resend OTP{isDisabled ? ` (${resendTime}s)` : ''}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  formBlock: {
    marginBottom: 32,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  otpSentMessage: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 14,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 16,
    borderRadius: 4,
    fontSize: 16,
    color: '#000',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  submitBtn: {
    marginTop: 16,
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 4,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    textTransform: 'uppercase',
  },
  resendWrapper: {
    alignItems: 'center',
    marginTop: 24,
  },
  resendText: {
    color: '#666',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 14,
  },
  disabledText: {
    opacity: 0.5,
  },
});

export default VerifyBoth;
