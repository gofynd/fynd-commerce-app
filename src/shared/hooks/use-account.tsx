import {useRoute} from '@react-navigation/native';
import {
  LOGIN_WITH_EMAIL_AND_PASSWORD,
  LOGIN_WITH_OTP,
  SEND_OTP_ON_MOBILE,
  SEND_RESET_PASSWORD_EMAIL,
  VERIFY_MOBILE_OTP,
  SEND_OTP_ON_EMAIL,
  VERIFY_EMAIL_OTP,
  REGISTER_WITH_FORM,
} from '../../graphql/queries/auth.query';
import {useFpi} from './use-fpi';
import Config from 'react-native-config';
import Logger from '../utils/logger';
import {useNavigate} from './use-navigate';
import {ROUTES} from '../../app/constants/route-keys';
import {useApplicationConfig} from './use-application-config';

// ============================
// CONSTANTS
// ============================

/** Hook identifier for logging */
const HOOK_TAG = 'useAccounts';

/** Default action for OTP resend */
const DEFAULT_OTP_ACTION = 'resend';

// ============================
// TYPES
// ============================

/** Navigation parameters for opening login/register */
interface OpenLoginParams {
  redirect?: boolean;
}

/** Profile update data structure */
interface UpdateProfileData {
  registerToken?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  email?: string;
  phone?: {
    countryCode?: string | number;
    mobile?: string;
  };
}

/** Sign in parameters */
interface SignInParams {
  username: string;
  password: string;
  isRedirection?: boolean;
}

/** Send OTP parameters */
interface SendOtpParams {
  mobile: string;
  countryCode: string | number;
}

/** Resend OTP parameters */
interface ResendOtpParams {
  mobile: string;
  countryCode: string | number;
  token: string;
  action?: string;
}

/** Sign in with OTP parameters */
interface SignInWithOtpParams {
  otp: string;
  requestId: string;
  isRedirection?: boolean;
}

/** Sign up data structure */
interface SignUpData {
  registerToken?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  email?: string;
  password?: string;
  consent?: boolean;
  phone?: {
    countryCode?: string | number;
    mobile?: string;
  };
}

/** Resend verify mobile OTP parameters */
interface ResendVerifyMobileOtpParams {
  mobile: string;
  countryCode: string | number;
  token: string;
}

/** Resend verify email OTP parameters */
interface ResendVerifyEmailOtpParams {
  email: string;
  registerToken?: string;
  token: string;
}

/** Verify mobile OTP parameters */
interface VerifyMobileOtpParams {
  requestId?: string;
  registerToken?: string;
  otp: string;
  isEmailVerified?: boolean;
  isRedirection?: boolean;
}

/** Verify email OTP parameters */
interface VerifyEmailOtpParams {
  otp: string;
  email: string;
  registerToken?: string;
  action?: string;
  isMobileVerified?: boolean;
  isRedirection?: boolean;
}

/** Set password parameters */
interface SetPasswordParams {
  code: string;
  password: string;
}

/** Send reset password email parameters */
interface SendResetPasswordEmailParams {
  email: string;
}

/**
 * Accounts Hook
 *
 * A comprehensive authentication and user management hook that provides:
 * - 🔐 Authentication flows (login, signup, OTP verification)
 * - 📱 Mobile and email OTP management
 * - 🧭 Navigation helpers for auth screens
 * - 👤 Profile management and updates
 * - 🔄 Password reset functionality
 * - 📊 Comprehensive logging for debugging
 * - 🎯 Error handling with detailed context
 * - 🚀 Performance optimizations
 * - 📝 TypeScript support with detailed types
 */
