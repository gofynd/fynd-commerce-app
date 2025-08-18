import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ROUTES} from '../../app/constants/route-keys';
import SectionPage from '../../pages/section-page';
import WebViewScreen from '../../pages/web-view-screen/web-view-screen';
import {StackParamList} from '../types/stack-router.type';
import {useBackHandler} from '../../shared/hooks/use-back-handler';

const Stack = createNativeStackNavigator<StackParamList>();

function StackNavigator() {
  useBackHandler();
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={ROUTES.WEB_VIEW} component={WebViewScreen} />
      <Stack.Screen name={ROUTES.SECTION_PAGE} component={SectionPage} />
    </Stack.Navigator>
  );
}

export default StackNavigator;
