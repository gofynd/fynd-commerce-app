import {useState, useMemo, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useNavigate} from '../../../shared/hooks/use-navigate';
import {ROUTES} from '../../../app/constants/route-keys';
import {useApplicationConfig} from '../../../shared/hooks/use-application-config';
import {RootState} from '../../../app/types/use-application-client.type';

interface PlatformConfig {
  desktop_image?: string;
  display?: string;
  forgot_password?: boolean;
  login?: {otp?: boolean; password?: boolean};
  mobile_image?: string;
  register?: boolean;
  subtext?: string;
}

// The return type of the hook
interface UseLoginReturn {
  logo: {
    desktop: {link: string; url?: string; alt: string};
    mobile: {link: string; url?: string; alt: string};
  };
  title?: string;
  subTitle?: string;
  isPassword: boolean;
  isOtp: boolean;
  showLoginToggleButton: boolean;
  isRegisterEnabled?: boolean;
  registerButtonLabel: string;
  onRegisterButtonClick: () => void;
  onSkipButtonClick: () => void;
  isForgotPassword?: boolean;
  loginButtonText: string;
  otpSent: boolean;
  handleLoginModeToggle: () => void;
}

export default function useLogin(): UseLoginReturn {
  const {fpi} = useFpi();
  const {navigate, navigationReset} = useNavigate();
  const {webSiteDomain} = useApplicationConfig();
  const [isPasswordToggle, setIsPasswordToggle] = useState(false);
  const [otpSent, setOtpSent] = useState<boolean>(false);

  const platformData: PlatformConfig | undefined = useSelector(
    fpi?.getters?.PLATFORM_DATA,
  );
  const customValues: RootState['custom'] = useSelector(
    fpi?.getters?.CUSTOM_VALUE,
  );

  useEffect(() => {
    setOtpSent(customValues?.otp_sent || false);
  }, [customValues]);

  // Register navigation handler
  const handleRegisterClick = () => {
    navigate('Register');
  };

  const handleSkipClick = () => {
    navigationReset([ROUTES.HOME, ROUTES.WEB_VIEW], {
      initialUrl: `https://${webSiteDomain}/`,
    });
  };

  // Memoized logo config
  const logo = useMemo(
    () => ({
      desktop: {
        link: '/',
        url: platformData?.desktop_image,
        alt: 'Logo Image Desktop',
      },
      mobile: {
        link: '/',
        url: platformData?.mobile_image || platformData?.desktop_image,
        alt: 'Logo Image Mobile',
      },
    }),
    [platformData],
  );

  // Determine which forms to show
  const showLoginToggleButton = !!(
    platformData?.login?.otp && platformData?.login?.password
  );
  const isPassword = showLoginToggleButton
    ? isPasswordToggle
    : Boolean(platformData?.login?.password);
  const isOtp = showLoginToggleButton
    ? !isPasswordToggle
    : Boolean(platformData?.login?.otp);

  // Toggle login mode
  const handleLoginModeToggle = () => {
    setIsPasswordToggle(prev => !prev);
  };

  return {
    // presentation
    logo,
    title: platformData?.display,
    subTitle: platformData?.subtext,
    loginButtonText: 'LOGIN',
    // which login mode
    isPassword,
    isOtp,
    showLoginToggleButton,
    // register / forgot-password
    isRegisterEnabled: platformData?.register,
    registerButtonLabel: 'GO TO REGISTER',
    onRegisterButtonClick: handleRegisterClick,
    onSkipButtonClick: handleSkipClick,
    isForgotPassword: platformData?.forgot_password,
    handleLoginModeToggle,
    otpSent,
  };
}
