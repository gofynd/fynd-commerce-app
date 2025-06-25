// src/hooks/useLoginOtp.native.js

import { useState, useRef, useEffect } from 'react';
import { useAccounts } from '../../../helper/hooks';
// import { useInternational } from '../../helper/hooks/hooks';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function useLoginOtp({ isLoginToggle }) {
  const [submittedMobile, setSubmittedMobile]     = useState('');
  const [otpResendTime, setOtpResendTime]         = useState(0);
  const [isFormSubmitSuccess, setIsFormSubmitSuccess] = useState(false);
  const [sendOtpResponse, setSendOtpResponse]     = useState({});
  const [otpError, setOtpError]                   = useState(null);
  const resendTimerRef                             = useRef(null);

  const navigation = useNavigation();
  const route      = useRoute();

  const { sendOtp, signInWithOtp, resendOtp } = useAccounts();
//   const { countryDetails }                    = useInternational({ fpi });

  const clearTimer = () => {
    if (resendTimerRef.current) {
      clearInterval(resendTimerRef.current);
      resendTimerRef.current = null;
    }
  };

  const startTimer = (seconds) => {
    let remaining = seconds;
    setOtpResendTime(remaining);

    resendTimerRef.current = setInterval(() => {
      remaining -= 1;
      setOtpResendTime(remaining);
      if (remaining <= 0) {
        clearTimer();
      }
    }, 1000);
  };

  const handleLoginWithOtp = ({ phone }) => {
    sendOtp({ mobile: phone.mobile, countryCode: phone.countryCode })
      .then(response => {
        if (response.success) {
          setIsFormSubmitSuccess(true);
          setSendOtpResponse(response);
          setSubmittedMobile(`+${response.country_code} ${response.mobile}`);
          startTimer(response.resend_timer);
        }
      })
      .catch(() => {
        setIsFormSubmitSuccess(false);
      });
  };

  const handleVerifyOtp = ({ mobileOtp }) => {
    if (!mobileOtp) return;

    signInWithOtp({
      otp: mobileOtp,
      requestId: sendOtpResponse.request_id,
      isRedirection: true
    })
      .catch(err => {
        if (err.details?.meta?.is_deleted) {
          // navigate to an AccountLocked screen in your RN stack
          navigation.replace('AccountLocked', route.params);
        } else {
          setOtpError({ message: err.message || 'Something went wrong' });
        }
      });
  };

  const handleResendOtp = ({ phone }) => {
    clearTimer();
    resendOtp({
      mobile: phone.mobile,
      countryCode: phone.countryCode,
      token: sendOtpResponse.resend_token,
      action: 'resend'
    }).then(res => {
      if (res.success) {
        startTimer(res.resend_timer);
      }
    });
  };

  useEffect(() => {
    // reset whenever user toggles between OTP/password
    clearTimer();
    setSubmittedMobile('');
    setOtpResendTime(0);
    setIsFormSubmitSuccess(false);
    setSendOtpResponse({});
    setOtpError(null);
  }, [isLoginToggle]);

  return {
    // initial phone-field values
    mobileInfo: {
      countryCode:  '91',
      mobile: '',
      isValidNumber: false
    },
    // OTP state & handlers
    submittedMobile,
    otpResendTime,
    otpError,
    isFormSubmitSuccess,
    onOtpSubmit: handleVerifyOtp,
    onResendOtpClick: handleResendOtp,
    // trigger sending the OTP
    handleLoginWithOtp
  };
}
