import {useContext} from 'react';
import {WebViewContext} from '../providers/web-view-provider';

export const useWebView = () => {
  const context = useContext(WebViewContext);
  return {...context};
};