export function useAccounts() {
  // ============================
  // HOOKS & STATE
  // ============================

  const route = useRoute();
  const {fpi} = useFpi();
  const {navigate, navigationReset} = useNavigate();
  const {webSiteDomain} = useApplicationConfig();

  // Global state slices (commented out for now)
  // const userData = useGlobalStore(fpi.getters.USER_DATA) || {};
  // const platformData = useGlobalStore(fpi.getters.PLATFORM_DATA) || {};
  // const isLoggedIn = useGlobalStore(fpi.getters.LOGGED_IN) || false;

  // Temporary mock data
  const userData = {};
  const platformData = {};
  const isLoggedIn = false;

  // ============================
  // NAVIGATION HELPERS
  // ============================

  /**
   * Open login screen with optional redirect
   */
  const openLogin = ({redirect = true}: OpenLoginParams = {}) => {
    Logger.debug(HOOK_TAG, 'Opening login screen', {
      redirect,
      currentRoute: route.name,
    });

    navigationReset(ROUTES.LOGIN, {
      redirectUrl: redirect ? (route.name as string) : undefined,
    });
  };

  /**
   * Open register screen with optional redirect
   */
  const openRegister = ({redirect = true}: OpenLoginParams = {}) => {
    Logger.debug(HOOK_TAG, 'Opening register screen', {
      redirect,
      currentRoute: route.name,
    });

    navigate(ROUTES.REGISTER, {
      redirectUrl: redirect ? route.name : undefined,
    });
  };

  /**
   * Open forgot password screen
   */
  const openForgotPassword = () => {
    Logger.debug(HOOK_TAG, 'Opening forgot password screen');
    navigate(ROUTES.FORGOT_PASSWORD);
  };

  /**
   * Navigate to home page
   */
  const openHomePage = () => {
    Logger.debug(HOOK_TAG, 'Navigating to home page');
    navigationReset([ROUTES.HOME, ROUTES.WEB_VIEW], {
      initialUrl: `https://${webSiteDomain}/`,
    });
  };

  // ============================
  // PROFILE MANAGEMENT
  // ============================

  /**
   * Update user profile
   */
  const updateProfile = (_data: UpdateProfileData) => {
    Logger.warn(HOOK_TAG, 'Profile update not implemented', {
      data: _data,
    });

    // Implementation here
    // const { ... } = _data;
    // const input = { ... };
    // return fpi.executeGQL(UPDATE_PROFILE, input)
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     return res.data.updateProfile;
    //   });
  };

  // ============================
  // AUTHENTICATION FLOWS
  // ============================

  /**
   * Sign out user
   *
   * Note: This functionality is not implemented in the current version.
   * Future implementation should handle logout through FPI client and reset navigation stack.
   */
  const signOut = () => {
    Logger.warn(HOOK_TAG, 'Sign out not implemented');
    return null;
  };

  /**
   * Sign in with email and password
   */
  const signIn = ({username, password, isRedirection = true}: SignInParams) => {
    Logger.info(HOOK_TAG, 'Sign in initiated', {
      username,
      hasPassword: !!password,
      isRedirection,
    });

    return fpi
      .executeGQL(LOGIN_WITH_EMAIL_AND_PASSWORD, {
        passwordLoginRequestSchemaInput: {username, password},
      })
      .then(res => {
        Logger.debug(HOOK_TAG, 'Sign in response received', {
          hasErrors: !!res.errors,
          hasData: !!res.data,
        });

        if (res.errors) {
          Logger.error(HOOK_TAG, 'Sign in failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        if (isRedirection) {
          Logger.debug(HOOK_TAG, 'Redirecting to home after sign in');
          openHomePage();
        }

        Logger.info(HOOK_TAG, 'Sign in successful');
        return res.data.loginWithEmailAndPassword;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Sign in error', {
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        throw error;
      });
  };

  /**
   * Send OTP to mobile number
   */
  const sendOtp = async ({mobile, countryCode}: SendOtpParams) => {
    Logger.info(HOOK_TAG, 'Sending OTP', {
      mobile,
      countryCode,
      platform: Config.APPLICATION_ID,
    });

    try {
      const sendOtpResponse = await fpi
        .executeGQL(LOGIN_WITH_OTP, {
          platform: Config.APPLICATION_ID,
          sendOtpRequestSchemaInput: {
            android_hash: '',
            captcha_code: '',
            country_code: countryCode,
            mobile: mobile,
          },
        })
        .then(res => {
          Logger.debug(HOOK_TAG, 'Send OTP response received', {
            hasErrors: !!res.errors,
            hasData: !!res.data,
          });

          if (res.errors) {
            Logger.error(HOOK_TAG, 'Send OTP failed', {
              error: res.errors[0],
            });
            throw res.errors[0];
          }

          Logger.info(HOOK_TAG, 'OTP sent successfully');
          return res.data.loginWithOTP;
        });

      return sendOtpResponse;
    } catch (error) {
      Logger.error(HOOK_TAG, 'Send OTP error', {
        error: error instanceof Error ? error.message : 'Unknown error',
        mobile,
        countryCode,
      });
      throw error;
    }
  };

  /**
   * Resend OTP to mobile number
   */
  const resendOtp = ({
    mobile,
    countryCode,
    token,
    action = DEFAULT_OTP_ACTION,
  }: ResendOtpParams) => {
    Logger.info(HOOK_TAG, 'Resending OTP', {
      mobile,
      countryCode,
      action,
      hasToken: !!token,
    });

    return fpi
      .executeGQL(SEND_OTP_ON_MOBILE, {
        platform: Config.APPLICATION_ID,
        sendMobileOtpRequestSchemaInput: {
          mobile,
          country_code: countryCode,
          token,
          action,
        },
      })
      .then(res => {
        Logger.debug(HOOK_TAG, 'Resend OTP response received', {
          hasErrors: !!res.errors,
          hasData: !!res.data,
        });

        if (res.errors) {
          Logger.error(HOOK_TAG, 'Resend OTP failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        Logger.info(HOOK_TAG, 'OTP resent successfully');
        return res.data.sendOTPOnMobile;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Resend OTP error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          mobile,
          countryCode,
        });
        throw error;
      });
  };

  /**
   * Sign in with OTP
   */
  const signInWithOtp = ({
    otp,
    requestId,
    isRedirection = true,
  }: SignInWithOtpParams) => {
    Logger.info(HOOK_TAG, 'Sign in with OTP initiated', {
      hasOtp: !!otp,
      requestId,
      isRedirection,
    });

    return fpi
      .executeGQL(VERIFY_MOBILE_OTP, {
        platform: Config.APPLICATION_ID,
        verifyOtpRequestSchemaInput: {otp, request_id: requestId},
      })
      .then(res => {
        Logger.debug(HOOK_TAG, 'Sign in with OTP response received', {
          hasErrors: !!res.errors,
          hasData: !!res.data,
          userExists: res.data?.verifyMobileOTP?.user_exists,
        });

        if (res.errors) {
          Logger.error(HOOK_TAG, 'Sign in with OTP failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        const {user_exists: userExists} = res.data.verifyMobileOTP;

        // Handle navigation based on user existence
        if (!userExists && isRedirection) {
          Logger.debug(HOOK_TAG, 'New user, redirecting to home');
          navigationReset([ROUTES.HOME, ROUTES.WEB_VIEW], {
            initialUrl: `https://${webSiteDomain}/`,
          });
        } else if (isRedirection) {
          Logger.debug(HOOK_TAG, 'Existing user, redirecting to home');
          navigationReset([ROUTES.HOME, ROUTES.WEB_VIEW], {
            initialUrl: `https://${webSiteDomain}/`,
          });
        }

        Logger.info(HOOK_TAG, 'Sign in with OTP successful', {
          userExists,
        });
        return res.data.verifyMobileOTP;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Sign in with OTP error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          requestId,
        });
        throw error;
      });
  };

  /**
   * Sign up with form data
   */
  const signUp = (data: SignUpData): Promise<any> => {
    const platformId = Config.APPLICATION_ID;
    const {
      registerToken,
      firstName,
      lastName,
      gender,
      email,
      consent,
      phone: {countryCode, mobile} = {},
      password,
    } = data;

    Logger.info(HOOK_TAG, 'Sign up initiated', {
      hasFirstName: !!firstName,
      hasLastName: !!lastName,
      gender,
      hasEmail: !!email,
      hasMobile: !!mobile,
      hasPassword: !!password,
      consent,
      platformId,
    });

    // Build the registration input object
    const formRegisterRequestSchemaInput: any = {
      gender,
      first_name: firstName,
      last_name: lastName,
      password,
      consent,
      register_token: registerToken,
    };

    // Add optional fields
    if (email) {
      formRegisterRequestSchemaInput.email = email;
    }
    if (countryCode != null && mobile) {
      formRegisterRequestSchemaInput.phone = {
        country_code: countryCode,
        mobile,
      };
    }

    const payload = {
      platform: platformId,
      formRegisterRequestSchemaInput,
    };

    Logger.debug(HOOK_TAG, 'Sign up payload prepared', {
      payloadKeys: Object.keys(payload),
      inputKeys: Object.keys(formRegisterRequestSchemaInput),
    });

    return fpi
      .executeGQL(REGISTER_WITH_FORM, payload)
      .then(res => {
        Logger.debug(HOOK_TAG, 'Sign up response received', {
          hasErrors: !!res.errors,
          hasData: !!res.data,
        });

        if (res.errors) {
          Logger.error(HOOK_TAG, 'Sign up failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        Logger.info(HOOK_TAG, 'Sign up successful');
        return res.data.registerWithForm;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Sign up error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          hasEmail: !!email,
          hasMobile: !!mobile,
        });
        throw error;
      });
  };

  /**
   * Set password
   *
   * Note: This functionality is not implemented in the current version.
   * Future implementation should handle password setting through FPI client.
   */
  const setPassword = (_params: SetPasswordParams) => {
    Logger.warn(HOOK_TAG, 'Set password not implemented', {
      params: _params,
    });
  };

  /**
   * Send reset password email
   */
  const sendResetPasswordEmail = (params: SendResetPasswordEmailParams) => {
    const platformId = Config.APPLICATION_ID;
    const {email} = params;

    Logger.info(HOOK_TAG, 'Sending reset password email', {
      email,
      platformId,
    });

    const payload = {
      platform: platformId,
      sendResetPasswordEmailRequestSchemaInput: {
        email,
      },
    };

    return fpi
      .executeGQL(SEND_RESET_PASSWORD_EMAIL, payload)
      .then(res => {
        Logger.debug(HOOK_TAG, 'Reset password email response received', {
          hasErrors: !!res?.errors,
          hasData: !!res?.data,
        });

        if (res?.errors) {
          Logger.error(HOOK_TAG, 'Reset password email failed', {
            error: res?.errors?.[0],
          });
          throw res?.errors?.[0];
        }

        Logger.info(HOOK_TAG, 'Reset password email sent successfully');
        return res?.data?.sendResetPasswordEmail;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Reset password email error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          email,
        });
        throw error;
      });
  };

  // ============================
  // OTP VERIFICATION FLOWS
  // ============================

  /**
   * Resend verify mobile OTP
   */
  const resendVerifyMobileOtp = ({
    mobile,
    countryCode,
    token,
  }: ResendVerifyMobileOtpParams) => {
    const platformId = Config.APPLICATION_ID;

    Logger.info(HOOK_TAG, 'Resending verify mobile OTP', {
      mobile,
      countryCode,
      hasToken: !!token,
      platformId,
    });

    const payload = {
      platform: platformId,
      sendMobileOtpRequestSchemaInput: {
        mobile,
        country_code: countryCode,
        token,
        action: DEFAULT_OTP_ACTION,
      },
    };

    return fpi
      .executeGQL(SEND_OTP_ON_MOBILE, payload)
      .then(res => {
        Logger.debug(HOOK_TAG, 'Resend verify mobile OTP response received', {
          hasErrors: !!res?.errors,
          hasData: !!res?.data,
        });

        if (res?.errors) {
          Logger.error(HOOK_TAG, 'Resend verify mobile OTP failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        Logger.info(HOOK_TAG, 'Verify mobile OTP resent successfully');
        return res.data.sendOTPOnMobile;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Resend verify mobile OTP error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          mobile,
          countryCode,
        });
        throw error;
      });
  };

  /**
   * Resend verify email OTP
   */
  const resendVerifyEmailOtp = ({
    email,
    registerToken,
    token,
  }: ResendVerifyEmailOtpParams) => {
    const platformId = Config.APPLICATION_ID;

    Logger.info(HOOK_TAG, 'Resending verify email OTP', {
      email,
      hasRegisterToken: !!registerToken,
      hasToken: !!token,
      platformId,
    });

    const payload = {
      platform: platformId,
      sendEmailOtpRequestSchemaInput: {
        email,
        register_token: registerToken,
        token,
        action: DEFAULT_OTP_ACTION,
      },
    };

    return fpi
      .executeGQL(SEND_OTP_ON_EMAIL, payload)
      .then(res => {
        Logger.debug(HOOK_TAG, 'Resend verify email OTP response received', {
          hasErrors: !!res?.errors,
          hasData: !!res?.data,
        });

        if (res?.errors) {
          Logger.error(HOOK_TAG, 'Resend verify email OTP failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        Logger.info(HOOK_TAG, 'Verify email OTP resent successfully');
        return res.data.sendOTPOnEmail;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Resend verify email OTP error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          email,
        });
        throw error;
      });
  };

  /**
   * Verify mobile OTP
   */
  const verifyMobileOtp = ({
    requestId = '',
    registerToken = '',
    otp,
    isRedirection,
  }: VerifyMobileOtpParams) => {
    const platformId = Config.APPLICATION_ID;

    Logger.info(HOOK_TAG, 'Verifying mobile OTP', {
      hasRequestId: !!requestId,
      hasRegisterToken: !!registerToken,
      hasOtp: !!otp,
      isRedirection,
      platformId,
    });

    const payload = {
      platform: platformId,
      verifyOtpRequestSchemaInput: {
        otp,
        register_token: registerToken,
        request_id: requestId,
      },
    };

    return fpi
      .executeGQL(VERIFY_MOBILE_OTP, payload)
      .then(res => {
        Logger.debug(HOOK_TAG, 'Verify mobile OTP response received', {
          hasErrors: !!res?.errors,
          hasData: !!res?.data,
          userExists: res.data?.verifyMobileOTP?.user_exists,
          hasVerifyEmailLink: !!res.data?.verifyMobileOTP?.verify_email_link,
        });

        if (res?.errors) {
          Logger.error(HOOK_TAG, 'Verify mobile OTP failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        const {user_exists: userExists, verify_email_link: verifyEmailLink} =
          res.data.verifyMobileOTP || {};

        // Handle navigation based on verification result
        if (userExists) {
          if (verifyEmailLink) {
            Logger.debug(HOOK_TAG, 'User exists with email verification link');
            // TODO: Implement email verification link handling
            // if (isRedirection) {
            //   const queryParams = isRunningOnClient() ? new URLSearchParams(location.search) : null;
            //   queryParams?.set('email', email);
            //   navigate?.(
            //     '/auth/verify-email-link' + (queryParams?.toString() ? `?${queryParams.toString()}` : ''),
            //   );
            // }
          } else if (isRedirection) {
            Logger.debug(
              HOOK_TAG,
              'User exists, redirect handling not implemented in current version',
            );
            // Note: Redirect handling is not implemented in the current version
            // Future implementation should handle redirect URLs and navigation
          }
        }

        Logger.info(HOOK_TAG, 'Mobile OTP verification successful', {
          userExists,
          hasVerifyEmailLink: !!verifyEmailLink,
        });
        return res.data.verifyMobileOTP;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Verify mobile OTP error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          requestId,
          registerToken,
        });
        throw error;
      });
  };

  /**
   * Verify email OTP
   */
  const verifyEmailOtp = ({
    otp,
    email,
    registerToken,
    action,
    isRedirection,
  }: VerifyEmailOtpParams) => {
    const platformId = Config.APPLICATION_ID;

    Logger.info(HOOK_TAG, 'Verifying email OTP', {
      email,
      hasRegisterToken: !!registerToken,
      action,
      isRedirection,
      platformId,
    });

    const payload = {
      platform: platformId,
      verifyEmailOtpRequestSchemaInput: {
        register_token: registerToken,
        otp,
        email,
        action,
      },
    };

    return fpi
      .executeGQL(VERIFY_EMAIL_OTP, payload)
      .then(res => {
        Logger.debug(HOOK_TAG, 'Verify email OTP response received', {
          hasErrors: !!res?.errors,
          hasData: !!res?.data,
          userExists: res.data?.verifyEmailOTP?.user_exists,
        });

        if (res?.errors) {
          Logger.error(HOOK_TAG, 'Verify email OTP failed', {
            error: res.errors[0],
          });
          throw res.errors[0];
        }

        const {user_exists: userExists} = res.data.verifyEmailOTP || {};

        // Handle navigation based on verification result
        if (!userExists && isRedirection) {
          Logger.debug(
            HOOK_TAG,
            'New user after email verification, edit profile navigation not implemented in current version',
          );
          // Note: Edit profile navigation is not implemented in the current version
          // Future implementation should handle navigation to edit profile page
        } else if (isRedirection) {
          Logger.debug(
            HOOK_TAG,
            'Existing user after email verification, redirect handling not implemented in current version',
          );
          // Note: Redirect handling is not implemented in the current version
          // Future implementation should handle redirect URLs and navigation
        }

        Logger.info(HOOK_TAG, 'Email OTP verification successful', {
          userExists,
        });
        return res.data.verifyEmailOTP;
      })
      .catch(error => {
        Logger.error(HOOK_TAG, 'Verify email OTP error', {
          error: error instanceof Error ? error.message : 'Unknown error',
          email,
          registerToken,
        });
        throw error;
      });
  };

  // ============================
  // RETURN
  // ============================

  return {
    // State
    userData,
    platformData,
    isLoggedIn,

    // Navigation
    openLogin,
    openRegister,
    openForgotPassword,
    openHomePage,

    // Profile
    updateProfile,

    // Authentication
    signOut,
    signIn,
    sendOtp,
    resendOtp,
    signInWithOtp,
    signUp,
    setPassword,
    sendResetPasswordEmail,

    // OTP Verification
    resendVerifyMobileOtp,
    resendVerifyEmailOtp,
    verifyMobileOtp,
    verifyEmailOtp,
  };
}
