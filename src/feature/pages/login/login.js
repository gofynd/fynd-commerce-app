// src/pages/LoginPage.js
import React from 'react';
import Login from '../../../pages/login/login';
import useLogin from './useLogin';
import AuthContainer from '../../../page-layouts/auth/auth-container/auth-container';      
export default function LoginPage() {
  const loginProps = useLogin(); // <-- handles platformConfig fetching inside
  console.log("props",loginProps);

  return (
    <AuthContainer
      bannerImage={loginProps.logo.desktop.url}
      bannerAlignment="center"
    >
      <Login {...loginProps} />
    </AuthContainer>
  );
}

