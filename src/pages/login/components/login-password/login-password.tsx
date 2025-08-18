import React, {useState} from 'react';
import {View} from 'react-native';
import {useForm, Controller, SubmitHandler} from 'react-hook-form';
import {Button, Input} from '../../../../components/ui';
import MobileInput from '../../../../components/common/mobile-number/mobile-number';
import {
  checkIfNumber,
  validatePasswordField,
} from '../../../../shared/utils/validate';
import useLoginPassword from '../../hooks/use-login-password';
import {CountryCode} from 'react-native-country-picker-modal';
import {useTranslation} from 'react-i18next';
import {getLoginPasswordStyle} from './login-passoword.style';
import {useThemedStyles} from '../../../../shared/hooks/use-themed-styles';

type MobileIdentifier = {
  mobile: string;
  countryCode: CountryCode;
  isValid: boolean;
  dialCode: string;
  email?: string;
};

type Identifier = MobileIdentifier | string;

type FormValues = {
  identifier: Identifier;
  password: string;
};

const isIdentifierObject = (value: Identifier): value is MobileIdentifier =>
  typeof value === 'object';

const LoginPassword: React.FC = () => {
  const {handleLoginWithPassword, onForgotPasswordClick, showForgotPassword} =
    useLoginPassword();

  const styles = useThemedStyles(getLoginPasswordStyle);

  const {
    control,
    handleSubmit,
    setValue,
    trigger,
    formState: {
      errors: {identifier: identifierError},
    },
  } = useForm<FormValues>({
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const [inputType, setInputType] = useState<'mobile' | 'email'>('email');
  const {t} = useTranslation();

  const onInputChange = (
    value:
      | {
          mobile: string;
          countryCode: string;
          isValid: boolean;
          dialCode: string;
        }
      | string,
  ) => {
    let newIdentifier = '';
    if (inputType === 'mobile' && typeof value === 'object') {
      newIdentifier = value?.mobile;
    } else if (inputType === 'email' && typeof value === 'string') {
      newIdentifier = value;
    }

    const isNumber = checkIfNumber(newIdentifier);

    if (isNumber && inputType !== 'mobile') {
      setInputType('mobile');
      setValue('identifier', {
        mobile: newIdentifier || '',
        countryCode: 'IN',
        isValid: false,
        dialCode: '91',
        email: '',
      });
    } else if (!isNumber && inputType !== 'email') {
      setInputType('email');
      setValue('identifier', newIdentifier || '');
    } else {
      setValue('identifier', value as Identifier);
    }
    if (identifierError) {
      trigger('identifier');
    }
  };

  const onSubmit: SubmitHandler<FormValues> = data => {
    handleLoginWithPassword({
      username:
        inputType === 'mobile' && isIdentifierObject(data.identifier)
          ? data.identifier.dialCode + data.identifier?.mobile
          : data.identifier?.toString(),
      password: data.password,
    });
  };

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="identifier"
        defaultValue={{
          mobile: '',
          countryCode: 'IN',
          isValid: false,
          dialCode: '91',
          email: '',
        }}
        rules={{
          required: 'Email or mobile is required',
          validate: value => {
            return inputType === 'mobile'
              ? (isIdentifierObject(value) && value.isValid) ||
                  t('resource.common.enter_valid_mobile_number')
              : (typeof value === 'string' &&
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) ||
                  t('resource.common.enter_a_valid_email');
          },
        }}
        render={({field: {value}, fieldState: {error}}) => (
          <>
            {inputType === 'mobile' ? (
              <MobileInput
                value={isIdentifierObject(value) ? value?.mobile : ''}
                defaultCountryCode={
                  (isIdentifierObject(value)
                    ? value?.countryCode
                    : 'IN') as CountryCode
                }
                onChange={val => onInputChange(val)}
                placeholder={t('resource.common.enter_mobile_number')}
                error={error?.message}
                autoFocus={true}
              />
            ) : (
              <Input
                value={value?.toString()}
                onChangeText={onInputChange}
                placeholder={t('resource.auth.login.email_or_phone')}
                keyboardType="email-address"
                autoCapitalize="none"
                containerStyle={styles.input}
                autoFocus={true}
                errorMsg={error?.message}
              />
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={{
          validate: value =>
            validatePasswordField(value) ||
            t('resource.common.password_message'),
        }}
        render={({field: {onChange, value}, fieldState: {error}}) => (
          <Input
            value={value}
            onChangeText={onChange}
            placeholder={t('resource.auth.login.password')}
            containerStyle={{
              ...styles.input,
              ...(error?.message ? styles.marginBottom : {}),
            }}
            secureTextEntry
            errorMsg={error?.message}
          />
        )}
      />

      {showForgotPassword ? (
        <Button
          variant="tertiary"
          style={styles.forgotPassword}
          textContainerStyle={styles.forgotPasswordTextContainer}
          title={t('resource.auth.login.forgot_password')}
          onPress={onForgotPasswordClick}
        />
      ) : null}
      <Button
        style={styles.button}
        title={t('resource.auth.login.login_caps')}
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  );
};

export default LoginPassword;
