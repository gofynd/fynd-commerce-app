import {useState, useMemo, useEffect, useRef} from 'react';
import {useAccounts} from '../../../shared/hooks/use-account';

export interface VerifyBothData {
  request_id?: string;
  register_token?: string;
  resend_timer?: number;
  mobile?: string;
  country_code?: string;
  resend_token?: string;
  email?: string;
  resend_email_token?: string;
  verify_mobile_otp?: boolean;
  verify_email_otp?: boolean;
}

export interface VerifyDetailsProps {
  isShowMobileOtp: boolean;
  isShowEmailOtp: boolean;
  submittedMobile: string;
  mobileOtpResendTime: number;
  mobileFormError: {message: string} | null;
  submittedEmail: string;
  emailOtpResendTime: number;
  emailFormError: {message: string} | null;

  onVerifyMobileSubmit: (data: {otp: string}) => void;
  onResendMobileOtpClick: () => void;
  onVerifyEmailSubmit: (data: {otp: string}) => void;
  onResendEmailOtpClick: () => void;
}

export interface UseVerifyDetailsArgs {
  verifyBothData: VerifyBothData | null;
}

export function useVerifyDetails({
  verifyBothData,
}: UseVerifyDetailsArgs): VerifyDetailsProps {
  // Mobile‐OTP state
  const [mobileFormError, setMobileFormError] = useState<{
    message: string;
  } | null>(null);
  const [isValidMobileOtp, setIsValidMobileOtp] = useState(false);
  const [mobileOtpResendTime, setMobileOtpResendTime] = useState(0);
  const mobileTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Email‐OTP state
  const [emailFormError, setEmailFormError] = useState<{
    message: string;
  } | null>(null);
  const [isValidEmailOtp, setIsValidEmailOtp] = useState(false);
  const [emailOtpResendTime, setEmailOtpResendTime] = useState(0);
  const emailTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // From your useAccounts hook
  const {
    verifyMobileOtp,
    resendVerifyMobileOtp,
    verifyEmailOtp,
    resendVerifyEmailOtp,
  } = useAccounts();

  // Should we show the mobile / email OTP UI?
  const isShowMobileOtp = useMemo(() => {
    return !!verifyBothData?.verify_mobile_otp && !isValidMobileOtp;
  }, [verifyBothData, isValidMobileOtp]);

  const isShowEmailOtp = useMemo(() => {
    return !!verifyBothData?.verify_email_otp && !isValidEmailOtp;
  }, [verifyBothData, isValidEmailOtp]);

  // Kick off a countdown timer of `seconds` for mobile OTP
  const startMobileTimer = (seconds: number) => {
    if (mobileTimerRef.current) {
      clearInterval(mobileTimerRef.current);
    }
    setMobileOtpResendTime(seconds);
    mobileTimerRef.current = setInterval(() => {
      setMobileOtpResendTime(prev => {
        if (prev <= 1) {
          if (mobileTimerRef.current) {
            clearInterval(mobileTimerRef.current);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // …and for email OTP
  const startEmailTimer = (seconds: number) => {
    if (emailTimerRef.current) {
      clearInterval(emailTimerRef.current);
    }
    setEmailOtpResendTime(seconds);
    emailTimerRef.current = setInterval(() => {
      setEmailOtpResendTime(prev => {
        if (prev <= 1) {
          if (emailTimerRef.current) {
            clearInterval(emailTimerRef.current);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // When `verifyBothData` arrives, seed both timers:
  useEffect(() => {
    if (verifyBothData) {
      startMobileTimer(verifyBothData.resend_timer ?? 30);
      startEmailTimer(90);
    }
    return () => {
      if (mobileTimerRef.current) {
        clearInterval(mobileTimerRef.current);
      }
      if (emailTimerRef.current) {
        clearInterval(emailTimerRef.current);
      }
    };
  }, [verifyBothData]);

  //
  // Handlers
  //

  const onVerifyMobileSubmit = ({otp}: {otp: string}) => {
    if (!otp || !verifyBothData) {
      return;
    }
    setMobileFormError(null);

    verifyMobileOtp({
      requestId: verifyBothData.request_id!,
      registerToken: verifyBothData.register_token!,
      otp,
      isEmailVerified: false,
      isRedirection: true,
    })
      .then(() => {
        setIsValidMobileOtp(true);
      })
      .catch((err: Error) => {
        setIsValidMobileOtp(false);
        setMobileFormError({message: err?.message ?? 'Something went wrong'});
      });
  };

  const onResendMobileOtpClick = () => {
    if (!verifyBothData) {
      return;
    }

    resendVerifyMobileOtp({
      mobile: verifyBothData.mobile!,
      countryCode: verifyBothData.country_code!,
      token: verifyBothData.resend_token!,
    })
      .then(res => {
        const next = res?.resend_timer ?? 30;
        setMobileFormError(null);
        startMobileTimer(next);
      })
      .catch((err: Error) => {
        setIsValidMobileOtp(false);
        setMobileFormError({message: err?.message ?? 'Something went wrong'});
      });
  };

  const onVerifyEmailSubmit = ({otp}: {otp: string}) => {
    if (!otp || !verifyBothData) {
      return;
    }
    setEmailFormError(null);

    verifyEmailOtp({
      otp,
      email: verifyBothData.email!,
      registerToken: verifyBothData.register_token!,
      action: 'register',
      isRedirection: true,
    })
      .then(() => {
        setIsValidEmailOtp(true);
      })
      .catch((err: Error) => {
        setIsValidEmailOtp(false);
        setEmailFormError({message: err?.message ?? 'Something went wrong'});
      });
  };

  const onResendEmailOtpClick = () => {
    if (!verifyBothData) {
      return;
    }

    resendVerifyEmailOtp({
      email: verifyBothData.email!,
      registerToken: verifyBothData.register_token!,
      token: verifyBothData.resend_email_token!,
    })
      .then(() => {
        setEmailFormError(null);
        startEmailTimer(90);
      })
      .catch((err: Error) => {
        setIsValidEmailOtp(false);
        setEmailFormError({message: err?.message ?? 'Something went wrong'});
      });
  };

  //
  // Done!
  //
  return {
    isShowMobileOtp,
    isShowEmailOtp,
    submittedMobile: verifyBothData?.mobile ?? '',
    mobileOtpResendTime,
    mobileFormError,
    submittedEmail: verifyBothData?.email ?? '',
    emailOtpResendTime,
    emailFormError,

    onVerifyMobileSubmit,
    onResendMobileOtpClick,
    onVerifyEmailSubmit,
    onResendEmailOtpClick,
  };
}
