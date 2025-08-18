import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {CompositeScreenProps} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/types/root-router.type';
import {StackParamList} from '../../navigation/types/stack-router.type';

export type WebViewScreenProps = CompositeScreenProps<
  NativeStackScreenProps<StackParamList, 'WebView'>,
  NativeStackScreenProps<RootStackParamList, 'Home'>
>;
