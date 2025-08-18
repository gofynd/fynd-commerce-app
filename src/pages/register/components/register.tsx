import React, {useEffect, useMemo, useState} from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useForm, Controller} from 'react-hook-form';
import {
  validateName,
  validateEmailField,
  validatePasswordField,
} from '../../../shared/utils/validate';
import MobileInput from '../../../components/common/mobile-number/mobile-number';
import TermPrivacy from '../../login/components/term-privacy/term-privacy';
import VerifyBoth from '../../../components/common/verify-both';
import useRegister from '../hooks/useRegister';
import {Button, Text, Input} from '../../../components/ui';
import SvgWrapper from '../../../components/ui/svg-wrapper/Svg-wrapper';
import Logger from '../../../shared/utils/logger';
import {useTranslation} from 'react-i18next';
import {getRegistrationStyles} from './registration.style';
import {useThemedStyles} from '../../../shared/hooks/use-themed-styles';
import {VerifyDetailsProps} from '../hooks/useVerifyDetails';

// ============================
// CONSTANTS
// ============================

/** Component identifier for logging */
const COMPONENT_TAG = 'RegisterScreen';

/** Default form values */
const DEFAULT_FORM_VALUES = {
  firstName: '',
  lastName: '',
  gender: 'male' as const,
  consent: true,
  email: '',
  phone: {
    mobile: '',
    countryCode: '91',
    isValidNumber: false,
  },
  password: '',
  confirmPassword: '',
} as const;

/** Gender options */
const GENDER_OPTIONS = ['male', 'female', 'unisex'] as const;

/** Password visibility icons */
const PASSWORD_ICONS = {
  SHOW: '👁️',
  HIDE: '🙈',
} as const;

// ============================
// TYPES
// ============================

/** Phone information structure */
type PhoneInfo = {
  mobile: string;
  countryCode: string;
  isValidNumber: boolean;
};

/** Register form data structure */
type RegisterFormData = {
  firstName: string;
  lastName: string;
  gender: 'male' | 'female' | 'unisex';
  email: string;
  phone: PhoneInfo;
  password: string;
  confirmPassword: string;
  consent: boolean;
};

/** Component props interface */
type Props = {
  isFormSubmitSuccess?: boolean;
  isMobile?: boolean;
  mobileLevel?: 'hard' | 'soft';
  isEmail?: boolean;
  emailLevel?: 'hard' | 'soft';
  mobileInfo?: PhoneInfo;
  error?: {type: string; message: string} | null;
  loginButtonLabel?: string;
  onLoginButtonClick?: () => void;
  onRegisterFormSubmit?: (data: RegisterFormData) => void;
  verifyDetailsProp?: VerifyDetailsProps;
};

/**
 * Register Screen Component
 *
 * A comprehensive registration form component that provides:
 * - 📝 Multi-field form with validation
 * - 📱 Mobile number input with country picker
 * - 📧 Email validation with optional/required modes
 * - 🔐 Password fields with visibility toggle
 * - ♂️ Gender selection with radio buttons
 * - ✅ Terms and privacy consent
 * - 🎨 Responsive design with error handling
 * - 📊 Comprehensive logging for debugging
 * - 🧪 Form validation with react-hook-form
 * - ♿ Accessibility features
 */
