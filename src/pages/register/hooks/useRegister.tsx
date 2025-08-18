// src/hooks/useRegister.ts
import {useState} from 'react';
import {useRoute, RouteProp} from '@react-navigation/native';
import {useAccounts} from '../../../shared/hooks/use-account';
import {useVerifyDetails} from './useVerifyDetails';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useSelector} from 'react-redux';
import {PlatformConfig} from '../../../app/types/flatform-config.type';

type RootStackParamList = {
  Register: undefined;
  // ...other routes if you have them
};

type Level = 'hard' | 'soft' | undefined;

interface UseRregisterReturn {
  mobileInfo: {
    countryCode: string;
    mobile: string;
    isValidNumber: boolean;
  };
  isFormSubmitSuccess: boolean;
  isEmail: boolean | undefined;
  emailLevel: Level;
  isMobile: boolean | undefined;
  mobileLevel: Level;
  error: {type: string; message: string} | null;
  loginButtonLabel: string;
  verifyDetailsProp: any;
  onLoginButtonClick: () => void;
  onRegisterFormSubmit: (formData: Record<string, any>) => void;
}

export default function useRegister(): UseRregisterReturn {
  const route = useRoute<RouteProp<RootStackParamList, 'Register'>>();
  const {fpi} = useFpi();
  const platformData: PlatformConfig = useSelector(fpi?.getters?.PLATFORM_DATA);
  const [isFormSubmitSuccess, setIsFormSubmitSuccess] = useState(false);
  const [error, setError] = useState<{type: string; message: string} | null>(
    null,
  );
  const [verifyBothData, setVerifyBothData] = useState<any>(null);

  // pull in your account helpers from useAccounts
  const {signUp, openLogin} = useAccounts();

  // pass the data into your verify‐details hook
  const verifyDetailsProp = useVerifyDetails({verifyBothData});

  // required‐fields flags & levels
  const isEmail = true;
  const emailLevel = sanitizeLevel(platformData?.required_fields?.email?.level);
  const isMobile = true;
  const mobileLevel = sanitizeLevel(
    platformData?.required_fields?.mobile?.level,
  );

  const handleLoginClick = () => {
    // only if we're on the Register screen
    if (route.name === 'Register') {
      openLogin({redirect: false});
    }
  };

  const handleFormSubmit = async (formData: Record<string, any>) => {
    const user = {...formData, registerToken: ''};
    signUp(user)
      .then(res => {
        setVerifyBothData(res);
        if (res.verify_mobile_otp || res.verify_email_otp) {
          setIsFormSubmitSuccess(true);
        } else {
          openLogin();
        }
      })
      .catch(err => {
        setError({
          type: 'error', // or whatever fits your app
          message: err?.message || 'Something went wrong',
        });
      });
  };

  function sanitizeLevel(val: string | number | undefined): Level {
    if (val === 'hard' || val === 'soft') {
      return val;
    }
    return undefined;
  }
  return {
    isFormSubmitSuccess,
    isEmail,
    emailLevel,
    isMobile,
    mobileLevel,
    mobileInfo: {
      countryCode: '91',
      mobile: '',
      isValidNumber: false,
    },
    error,
    loginButtonLabel: 'GO TO LOGIN',
    verifyDetailsProp,
    onLoginButtonClick: handleLoginClick,
    onRegisterFormSubmit: handleFormSubmit,
  };
}
