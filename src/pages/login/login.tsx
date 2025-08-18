// src/pages/LoginPage.js
import React from 'react';
import AuthContainer from '../../components/layout/auth-container';
import LoginRenderer from './components/login-renderer/login-renderer';
import {Container} from '../../components/ui';
import {LoginScreenProps} from './login.type';
import {useBackHandler} from '../../shared/hooks/use-back-handler';

export default function LoginPage({}: LoginScreenProps) {
  useBackHandler();
  return (
    <Container keyBoardAvoid scrollEnable>
      <AuthContainer>
        <LoginRenderer />
      </AuthContainer>
    </Container>
  );
}
