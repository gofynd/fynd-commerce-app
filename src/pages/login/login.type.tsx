import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types/root-router.type';

export type LoginScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Login'
>;
