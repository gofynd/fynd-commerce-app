import React from 'react';
import {BaseToast, ErrorToast} from 'react-native-toast-message';

type ToastConfigParams = {
  props: {
    style: {
      backgroundColor: string;
      textColor: string;
    };
  };
};

export const toastConfig = {
  success: (params: ToastConfigParams) => (
    <BaseToast
      {...params}
      style={{
        backgroundColor: params.props?.style?.backgroundColor || 'green',
      }}
      text1Style={{color: params.props?.style?.textColor || 'white'}}
    />
  ),
  error: (params: ToastConfigParams) => {
    return (
      <ErrorToast
        {...params}
        style={{
          backgroundColor: params.props?.style?.backgroundColor || 'red',
        }}
        text1Style={{color: params.props?.style?.textColor || 'white'}}
      />
    );
  },
};
