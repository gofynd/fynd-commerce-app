import React, {  FC } from 'react';
import { WebView } from 'react-native-webview';

// ...
const WebViewScreen:FC = () => {
  return <WebView source={{ uri: 'https://www.gofynd.com/' }} style={{ flex: 1 }} />;
}

export default WebViewScreen;
