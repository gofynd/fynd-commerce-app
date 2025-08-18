declare module 'react-native-config' {
  export interface NativeConfig {
    APPLICATION_ID: string;
    APPLICATION_TOKEN: string;
    DOMAIN: string;
  }

  export const Config: NativeConfig;
  export default Config;
}

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
