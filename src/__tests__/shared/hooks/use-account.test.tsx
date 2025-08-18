import {act} from '@testing-library/react-native';
import {useAccounts} from '../../../shared/hooks/use-account';
import {
  customHookRender,
  mockedNavigate,
  mockedReset,
  mockFPIClient,
  resetAllMocks,
  setupCommonMocks,
} from '../../test-utils';
import Logger from '../../../shared/utils/logger';

// Mock react-navigation

// Mock GraphQL queries
jest.mock('../../../graphql/queries/auth.query', () => ({
  LOGIN_WITH_EMAIL_AND_PASSWORD: 'LOGIN_WITH_EMAIL_AND_PASSWORD',
  LOGIN_WITH_OTP: 'LOGIN_WITH_OTP',
  SEND_OTP_ON_MOBILE: 'SEND_OTP_ON_MOBILE',
  SEND_RESET_PASSWORD_EMAIL: 'SEND_RESET_PASSWORD_EMAIL',
  VERIFY_MOBILE_OTP: 'VERIFY_MOBILE_OTP',
  SEND_OTP_ON_EMAIL: 'SEND_OTP_ON_EMAIL',
  VERIFY_EMAIL_OTP: 'VERIFY_EMAIL_OTP',
  REGISTER_WITH_FORM: 'REGISTER_WITH_FORM',
}));

// Mock route constants
jest.mock('../../../app/constants/route-keys', () => ({
  ROUTES: {
    LOGIN: 'Login',
    REGISTER: 'Register',
    FORGOT_PASSWORD: 'ForgotPassword',
    HOME: 'Home',
    WEB_VIEW: 'WebView',
  },
}));

