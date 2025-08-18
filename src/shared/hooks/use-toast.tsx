import Toast from 'react-native-toast-message';
import {useCustomTheme} from './use-custom-theme';

export const useToast = () => {
  const {color} = useCustomTheme();

  const showSuccess = (message: string) => {
    Toast.show({
      text1: message,
      type: 'success',
      props: {
        style: {
          backgroundColor: color.successBackground,
          textColor: color.successText,
        },
      },
    });
  };

  const showError = (message: string) => {
    Toast.show({
      text1: message,
      type: 'error',
      props: {
        style: {
          backgroundColor: color.errorBackground,
          textColor: color.errorText,
        },
      },
    });
  };

  return {
    showSuccess,
    showError,
  };
};
