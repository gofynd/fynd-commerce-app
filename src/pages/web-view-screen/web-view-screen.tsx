import React, {useCallback, useEffect, useState} from 'react';
import {useFpi} from '../../shared/hooks/use-fpi';
import {useSelector} from 'react-redux';
import {
  addUserDataInWebStore,
  listenToLogoutEvent,
} from '../../helper/web-view-scripts';
import WebComponent from '../../components/common/web-component/web-component';
import {StyleSheet} from 'react-native';
import {useWebView} from '../../shared/hooks/use-web-view';
import {useNavigation} from '@react-navigation/native';
import Container from '../../components/ui/contianer/container';
import HomeLayout from '../../components/layout/home-layout/home-layout';
import Header from '../../components/layout/header/header';
import {RootState} from '../../app/types/use-application-client.type';
import {WebViewScreenProps} from './web-view-screen.type';

export default function WebViewScreen({
  route: {params, key: routeKey},
}: WebViewScreenProps) {
  const [injectJS, setInjectJS] = useState<string[]>(['']);
  const {setIsFocused, setCurrentWebViewRef} = useWebView();
  const navigation = useNavigation();
  const {fpi} = useFpi();
  const userData: RootState['auth']['user_data'] = useSelector(
    fpi.getters.USER_DATA,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const updateInjectJs = useCallback(() => {
    if (!userData) {
      return;
    }
    let scripts = [];
    if (userData?.user?.user_id) {
      scripts.push(addUserDataInWebStore(userData));
    }
    scripts.push(listenToLogoutEvent());
    setInjectJS(scripts);
  }, [userData]);

  useEffect(() => {
    updateInjectJs();
  }, [updateInjectJs]);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setIsFocused(true);
      setCurrentWebViewRef(routeKey);
    });
    return unsubscribe;
  }, [navigation, setIsFocused, routeKey, setCurrentWebViewRef]);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setIsFocused(false);
      setCurrentWebViewRef('');
    });
    return unsubscribe;
  }, [navigation, setIsFocused, setCurrentWebViewRef]);

  const headerComponent = useCallback(() => {
    return (
      <Header
        onMenuPress={() => {
          setIsMenuOpen(prev => !prev);
        }}
      />
    );
  }, []);

  const contentComponent = useCallback(() => {
    return (
      <WebComponent
        injectJs={injectJS}
        initialUrl={params?.initialUrl}
        loadCookies
        routeKey={routeKey}
      />
    );
  }, [params, injectJS, routeKey]);

  return (
    <Container keyBoardAvoid style={styles.container}>
      <HomeLayout
        headerComponent={headerComponent}
        contentComponent={contentComponent}
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