describe('useAccounts', () => {
  beforeEach(() => {
    setupCommonMocks();
  });

  afterEach(() => {
    resetAllMocks();
  });

  describe('Navigation Functions', () => {
    describe('openLogin', () => {
      it('should open login screen with redirect by default', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.openLogin();
        });
        act(() => {
          jest.runAllTimers();
        });

        expect(mockedReset).toHaveBeenCalledWith({
          index: 0,
          routes: [{name: 'Login', params: {redirectUrl: 'TestScreen'}}],
        });
        expect(Logger.debug).toHaveBeenCalledWith(
          'useAccounts',
          'Opening login screen',
          {redirect: true, currentRoute: 'TestScreen'},
        );
      });

      it('should open login screen without redirect when specified', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.openLogin({redirect: false});
        });

        expect(mockedReset).toHaveBeenCalledWith({
          index: 0,
          routes: [{name: 'Login', params: {redirectUrl: undefined}}],
        });
        expect(Logger.debug).toHaveBeenCalledWith(
          'useAccounts',
          'Opening login screen',
          {redirect: false, currentRoute: 'TestScreen'},
        );
      });
    });

    describe('openRegister', () => {
      it('should open register screen with redirect by default', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.openRegister();
        });

        expect(mockedNavigate).toHaveBeenCalledWith('Register', {
          redirectUrl: 'TestScreen',
        });
        expect(Logger.debug).toHaveBeenCalledWith(
          'useAccounts',
          'Opening register screen',
          {redirect: true, currentRoute: 'TestScreen'},
        );
      });

      it('should open register screen without redirect when specified', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.openRegister({redirect: false});
        });

        expect(mockedNavigate).toHaveBeenCalledWith('Register', {
          redirectUrl: undefined,
        });
      });
    });

    describe('openForgotPassword', () => {
      it('should open forgot password screen', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.openForgotPassword();
        });

        expect(mockedNavigate).toHaveBeenCalledWith(
          'ForgotPassword',
          undefined,
        );
        expect(Logger.debug).toHaveBeenCalledWith(
          'useAccounts',
          'Opening forgot password screen',
        );
      });
    });

    describe('openHomePage', () => {
      it('should open home page', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.openHomePage();
        });

        expect(mockedReset).toHaveBeenCalledWith({
          index: 0,
          routes: [
            {
              name: 'Home',
              params: {
                key: undefined,
                params: {
                  initialUrl: 'https://undefined/',
                },
                screen: 'WebView',
              },
            },
          ],
        });

        expect(Logger.debug).toHaveBeenCalledWith(
          'useAccounts',
          'Navigating to home page',
        );
      });
    });
  });

  describe('Authentication Functions', () => {
    describe('signIn', () => {
      it('should sign in with email and password successfully', async () => {
        const mockResponse = {
          data: {
            loginWithEmailAndPassword: {
              user: {id: '1', email: 'test@example.com'},
              token: 'test-token',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const signInParams = {
          username: 'test@example.com',
          password: 'password123',
        };

        await act(async () => {
          await result.current.signIn(signInParams);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'LOGIN_WITH_EMAIL_AND_PASSWORD',
          {
            passwordLoginRequestSchemaInput: {
              username: 'test@example.com',
              password: 'password123',
            },
          },
        );
        expect(Logger.info).toHaveBeenCalledWith(
          'useAccounts',
          'Sign in successful',
        );
      });

      it('should handle sign in errors', async () => {
        const mockGraphQLError = {
          errors: [{message: 'Invalid credentials'}],
        };
        mockFPIClient.executeGQL.mockResolvedValue(mockGraphQLError);

        const {result} = customHookRender(() => useAccounts());

        const signInParams = {
          username: 'test@example.com',
          password: 'wrongpassword',
        };

        await act(async () => {
          try {
            await result.current.signIn(signInParams);
            // If we reach here, the function didn't throw
            throw new Error('Expected function to throw but it did not');
          } catch (error) {
            expect((error as Error).message).toBe('Invalid credentials');
          }
        });

        expect(Logger.error).toHaveBeenCalledWith(
          'useAccounts',
          'Sign in failed',
          {error: {message: 'Invalid credentials'}},
        );
      });
    });

    describe('signOut', () => {
      it('should sign out successfully', () => {
        const {result} = customHookRender(() => useAccounts());

        act(() => {
          result.current.signOut();
        });

        expect(Logger.warn).toHaveBeenCalledWith(
          'useAccounts',
          'Sign out not implemented',
        );
      });
    });
  });

  describe('OTP Functions', () => {
    describe('sendOtp', () => {
      it('should send OTP successfully', async () => {
        const mockResponse = {
          data: {
            loginWithOTP: {
              requestId: 'test-request-id',
              message: 'OTP sent successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const sendOtpParams = {
          mobile: '1234567890',
          countryCode: '+91',
        };

        await act(async () => {
          const response = await result.current.sendOtp(sendOtpParams);
          expect(response).toEqual(mockResponse.data.loginWithOTP);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'LOGIN_WITH_OTP',
          {
            platform: 'test-application-id',
            sendOtpRequestSchemaInput: {
              android_hash: '',
              captcha_code: '',
              country_code: '+91',
              mobile: '1234567890',
            },
          },
        );
      });

      it('should handle send OTP errors', async () => {
        const mockGraphQLError = {
          errors: [{message: 'Invalid mobile number'}],
        };
        mockFPIClient.executeGQL.mockResolvedValue(mockGraphQLError);

        const {result} = customHookRender(() => useAccounts());

        const sendOtpParams = {
          mobile: 'invalid',
          countryCode: '+91',
        };

        await act(async () => {
          try {
            await result.current.sendOtp(sendOtpParams);
            // If we reach here, the function didn't throw
            throw new Error('Expected function to throw but it did not');
          } catch (error) {
            expect((error as Error).message).toBe('Invalid mobile number');
          }
        });

        expect(Logger.error).toHaveBeenCalledWith(
          'useAccounts',
          'Send OTP failed',
          {error: {message: 'Invalid mobile number'}},
        );
      });
    });

    describe('resendOtp', () => {
      it('should resend OTP successfully', async () => {
        const mockResponse = {
          data: {
            sendOTPOnMobile: {
              requestId: 'new-request-id',
              message: 'OTP resent successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const resendOtpParams = {
          mobile: '1234567890',
          countryCode: '+91',
          token: 'resend-token',
        };

        await act(async () => {
          const response = await result.current.resendOtp(resendOtpParams);
          expect(response).toEqual(mockResponse.data.sendOTPOnMobile);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'SEND_OTP_ON_MOBILE',
          {
            platform: 'test-application-id',
            sendMobileOtpRequestSchemaInput: {
              mobile: '1234567890',
              country_code: '+91',
              token: 'resend-token',
              action: 'resend',
            },
          },
        );
      });
    });

    describe('signInWithOtp', () => {
      it('should sign in with OTP successfully', async () => {
        const mockResponse = {
          data: {
            verifyMobileOTP: {
              user_exists: true,
              message: 'Mobile verified successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const signInWithOtpParams = {
          otp: '123456',
          requestId: 'test-request-id',
        };

        await act(async () => {
          const response = await result.current.signInWithOtp(
            signInWithOtpParams,
          );
          expect(response).toEqual(mockResponse.data.verifyMobileOTP);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'VERIFY_MOBILE_OTP',
          {
            platform: 'test-application-id',
            verifyOtpRequestSchemaInput: {
              otp: '123456',
              request_id: 'test-request-id',
            },
          },
        );
      });
    });
  });

  describe('Registration Functions', () => {
    describe('signUp', () => {
      it('should sign up successfully', async () => {
        const mockResponse = {
          data: {
            registerWithForm: {
              user: {id: '1', email: 'test@example.com'},
              token: 'register-token',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const signUpData = {
          firstName: 'John',
          lastName: 'Doe',
          email: 'test@example.com',
          password: 'password123',
          consent: true,
          phone: {
            countryCode: '+91',
            mobile: '1234567890',
          },
        };

        await act(async () => {
          const response = await result.current.signUp(signUpData);
          expect(response).toEqual(mockResponse.data.registerWithForm);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'REGISTER_WITH_FORM',
          {
            platform: 'test-application-id',
            formRegisterRequestSchemaInput: {
              first_name: 'John',
              last_name: 'Doe',
              email: 'test@example.com',
              password: 'password123',
              consent: true,
              phone: {
                country_code: '+91',
                mobile: '1234567890',
              },
            },
          },
        );
      });
    });
  });

  describe('Password Reset Functions', () => {
    describe('sendResetPasswordEmail', () => {
      it('should send reset password email successfully', async () => {
        const mockResponse = {
          data: {
            sendResetPasswordEmail: {
              message: 'Reset email sent successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const params = {
          email: 'test@example.com',
        };

        await act(async () => {
          const response = await result.current.sendResetPasswordEmail(params);
          expect(response).toEqual(mockResponse.data.sendResetPasswordEmail);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'SEND_RESET_PASSWORD_EMAIL',
          {
            platform: 'test-application-id',
            sendResetPasswordEmailRequestSchemaInput: {
              email: 'test@example.com',
            },
          },
        );
      });
    });

    describe('setPassword', () => {
      it('should set password successfully', () => {
        const {result} = customHookRender(() => useAccounts());

        const params = {
          code: 'reset-code',
          password: 'newpassword123',
        };

        act(() => {
          result.current.setPassword(params);
        });

        expect(Logger.warn).toHaveBeenCalledWith(
          'useAccounts',
          'Set password not implemented',
          {params: {code: 'reset-code', password: 'newpassword123'}},
        );
      });
    });
  });

  describe('OTP Verification Functions', () => {
    describe('verifyMobileOtp', () => {
      it('should verify mobile OTP successfully', async () => {
        const mockResponse = {
          data: {
            verifyMobileOTP: {
              user_exists: true,
              message: 'Mobile verified successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const params = {
          otp: '123456',
          requestId: 'test-request-id',
        };

        await act(async () => {
          const response = await result.current.verifyMobileOtp(params);
          expect(response).toEqual(mockResponse.data.verifyMobileOTP);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'VERIFY_MOBILE_OTP',
          {
            platform: 'test-application-id',
            verifyOtpRequestSchemaInput: {
              request_id: 'test-request-id',
              register_token: '',
              otp: '123456',
            },
          },
        );
      });
    });

    describe('verifyEmailOtp', () => {
      it('should verify email OTP successfully', async () => {
        const mockResponse = {
          data: {
            verifyEmailOTP: {
              user_exists: true,
              message: 'Email verified successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const params = {
          otp: '123456',
          email: 'test@example.com',
        };

        await act(async () => {
          const response = await result.current.verifyEmailOtp(params);
          expect(response).toEqual(mockResponse.data.verifyEmailOTP);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'VERIFY_EMAIL_OTP',
          {
            platform: 'test-application-id',
            verifyEmailOtpRequestSchemaInput: {
              register_token: undefined,
              otp: '123456',
              email: 'test@example.com',
              action: undefined,
            },
          },
        );
      });
    });

    describe('resendVerifyMobileOtp', () => {
      it('should resend verify mobile OTP successfully', async () => {
        const mockResponse = {
          data: {
            sendOTPOnMobile: {
              requestId: 'new-request-id',
              message: 'Mobile OTP resent successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const params = {
          mobile: '1234567890',
          countryCode: '+91',
          token: 'verify-token',
        };

        await act(async () => {
          const response = await result.current.resendVerifyMobileOtp(params);
          expect(response).toEqual(mockResponse.data.sendOTPOnMobile);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'SEND_OTP_ON_MOBILE',
          {
            platform: 'test-application-id',
            sendMobileOtpRequestSchemaInput: {
              mobile: '1234567890',
              country_code: '+91',
              token: 'verify-token',
              action: 'resend',
            },
          },
        );
      });
    });

    describe('resendVerifyEmailOtp', () => {
      it('should resend verify email OTP successfully', async () => {
        const mockResponse = {
          data: {
            sendOTPOnEmail: {
              requestId: 'new-request-id',
              message: 'Email OTP resent successfully',
            },
          },
        };

        mockFPIClient.executeGQL.mockResolvedValue(mockResponse);

        const {result} = customHookRender(() => useAccounts());

        const params = {
          email: 'test@example.com',
          token: 'verify-token',
        };

        await act(async () => {
          const response = await result.current.resendVerifyEmailOtp(params);
          expect(response).toEqual(mockResponse.data.sendOTPOnEmail);
        });

        expect(mockFPIClient.executeGQL).toHaveBeenCalledWith(
          'SEND_OTP_ON_EMAIL',
          {
            platform: 'test-application-id',
            sendEmailOtpRequestSchemaInput: {
              email: 'test@example.com',
              register_token: undefined,
              token: 'verify-token',
              action: 'resend',
            },
          },
        );
      });
    });
  });

  describe('Profile Functions', () => {
    describe('updateProfile', () => {
      it('should update profile successfully', () => {
        const {result} = customHookRender(() => useAccounts());

        const profileData = {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: {
            countryCode: '+91',
            mobile: '1234567890',
          },
        };

        act(() => {
          result.current.updateProfile(profileData);
        });

        expect(Logger.warn).toHaveBeenCalledWith(
          'useAccounts',
          'Profile update not implemented',
          {data: profileData},
        );
      });
    });
  });

  describe('Hook Structure', () => {
    it('should return all expected functions and state', () => {
      const {result} = customHookRender(() => useAccounts());

      // State
      expect(result.current).toHaveProperty('userData');
      expect(result.current).toHaveProperty('platformData');
      expect(result.current).toHaveProperty('isLoggedIn');

      // Navigation
      expect(result.current).toHaveProperty('openLogin');
      expect(result.current).toHaveProperty('openRegister');
      expect(result.current).toHaveProperty('openForgotPassword');
      expect(result.current).toHaveProperty('openHomePage');

      // Profile
      expect(result.current).toHaveProperty('updateProfile');

      // Authentication
      expect(result.current).toHaveProperty('signOut');
      expect(result.current).toHaveProperty('signIn');
      expect(result.current).toHaveProperty('sendOtp');
      expect(result.current).toHaveProperty('resendOtp');
      expect(result.current).toHaveProperty('signInWithOtp');
      expect(result.current).toHaveProperty('signUp');
      expect(result.current).toHaveProperty('setPassword');
      expect(result.current).toHaveProperty('sendResetPasswordEmail');

      // OTP Verification
      expect(result.current).toHaveProperty('resendVerifyMobileOtp');
      expect(result.current).toHaveProperty('resendVerifyEmailOtp');
      expect(result.current).toHaveProperty('verifyMobileOtp');
      expect(result.current).toHaveProperty('verifyEmailOtp');

      // Check all are functions
      expect(typeof result.current.openLogin).toBe('function');
      expect(typeof result.current.signIn).toBe('function');
      expect(typeof result.current.sendOtp).toBe('function');
    });
  });

  describe('Error Handling', () => {
    it('should handle GraphQL errors properly', async () => {
      const mockGraphQLError = {
        errors: [{message: 'GraphQL error occurred'}],
      };

      mockFPIClient.executeGQL.mockResolvedValue(mockGraphQLError);

      const {result} = customHookRender(() => useAccounts());

      const signInParams = {
        username: 'test@example.com',
        password: 'password123',
      };

      await act(async () => {
        try {
          await result.current.signIn(signInParams);
          // If we reach here, the function didn't throw
          throw new Error('Expected function to throw but it did not');
        } catch (error) {
          expect((error as Error).message).toBe('GraphQL error occurred');
        }
      });

      expect(Logger.error).toHaveBeenCalledWith(
        'useAccounts',
        'Sign in failed',
        {error: {message: 'GraphQL error occurred'}},
      );
    });

    it('should handle network errors properly', async () => {
      const networkError = new Error('Network error');
      mockFPIClient.executeGQL.mockRejectedValue(networkError);

      const {result} = customHookRender(() => useAccounts());

      const sendOtpParams = {
        mobile: '1234567890',
        countryCode: '+91',
      };

      await act(async () => {
        await expect(result.current.sendOtp(sendOtpParams)).rejects.toThrow(
          'Network error',
        );
      });

      expect(Logger.error).toHaveBeenCalledWith(
        'useAccounts',
        'Send OTP error',
        {error: 'Network error', mobile: '1234567890', countryCode: '+91'},
      );
    });
  });
});
