/**
 * @format
 */
// index.js  (or at the very top of App.js before you import anything else)
global.document = {
    createElement: () => ({
      style: {},
      setAttribute: () => {},
      appendChild: () => {},
    }),
    documentElement: {
      appendChild: () => {},
    },
  };

import { startNetworkLogging } from 'react-native-network-logger';  
import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
startNetworkLogging();

AppRegistry.registerComponent(appName, () => App);
