// src/hooks/useLoginOtp.native.js

import {useState, useRef} from 'react';
import {useAccounts} from '../../../shared/hooks/use-account';
import {CountryCode} from 'react-native-country-picker-modal';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useToast} from '../../../shared/hooks/use-toast';
import {useNavigate} from '../../../shared/hooks/use-navigate';

export type MobileOtp = {
  mobile: string;
  countryCode: CountryCode;
  isValidNumber: boolean;
  dialCode: string;
};

const defaultMobileOtp: MobileOtp = {
  mobile: '',
  countryCode: 'IN',
  isValidNumber: false,
  dialCode: '91',
};

export default function useLoginOtp() {
  const [otpResendTime, setOtpResendTime] = useState<number>(0);
  const [isFormSubmitSuccess, setIsFormSubmitSuccess] =
    useState<boolean>(false);
  const [sendOtpResponse, setSendOtpResponse] = useState<{
    request_id?: string;
    resend_token?: string;
  }>({
    request_id: '',
    resend_token: '',
  });
  const [otpError, setOtpError] = useState<null | string>(null);
  const resendTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [submittedMobile, setSubmittedMobile] = useState<MobileOtp | null>(
    null,
  );
  const {fpi} = useFpi();
  const {showSuccess, showError} = useToast();

  const {navigate} = useNavigate();

  const {sendOtp, signInWithOtp, resendOtp} = useAccounts();
  //   const { countryDetails }                    = useInternational({ fpi });

  const clearTimer = () => {
    if (resendTimerRef.current) {
      clearInterval(resendTimerRef.current);
      resendTimerRef.current = null;
    }
  };

  const startTimer = (seconds: number) => {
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

  const handleLoginWithOtp = (mobileOtp: MobileOtp) => {
    sendOtp({mobile: mobileOtp.mobile, countryCode: mobileOtp.dialCode})
      .then(response => {
        if (response.success) {
          setIsFormSubmitSuccess(true);
          setSendOtpResponse(response);
          startTimer(response.resend_timer);
          setSubmittedMobile(mobileOtp);
          fpi.custom.setValue('otp_sent', true);
          showSuccess('OTP sent successfully');
        } else {
          showError(response?.errors?.[0]?.message || 'Something went wrong');
        }
      })
      .catch(e => {
        setIsFormSubmitSuccess(false);
        setOtpError(e?.errors?.[0]?.message || 'Something went wrong');
        showError(e?.errors?.[0]?.message || 'Something went wrong');
      });
  };

  const handleVerifyOtp = ({mobileOtp}: {mobileOtp: string}) => {
    if (!mobileOtp) {
      return;
    }

    signInWithOtp({
      otp: mobileOtp,
      requestId: sendOtpResponse.request_id || '',
      isRedirection: true,
    })
      .then(res => {
        if (res.user_exists) {
          showSuccess('OTP verified successfully');
          fpi.custom.setValue('otp_sent', false);
          resetOtpState();
        }
      })
      .catch(err => {
        if (err.details?.meta?.is_deleted) {
          // navigate to an AccountLocked screen in your RN stack
          navigate('AccountLocked' as never);
        } else {
          setOtpError(err.message || 'Something went wrong');
          showError(err.message || 'Something went wrong');
        }
      });
  };

  const handleResendOtp = () => {
    clearTimer();
    resendOtp({
      mobile: submittedMobile?.mobile || '',
      countryCode: submittedMobile?.dialCode || '',
      token: sendOtpResponse.resend_token || '',
      action: 'resend',
    })
      .then(res => {
        if (res.success) {
          startTimer(res.resend_timer);
          showSuccess('OTP resent successfully');
        } else {
          showError(res?.errors?.[0]?.message || 'Something went wrong');
        }
      })
      .catch(err => {
        showError(err?.message || 'Something went wrong');
      });
  };

  const resetOtpState = () => {
    clearTimer();
    setSubmittedMobile(defaultMobileOtp);
    setOtpResendTime(0);
    setIsFormSubmitSuccess(false);
    setSendOtpResponse({});
    setOtpError(null);
    fpi.custom.setValue('otp_sent', false);
  };

  return {
    // initial phone-field values
    mobileInfo: defaultMobileOtp,
    // OTP state & handlers
    otpResendTime,
    otpError,
    isFormSubmitSuccess,
    onOtpSubmit: handleVerifyOtp,
    onResendOtpClick: handleResendOtp,
    // trigger sending the OTP
    handleLoginWithOtp,
    submittedMobile,
    resetOtpState,
  };
}
