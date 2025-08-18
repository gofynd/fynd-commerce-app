import React from 'react';
import AuthContainer from '../../components/layout/auth-container';
import Register from './components/register';
import {Container} from '../../components/ui';
import {RegisterScreenProps} from './register.type';

export default function RegisterPage({}: RegisterScreenProps) {
  return (
    <Container scrollEnable keyBoardAvoid>
      <AuthContainer bannerAlignment="left_banner">
        <Register />
      </AuthContainer>
    </Container>
  );
}