const RegisterScreen: React.FC<Props> = () => {
  // ============================
  // HOOKS & STATE
  // ============================

  const {
    isFormSubmitSuccess,
    isMobile,
    mobileLevel,
    mobileInfo,
    isEmail,
    emailLevel,
    error,
    loginButtonLabel,
    onLoginButtonClick,
    onRegisterFormSubmit,
    verifyDetailsProp,
  } = useRegister();

  // Password visibility states
  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [isConfirmPasswordShow, setIsConfirmPasswordShow] = useState(false);
  const styles = useThemedStyles(getRegistrationStyles);

  // Form control and validation
  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: {errors},
    getValues,
  } = useForm<RegisterFormData>({
    defaultValues: {
      ...DEFAULT_FORM_VALUES,
      phone: mobileInfo ?? DEFAULT_FORM_VALUES.phone,
    },
  });

  // ============================
  // MEMOIZED VALUES
  // ============================

  /**
   * Determine if mobile field is required based on level
   */
  const isMobileRequired = useMemo(() => {
    const required = mobileLevel === 'hard';
    Logger.debug(COMPONENT_TAG, 'Mobile field requirement', {
      mobileLevel,
      isRequired: required,
    });
    return required;
  }, [mobileLevel]);

  /**
   * Determine if email field is required based on level
   */
  const isEmailRequired = useMemo(() => {
    const required = emailLevel === 'hard';
    Logger.debug(COMPONENT_TAG, 'Email field requirement', {
      emailLevel,
      isRequired: required,
    });
    return required;
  }, [emailLevel]);

  // ============================
  // EFFECTS
  // ============================

  /**
   * Handle external error updates
   */
  useEffect(() => {
    if (error) {
      Logger.warn(COMPONENT_TAG, 'Setting form error from props', {
        errorType: error.type,
        errorMessage: error.message,
      });
      setError('root', error);
    } else {
      Logger.debug(COMPONENT_TAG, 'Clearing form errors');
      clearErrors('root');
    }
  }, [error, clearErrors, setError]);

  // ============================
  // EVENT HANDLERS
  // ============================

  /**
   * Handle password visibility toggle
   */
  const handlePasswordToggle = () => {
    Logger.debug(COMPONENT_TAG, 'Toggling password visibility', {
      currentState: isPasswordShow,
      newState: !isPasswordShow,
    });
    setIsPasswordShow(prev => !prev);
  };

  /**
   * Handle confirm password visibility toggle
   */
  const handleConfirmPasswordToggle = () => {
    Logger.debug(COMPONENT_TAG, 'Toggling confirm password visibility', {
      currentState: isConfirmPasswordShow,
      newState: !isConfirmPasswordShow,
    });
    setIsConfirmPasswordShow(prev => !prev);
  };

  /**
   * Handle form submission
   */
  const handleFormSubmit = (data: RegisterFormData) => {
    Logger.info(COMPONENT_TAG, 'Form submission initiated', {
      hasFirstName: !!data.firstName,
      hasLastName: !!data.lastName,
      gender: data.gender,
      hasEmail: !!data.email,
      hasMobile: !!data.phone.mobile,
      isMobileValid: data.phone.isValidNumber,
      hasPassword: !!data.password,
      hasConfirmPassword: !!data.confirmPassword,
      consent: data.consent,
    });

    onRegisterFormSubmit?.(data);
  };

  /**
   * Handle login button click
   */
  const handleLoginClick = () => {
    Logger.debug(COMPONENT_TAG, 'Login button clicked');
    onLoginButtonClick?.();
  };

  const {t} = useTranslation();

  // ============================
  // RENDER HELPERS
  // ============================

  /**
   * Render success state
   */
  if (isFormSubmitSuccess) {
    Logger.info(
      COMPONENT_TAG,
      'Rendering success state - VerifyBoth component',
    );
    return <VerifyBoth {...verifyDetailsProp} />;
  }

  // ============================
  // RENDER
  // ============================

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Complete Signup</Text>

      {/* First Name Field */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>First Name *</Text>
        <Controller
          control={control}
          name="firstName"
          rules={{
            validate: value => {
              const isValid = validateName(value);
              Logger.debug(COMPONENT_TAG, 'First name validation', {
                value,
                isValid,
              });
              return isValid || t('resource.common.enter_valid_first_name');
            },
          }}
          render={({field: {onChange, value}}) => (
            <Input
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder={t('resource.common.enter_your_first_name')}
              testID="register-first-name-input"
            />
          )}
        />
        {errors.firstName && (
          <Text style={styles.errorText} testID="register-first-name-error">
            {errors.firstName.message}
          </Text>
        )}
      </View>

      {/* Last Name Field */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Last Name *</Text>
        <Controller
          control={control}
          name="lastName"
          rules={{
            validate: value => {
              const isValid = validateName(value);
              Logger.debug(COMPONENT_TAG, 'Last name validation', {
                value,
                isValid,
              });
              return (
                isValid || t('resource.common.please_enter_valid_last_name')
              );
            },
          }}
          render={({field: {onChange, value}}) => (
            <Input
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder={t('resource.common.enter_your_last_name')}
              testID="register-last-name-input"
            />
          )}
        />
        {errors.lastName && (
          <Text style={styles.errorText} testID="register-last-name-error">
            {errors.lastName.message}
          </Text>
        )}
      </View>

      {/* Gender Selection */}
      <View style={styles.genderContainer}>
        {GENDER_OPTIONS.map(option => (
          <Controller
            key={option}
            control={control}
            name="gender"
            render={({field: {value, onChange}}) => (
              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => {
                  Logger.debug(COMPONENT_TAG, 'Gender selection changed', {
                    previousGender: value,
                    newGender: option,
                  });
                  onChange(option);
                }}
                testID={`register-gender-${option}`}>
                <View style={styles.radioCircle}>
                  {value === option && <View style={styles.radioDot} />}
                </View>
                <Text>{option}</Text>
              </TouchableOpacity>
            )}
          />
        ))}
      </View>

      {/* Email Field */}
      {isEmail && (
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Email {isEmailRequired ? '*' : '(optional)'}
          </Text>
          <Controller
            control={control}
            name="email"
            rules={{
              validate: value => {
                const shouldValidate = isEmailRequired || value;
                if (!shouldValidate) {
                  return true;
                }

                const isValid = validateEmailField(value);
                Logger.debug(COMPONENT_TAG, 'Email validation', {
                  value,
                  isRequired: isEmailRequired,
                  isValid,
                });
                return isValid || 'Invalid email';
              },
            }}
            render={({field: {onChange, value}}) => (
              <Input
                containerStyle={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder={t('resource.common.enter_your_email')}
                keyboardType="email-address"
                autoCapitalize="none"
                testID="register-email-input"
              />
            )}
          />
          {errors.email && (
            <Text style={styles.errorText} testID="register-email-error">
              {errors.email.message}
            </Text>
          )}
        </View>
      )}

      {/* Mobile Number Field */}
      {isMobile && (
        <Controller
          name="phone"
          control={control}
          rules={{
            pattern: {
              value: /^\d+$/,
              message: t('resource.common.invalid_mobile_number'),
            },
            validate: value => {
              const shouldValidate = isMobileRequired || value.mobile;
              if (!shouldValidate) {
                return true;
              }

              Logger.debug(COMPONENT_TAG, 'Mobile validation', {
                mobile: value.mobile,
                isRequired: isMobileRequired,
                isValid: value.isValidNumber,
                countryCode: value.countryCode,
              });

              return (
                value.isValidNumber ||
                t('resource.common.invalid_mobile_number')
              );
            },
          }}
          render={({field}) => (
            <MobileInput
              value={field.value.mobile}
              placeholder={t('resource.common.enter_mobile_number')}
              error={errors.phone?.message || ''}
              onChange={val => {
                // strip out any non-digit immediately
                const digitsOnly = val.mobile.replace(/\D/g, '');
                Logger.debug(COMPONENT_TAG, 'Mobile input changed', {
                  mobile: digitsOnly,
                  dialCode: val.dialCode,
                  isValid: val.isValid,
                  countryCode: val.countryCode,
                });
                field.onChange({
                  ...field.value,
                  mobile: digitsOnly,
                  countryCode: val.dialCode,
                  isValidNumber: val.isValid,
                  dialCode: val.countryCode,
                });
              }}
            />
          )}
        />
      )}

      {/* Password Field */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password *</Text>
        <View style={styles.passwordWrapper}>
          <Controller
            control={control}
            name="password"
            rules={{
              validate: value =>
                validatePasswordField(value) ||
                t('resource.common.password_message'),
            }}
            render={({field: {onChange, value}}) => (
              <Input
                secureTextEntry={!isPasswordShow}
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder={t('resource.common.please_enter_your_password')}
                testID="register-password-input"
              />
            )}
          />
          <TouchableOpacity
            style={styles.toggleIcon}
            onPress={handlePasswordToggle}
            testID="register-password-toggle">
            <Text>
              {isPasswordShow ? PASSWORD_ICONS.HIDE : PASSWORD_ICONS.SHOW}
            </Text>
          </TouchableOpacity>
        </View>
        {errors.password && (
          <Text style={styles.errorText} testID="register-password-error">
            {errors.password.message}
          </Text>
        )}
      </View>

      {/* Confirm Password Field */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Confirm Password *</Text>
        <View style={styles.passwordWrapper}>
          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              validate: value => {
                const password = getValues('password');
                const isMatch = value === password;
                Logger.debug(COMPONENT_TAG, 'Confirm password validation', {
                  hasValue: !!value,
                  hasPassword: !!password,
                  isMatch,
                });
                return isMatch || t('resource.auth.password_does_not_match');
              },
            }}
            render={({field: {onChange, value}}) => (
              <Input
                secureTextEntry={!isConfirmPasswordShow}
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder={t('resource.auth.confirm_password')}
                testID="register-confirm-password-input"
              />
            )}
          />
          <TouchableOpacity
            style={styles.toggleIcon}
            onPress={handleConfirmPasswordToggle}
            testID="register-confirm-password-toggle">
            <Text>
              {isConfirmPasswordShow
                ? PASSWORD_ICONS.HIDE
                : PASSWORD_ICONS.SHOW}
            </Text>
          </TouchableOpacity>
        </View>
        {errors.confirmPassword && (
          <Text
            style={styles.errorText}
            testID="register-confirm-password-error">
            {errors.confirmPassword.message}
          </Text>
        )}
      </View>

      {/* Terms and Privacy Consent */}
      <TermPrivacy />

      {/* Root Error Display */}
      {errors.root && (
        <Text style={styles.errorBox} testID="register-root-error">
          {errors.root.message}
        </Text>
      )}

      {/* Submit Button */}
      <Button
        title={t('resource.common.continue_caps')}
        style={styles.button}
        onPress={handleSubmit(handleFormSubmit)}
        testID="register-submit-button"
      />

      {/* Login Toggle Button */}
      <Button
        style={styles.button}
        variant="secondary"
        onPress={handleLoginClick}
        title={loginButtonLabel}
        iconPosition="left"
        icon={<SvgWrapper svgSrc="login_icon" />}
        testID="register-login-button"
      />
    </View>
  );
};

export default RegisterScreen;
