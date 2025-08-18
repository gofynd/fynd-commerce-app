import {useSelector} from 'react-redux';
import {useFpi} from './use-fpi';
import {AppDetails} from '../../app/types/application-config.type';

export const useApplicationConfig = () => {
  const {fpi} = useFpi();
  const applicationConfig: {application: AppDetails} = useSelector(
    fpi.getters.CONFIGURATION,
  );

  return {
    webSiteDomain: applicationConfig?.application?.domains?.find(
      domain => domain.is_primary,
    )?.name,
    logo: applicationConfig?.application?.mobile_logo?.secure_url
      ? applicationConfig.application.mobile_logo.secure_url.replace(
          'original',
          'resize-h:165',
        )
      : undefined,
  };
};
