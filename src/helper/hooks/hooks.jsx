// src/helper/hooks.hooks.js

import { useState } from 'react';
import { useSelector } from 'react-redux';      // <-- the right place
import { useNavigation, useRoute, CommonActions } from '@react-navigation/native';
// import { useSnackbar } from './useSnackbar';       // your RN snackbar hook
import {
  LOGIN_WITH_OTP,
  UPDATE_PROFILE,
  REGISTER_WITH_FORM,
  VERIFY_MOBILE_OTP,
  SEND_OTP_ON_MOBILE,
  VERIFY_EMAIL_OTP,
  SEND_OTP_ON_EMAIL,
  SEND_RESET_PASSWORD_EMAIL,
  LOGIN_WITH_EMAIL_AND_PASSWORD,
  LOGOUT,
  FORGOT_PASSWORD,
} from '../../queries/authQuery.js';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from 'react-i18next';
export const useGlobalStore = useSelector;
export const useGlobalTranslation = useTranslation;


export function useAccounts() {
  const navigation = useNavigation();
  const route      = useRoute();
//   const { showSnackbar } = useSnackbar();

  // local state
  const [facebookUser, setFacebookUser] = useState(null);

  // global state slices
  // const userData     = useGlobalStore(fpi.getters.USER_DATA)       || {};
  // const platformData = useGlobalStore(fpi.getters.PLATFORM_DATA)  || {};
  // const isLoggedIn   = useGlobalStore(fpi.getters.LOGGED_IN)      || false;
  const userData     = {};
  const platformData =  {};
  const isLoggedIn   = false;

  // helper to grab your applicationID (you need to attach it to fpi)
  const appId = '66f2843627ac78218945a0ac';

  //
  // Navigation helpers
  //

  const openLogin = ({ redirect = true } = {}) => {
    navigation.navigate('Login', {
      redirectUrl: redirect ? route.name : undefined,
    });
  };

  const openRegister = ({ redirect = true } = {}) => {
    navigation.navigate('Register', {
      redirectUrl: redirect ? route.name : undefined,
    });
  };

  const openForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const openHomePage = () => {
    // if you passed redirectUrl in params:
    const redirectUrl = route.params?.redirectUrl;
    if (redirectUrl) {
      navigation.dispatch(
        CommonActions.reset({ index: 0, routes: [{ name: redirectUrl }] })
      );
    } else {
      navigation.dispatch(
        CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] })
      );
    }
  };

  //
  // Profile
  //

  const updateProfile = data => {
    const {
      registerToken,
      firstName,
      lastName,
      gender,
      email,
      phone: { countryCode, mobile } = {},
    } = data;

    const input = {
      platform: appId,
      editProfileRequestSchemaInput: {
        first_name: firstName,
        last_name:  lastName,
        gender,
        ...(registerToken && { register_token: registerToken }),
        ...(email         && { email }),
        ...(countryCode && mobile && {
          mobile: {
            country_code: countryCode.toString(),
            phone:        mobile,
          }
        }),
      },
    };

    // return fpi.executeGQL(UPDATE_PROFILE, input)
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     return res.data.updateProfile;
    //   });
  };

  //
  // Auth flows
  //

  const signOut = () => null;
    // fpi.executeGQL(LOGOUT).then(res => {
    //   if (res.errors) throw res.errors[0];
    //   // on success, reset nav stack to Home or Login
    //   navigation.dispatch(
    //     CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] })
    //   );
    //   return res.data.user.logout;
    // });

  const signIn = ({ username, password, isRedirection = true }) => {
    // return fpi
    //   .executeGQL(
    //     LOGIN_WITH_EMAIL_AND_PASSWORD,
    //     {
    //       passwordLoginRequestSchemaInput: { username, password },
    //     }
    //   )
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     if (isRedirection) openHomePage();
    //     return res.data.loginWithEmailAndPassword;
    //   });
  };

  const sendOtp = ({ mobile, countryCode }) => {
    // return fpi
    //   .executeGQL(SEND_OTP_ON_MOBILE, {
    //     platform: appId,
    //     sendMobileOtpRequestSchemaInput: { mobile, country_code: countryCode },
    //   })
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     return res.data.sendOTPOnMobile;
    //   });
  };

  const resendOtp = ({ mobile, countryCode, token, action = 'resend' }) => {
    // return fpi
    //   .executeGQL(SEND_OTP_ON_MOBILE, {
    //     platform: appId,
    //     sendMobileOtpRequestSchemaInput: { mobile, country_code: countryCode, token, action },
    //   })
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     return res.data.sendOTPOnMobile;
    //   });
  };

  const signInWithOtp = ({ otp, requestId, isRedirection = true }) => {
    // return fpi
    //   .executeGQL(VERIFY_MOBILE_OTP, {
    //     platform: appId,
    //     verifyOtpRequestSchemaInput: { otp, request_id: requestId },
    //   })
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     // if new user, send them to EditProfile
    //     if (!res.data.verifyMobileOTP.user_exists && isRedirection) {
    //       navigation.navigate('EditProfile');
    //     } else if (isRedirection) {
    //       openHomePage();
    //     }
    //     return res.data.verifyMobileOTP;
    //   });
  };

  const signUp = data => {
    const {
      registerToken,
      firstName,
      lastName,
      gender,
      email,
      password,
      consent,
      phone: { countryCode, mobile } = {},
    } = data;

    const input = {
      platform: appId,
      formRegisterRequestSchemaInput: {
        first_name:    firstName,
        last_name:     lastName,
        gender,
        password,
        consent,
        register_token: registerToken,
        ...(email && { email }),
        ...(countryCode && mobile && {
          phone: { country_code: countryCode, mobile }
        }),
      },
    };

    // return fpi.executeGQL(REGISTER_WITH_FORM, input)
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     return res.data.registerWithForm;
    //   });
  };

  const setPassword = ({ code, password }) => {
    // return fpi
    //   .executeGQL(FORGOT_PASSWORD, {
    //     forgotPasswordRequestSchemaInput: { code, password },
    //   })
    //   .then(res => {
    //     if (res.errors) throw res.errors[0];
    //     navigation.navigate('Login');
    //     return res.data.forgotPassword;
    //   });
  };

  const sendResetPasswordEmail = ({ email }) => {
    // return fpi
    //   .executeGQL(SEND_RESET_PASSWORD_EMAIL, {
    //     platform: appId,
    //     sendResetPasswordEmailRequestSchemaInput: { email },
    //   })
    //   .then(res => {
    //     if (res.errors) {
    //     //   showSnackbar('Failed to send reset link', 'error');
    //       throw res.errors[0];
    //     }
    //     if (res.data.sendResetPasswordEmail.status === 'success') {
    //     //   showSnackbar('Reset link sent!', 'success');
    //     }
    //     return res.data.sendResetPasswordEmail;
    //   });
  };

  // (You can add more functions here as needed: verifyEmailOtp, facebookLogin, etc.)

  return {
    userData,
    platformData,
    isLoggedIn,

    openLogin,
    openRegister,
    openForgotPassword,
    openHomePage,

    updateProfile,
    signOut,
    signIn,
    sendOtp,
    resendOtp,
    signInWithOtp,
    signUp,
    setPassword,
    sendResetPasswordEmail,

    // additional slots for 2FA / email OTP flows...
  };
}
