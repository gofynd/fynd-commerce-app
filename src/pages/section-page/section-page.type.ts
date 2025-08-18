import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types/root-router.type';
import {CompositeScreenProps} from '@react-navigation/native';
import {StackParamList} from '../../navigation/types/stack-router.type';

export type SectionPageScreenProps = CompositeScreenProps<
  NativeStackScreenProps<StackParamList, 'SectionPage'>,
  NativeStackScreenProps<RootStackParamList, 'Home'>
>;
