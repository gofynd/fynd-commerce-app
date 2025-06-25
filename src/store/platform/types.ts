// src/store/platform/types.ts

export interface PlatformConfig {
    id: string;
    active: boolean;
    created_at: string;
    delete_account_consent: DeleteAccountConsent;
    delete_account_day: number;
    delete_account_reasons: DeleteAccountReason[];
    desktop_image: string;
    display: string;
    flash_card: FlashCard;
    forgot_password: boolean;
    login: LoginMethods;
    look_and_feel: LookAndFeel;
    meta: MetaData;
    mobile_image: string;
    name: string;
    register: boolean;
    session_config: SessionConfig;
    skip_captcha: boolean;
    skip_login: boolean;
    social: SocialAuth;
    subtext: string;
    updated_at: string;
    version: number;
  }
  
  // Sub-types below
  
  export interface DeleteAccountConsent {
    consent_text: string;
  }
  
  export interface DeleteAccountReason {
    reason_id: string;
    reason_text: string;
    show_text_area: boolean;
  }
  
  export interface FlashCard {
    background_color: string;
    text: string;
    text_color: string;
  }
  
  export interface LoginMethods {
    otp: boolean;
    password: boolean;
  }
  
  export interface LookAndFeel {
    background_color: string;
    card_position: string;
  }
  
  export interface MetaData {
    fynd_default: string | null;
  }
  
  export interface SessionConfig {
    duration: number;
    type: string;
    is_rolling: boolean;
  }
  
  export interface SocialAuth {
    account_kit: boolean;
    apple: boolean;
    facebook: boolean;
    google: boolean;
  }
  