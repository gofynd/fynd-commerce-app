// MobileNumber.js
import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import { PhoneNumberUtil } from 'google-libphonenumber';

export default function MobileNumber({
  mobile = '',
  countryCode: initialDial = '91',
  countryIso:  initialIso  = 'IN',
  disable      = false,
  isShowLabel  = true,
  isRequired   = 'required',   // "required" | "optional"
  allowDropdown= true,
  isFocused    = false,
  placeholder  = '',
  label        = '',
  error,                       // { message: string }
  onChange,                    // ({ mobile, countryCode, isValidNumber })=>void
  containerStyle,
  labelStyle,
  inputContainerStyle,
  textContainerStyle,
  textInputStyle,
  flagButtonStyle,
  codeTextStyle,
  dropdownStyle,
  ...rest
}) {
  const phoneInput = useRef(null);
  const phoneUtil  = PhoneNumberUtil.getInstance();

  // we'll drive these from props + callbacks
  const [iso, setIso]             = useState(initialIso.toUpperCase());
  const [dialCode, setDialCode]   = useState(initialDial);

  // focus management
  useEffect(() => {
    if (isFocused && phoneInput.current) {
      phoneInput.current.focus();
    }
  }, [isFocused]);

  // validation helper
  const isPhoneValid = (number, country) => {
    try {
      const parsed = phoneUtil.parseAndKeepRawInput(number, country);
      return phoneUtil.isValidNumber(parsed);
    } catch {
      return false;
    }
  };

  const onFormattedTextChange = (formatted) => {
    if (!formatted || typeof formatted !== 'string') return;
  
    const currentDial = phoneInput.current?.getCallingCode() || dialCode;
    const raw = formatted.replace(new RegExp(`^\\+${currentDial}`), '');
    const valid = isPhoneValid(formatted, iso);
  
    setDialCode(currentDial);
    onChange?.({ mobile: raw, countryCode: currentDial, isValidNumber: valid });
  };

  // called when the user picks a new country from the flag dropdown
  const onCountryChange = (country) => {
    // country.callingCode is an array, e.g. ['91']
    const newDial = country.callingCode[0];
    setIso(country.cca2);
    setDialCode(newDial);

    const rawFormatted = phoneInput.current?.getNumberAfterPossiblyEliminatingZero();
    const formatted = typeof rawFormatted === 'string' ? rawFormatted : '';
    
    const valid = isPhoneValid(formatted, country.cca2);
    onChange?.({
      mobile: formatted.replace(`+${newDial}`, ''),
      countryCode: newDial,
      isValidNumber: valid
    });
    
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {isShowLabel && (
        <Text style={[styles.label, error && styles.errorLabel, labelStyle]}>
          {label || 'Mobile'}
          {isRequired === 'optional'
            ? ' (optional)'
            : <Text style={styles.asterisk}> *</Text>}
        </Text>
      )}

      <PhoneInput
        ref={phoneInput}
        defaultValue={mobile}
        defaultCode={iso}
        layout="second" // ✅ flag + code inline
        onChangeFormattedText={onFormattedTextChange}
        onChangeCountry={onCountryChange}
        withShadow={false}
        textInputProps={{
          placeholder,
          keyboardType: Platform.OS === 'ios' ? 'number-pad' : 'numeric',
        }}
        containerStyle={{
          borderWidth: 1,
          borderColor: '#D4D1D1',
          borderRadius: 4,
          backgroundColor: '#fff',
          height: 48,
        }}
        textContainerStyle={{
          backgroundColor: 'transparent',
          paddingVertical: 0,
        }}
        textInputStyle={{
          fontSize: 14,
          color: '#3C3131',
        }}
        codeTextStyle={{ fontSize: 14 }}
        flagButtonStyle={{ marginLeft: 8 }}
      />

      {error && (
        <Text style={styles.errorMessage}>
          {error.message}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginVertical: 8,
  },
  label: {
    fontSize:     14,
    color:        '#3C3131',
    marginBottom: 4,
  },
  asterisk: {
    color: '#B24141',
  },
  errorLabel: {
    color: '#B24141',
  },

  inputContainer: {
    width:           '100%',
    height:          48,
    borderWidth:     1,
    borderRadius:    4,
    borderColor:     '#D4D1D1',
    backgroundColor: '#F8F8F8',
  },
  errorInputContainer: {
    borderColor: '#B24141',
  },

  textContainer: {
    backgroundColor: 'transparent',
    paddingVertical: Platform.select({ ios: 8, android: 0 }),
  },

  textInput: {
    fontSize: 14,
    color:    '#3C3131',
    height:   48,
  },
  errorTextInput: {
    color: '#B24141',
  },

  codeText: {
    fontSize: 14,
    color:    '#3C3131',
  },

  flagButton: {
    marginLeft: 8,
  },

  errorMessage: {
    marginTop: 4,
    color:     '#B24141',
    fontSize:  12,
  },
});
