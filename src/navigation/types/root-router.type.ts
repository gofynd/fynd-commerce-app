import {NavigatorScreenParams} from '@react-navigation/native';
import {ROUTES} from '../../app/constants/route-keys';
import {StackParamList} from './stack-router.type';

// Navigation stack type
export type RootStackParamList = {
  [ROUTES.LOGIN]: undefined;
  [ROUTES.HOME]: NavigatorScreenParams<StackParamList>;
  [ROUTES.FORGOT_PASSWORD]: undefined;
  [ROUTES.REGISTER]: undefined;
};
