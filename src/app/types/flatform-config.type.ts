export interface PlatformConfig {
  required_fields: {
    email: {
      is_required: boolean;
      level: string | number;
    };
    mobile: {
      is_required: boolean;
      level: string | number;
    };
  };
  id: string;
  active: boolean;
  created_at: string;
  updated_at: string;
  name: string;
  display: string;
  desktop_image: string;
  mobile_image: string;
  version: number;
  subtext: string;
  skip_captcha: boolean;
  skip_login: boolean;
  forgot_password: boolean;
  register: boolean;
  delete_account_day: number;

  delete_account_consent: {
    consent_text: string;
  };

  delete_account_reasons: DeleteAccountReason[];

  flash_card: {
    background_color: string;
    text: string;
    text_color: string;
  };

  login: {
    otp: boolean;
    password: boolean;
  };

  look_and_feel: {
    background_color: string;
    card_position: string;
  };

  meta: {
    fynd_default: boolean;
  };

  session_config: {
    duration: number;
    type: string;
    is_rolling: boolean;
  };

  social: {
    account_kit: boolean;
    apple: boolean;
    facebook: boolean;
    google: boolean;
  };
}

export interface DeleteAccountReason {
  reason_id: string;
  reason_text: string;
  show_text_area: boolean;
}
