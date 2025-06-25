const PLATFORM_CONFIG_QUERY = `
  query platformConfig($name: String) {
    platformConfig(name: $name) {
      id
      active
      created_at
      delete_account_consent {
        consent_text
      }
      delete_account_day
      delete_account_reasons {
        reason_id
        reason_text
        show_text_area
      }
      desktop_image
      display
      flash_card {
        background_color
        text
        text_color
      }
      forgot_password
      login {
        otp
        password
      }
      look_and_feel {
        background_color
        card_position
      }
      meta {
        fynd_default
      }
      mobile_image
      name
      register
      session_config {
        duration
        type
        is_rolling
      }
      skip_captcha
      skip_login
      social {
        account_kit
        apple
        facebook
        google
      }
      subtext
      updated_at
      version
    }
  }
`;

export { PLATFORM_CONFIG_QUERY };
