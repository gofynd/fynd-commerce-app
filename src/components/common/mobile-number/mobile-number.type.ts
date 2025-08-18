import {CountryCode} from 'react-native-country-picker-modal';
import {InputProps} from '../../ui/input/input.type';

// ============================
// TYPES
// ============================

/** Mobile input change callback data */
export interface MobileInputChangeData {
  mobile: string;
  dialCode: string;
  isValid: boolean;
  countryCode: CountryCode;
}

export interface MobileInputProps {
  /** Callback triggered when mobile number or country changes */
  onChange?: (data: MobileInputChangeData) => void;
  /** Current mobile number value */
  value?: string;
  /** Error message to display */
  error?: string;
  /** Default country code */
  defaultCountryCode?: CountryCode;
  /** Input placeholder text */
  placeholder?: string;
  /** Blur event handler */
  onBlur?: () => void;
  /** Focus event handler */
  onFocus?: () => void;
  /** Submit editing event handler */
  onSubmitEditing?: () => void;
  /** Auto focus the input on mount */
  autoFocus?: boolean;
  /** Text input props */
  textInputProps?: InputProps;
}
