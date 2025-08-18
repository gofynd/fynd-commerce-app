import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {useFpi} from './use-fpi';
import {PlatformConfig} from 'fdk-store/lib/types/graphql';

// The return type of the hook
interface UseGetLogoReturn {
  logo: {
    desktop: {link: string; url?: string; alt: string};
    mobile: {link: string; url?: string; alt: string};
  };
  bannerAlignment: string;
}

export default function useGetLogo(): UseGetLogoReturn {
  const {fpi} = useFpi();

  const platformData: PlatformConfig | undefined = useSelector(
    fpi?.getters?.PLATFORM_DATA,
  );

  // Memoized logo config
  const logo = useMemo(
    () => ({
      desktop: {
        link: '/',
        url: platformData?.desktop_image ?? '',
        alt: 'Logo Image Desktop',
      },
      mobile: {
        link: '/',
        url: (platformData?.mobile_image || platformData?.desktop_image) ?? '',
        alt: 'Logo Image Mobile',
      },
    }),
    [platformData],
  );

  return {
    logo,
    // Banner alignment from platform data with fallback to left_banner
    bannerAlignment: platformData?.display || 'left_banner',
  };
}
