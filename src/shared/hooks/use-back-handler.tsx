import {useEffect, useRef} from 'react';
import {BackHandler} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useWebView} from './use-web-view';
import Toast from 'react-native-toast-message';

export function useBackHandler() {
  const navigation = useNavigation();
  const {canGoBackInWebView, goBackInWebView} = useWebView();

  const exitAppRef = useRef(false);

  useEffect(() => {
    const backAction = () => {
      if (!navigation.canGoBack() && !canGoBackInWebView()) {
        if (exitAppRef.current) {
          BackHandler.exitApp();
        } else {
          exitAppRef.current = true;
          Toast.show({
            text1: 'Press back again to exit',
            type: 'info',
            position: 'bottom',
            visibilityTime: 1000,
            autoHide: true,
          });
          setTimeout(() => {
            exitAppRef.current = false;
          }, 2000);
          return true;
        }
      }
      if (canGoBackInWebView() || navigation.canGoBack()) {
        goBackInWebView();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [canGoBackInWebView, goBackInWebView, navigation]);
}
