import './src/shared/utils/polyfill';
import './src/locales';
import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';
if (__DEV__) {
  require('./reactron-config');
}

AppRegistry.registerComponent(appName, () => App);
