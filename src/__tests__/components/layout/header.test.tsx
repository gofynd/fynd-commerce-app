import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react-native';
import {View} from 'react-native';
import Header from '../../../components/layout/header/header';
import {useHeader} from '../../../components/layout/header/hooks/use-header';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';

// Mock the useHeader hook
jest.mock('../../../components/layout/header/hooks/use-header');

const mockUseHeader = useHeader as jest.MockedFunction<typeof useHeader>;

describe('Header Component', () => {
  const defaultProps = {
    style: {},
    leftIcon: undefined,
    leftIconContainerStyle: {},
    onLeftIconClick: jest.fn(),
    onMenuPress: jest.fn(),
  };

  const mockHookReturn = {
    theme: {
      color: {
        textBody: '#000000',
        errorBackground: '#FF0000',
      },
    },
    styles: {
      headerContainer: {backgroundColor: '#f3f3ed'},
      iconContainer: {padding: 8},
      icon: {width: 24, height: 24},
      leftWrapperContainer: {flex: 1},
      rightWrapperContainer: {flex: 1},
      centerWrapper: {flex: 2, alignItems: 'center'},
      imageContainer: {width: 100, height: 40},
    },
    logo: 'https://example.com/logo.png',
    navigationMode: 'menu' as const,
    showMenu: true,
    showBack: false,
    onBackClick: jest.fn(),
    headerContainerStyles: [{backgroundColor: '#f3f3ed'}],
    webviewNavigation: false,
  } as any; // Use type assertion to bypass strict typing in tests

  beforeEach(() => {
    mockUseHeader.mockReturnValue(mockHookReturn);
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders header component correctly', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('header-component')).toBeTruthy();
      expect(screen.getByTestId('leftIcon-test')).toBeTruthy();
      expect(screen.getByTestId('rightIcon-test')).toBeTruthy();
    });

    it('passes props to useHeader hook', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(mockUseHeader).toHaveBeenCalledWith(defaultProps);
    });

    it('applies header container styles correctly', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const headerContainer = screen.getByTestId('header-component');
      expect(headerContainer.props.style).toEqual(
        mockHookReturn.headerContainerStyles,
      );
    });
  });

  describe('Menu Navigation Mode', () => {
    it('renders menu button when showMenu is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('menu-button')).toBeTruthy();
    });

    it('calls onMenuPress when menu button is pressed', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const menuButton = screen.getByTestId('menu-button');
      fireEvent.press(menuButton);

      expect(defaultProps.onMenuPress).toHaveBeenCalledTimes(1);
    });

    it('applies correct styles to menu button', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const menuButton = screen.getByTestId('menu-button');
      // Check that the style object contains the expected styles
      expect(menuButton.props.style).toEqual(
        expect.objectContaining(mockHookReturn.styles.iconContainer),
      );
    });
  });

  describe('Back Navigation Mode', () => {
    beforeEach(() => {
      mockUseHeader.mockReturnValue({
        ...mockHookReturn,
        navigationMode: 'back',
        showMenu: false,
        showBack: true,
      } as any);
    });

    it('renders back button when showBack is true', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('back-button')).toBeTruthy();
    });

    it('calls onBackClick when back button is pressed', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const backButton = screen.getByTestId('back-button');
      fireEvent.press(backButton);

      expect(mockHookReturn.onBackClick).toHaveBeenCalledTimes(1);
    });

    it('applies correct styles to back button', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const backButton = screen.getByTestId('back-button');
      expect(backButton.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining(mockHookReturn.styles.iconContainer),
        ]),
      );
    });
  });

  describe('Custom Left Icon', () => {
    it('renders custom left icon when provided', () => {
      const customLeftIcon = <View testID="custom-left-icon">Custom Icon</View>;

      // Mock the hook to return showMenu and showBack as false when custom icon is provided
      mockUseHeader.mockReturnValue({
        ...mockHookReturn,
        showMenu: false,
        showBack: false,
      } as any);

      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} leftIcon={customLeftIcon} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('custom-left-icon')).toBeTruthy();
    });

    it('does not render menu or back button when custom left icon is provided', () => {
      const customLeftIcon = <View testID="custom-left-icon">Custom Icon</View>;

      mockUseHeader.mockReturnValue({
        ...mockHookReturn,
        navigationMode: 'custom',
        showMenu: false,
        showBack: false,
      } as any);

      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} leftIcon={customLeftIcon} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.queryByTestId('menu-button')).toBeNull();
      expect(screen.queryByTestId('back-button')).toBeNull();
      expect(screen.getByTestId('custom-left-icon')).toBeTruthy();
    });
  });

  describe('No Navigation Mode', () => {
    beforeEach(() => {
      mockUseHeader.mockReturnValue({
        ...mockHookReturn,
        navigationMode: 'none',
        showMenu: false,
        showBack: false,
      } as any);
    });

    it('renders no navigation buttons when showMenu and showBack are false', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.queryByTestId('menu-button')).toBeNull();
      expect(screen.queryByTestId('back-button')).toBeNull();
    });

    it('still renders header component when no navigation buttons are shown', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      // The header should still render even when no navigation buttons are shown
      expect(screen.getByTestId('header-component')).toBeTruthy();
    });
  });

  describe('Style Customization', () => {
    it('applies custom style to header container', () => {
      const customStyle = {backgroundColor: 'blue', padding: 10};

      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} style={customStyle} />
        </TestWrapperWithFPIAndRedux>,
      );

      // The useHeader hook should receive the custom style
      expect(mockUseHeader).toHaveBeenCalledWith({
        ...defaultProps,
        style: customStyle,
      });
    });

    it('applies custom left icon container style', () => {
      const customLeftIconStyle = {marginLeft: 20};

      render(
        <TestWrapperWithFPIAndRedux>
          <Header
            {...defaultProps}
            leftIconContainerStyle={customLeftIconStyle}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const menuButton = screen.getByTestId('menu-button');
      // Check that the style object contains the custom style
      expect(menuButton.props.style).toEqual(
        expect.objectContaining(customLeftIconStyle),
      );
    });
  });

  describe('Accessibility', () => {
    it('provides proper test IDs for all interactive elements', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      expect(screen.getByTestId('header-component')).toBeTruthy();
      expect(screen.getByTestId('menu-button')).toBeTruthy();
      expect(screen.getByTestId('leftIcon-test')).toBeTruthy();
      expect(screen.getByTestId('rightIcon-test')).toBeTruthy();
    });

    it('renders menu button with TouchableOpacity', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const menuButton = screen.getByTestId('menu-button');
      expect(menuButton).toBeTruthy();
      // The TouchableOpacity component should be rendered
      expect(menuButton.props.accessible).toBe(true);
    });

    it('maintains accessibility for back button', () => {
      mockUseHeader.mockReturnValue({
        ...mockHookReturn,
        navigationMode: 'back',
        showMenu: false,
        showBack: true,
      } as any);

      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const backButton = screen.getByTestId('back-button');
      expect(backButton).toBeTruthy();
    });
  });

  describe('Error Handling', () => {
    it('handles missing hook return values gracefully', () => {
      mockUseHeader.mockReturnValue({
        ...mockHookReturn,
        logo: '',
        showMenu: false,
        showBack: false,
      } as any);

      expect(() => {
        render(
          <TestWrapperWithFPIAndRedux>
            <Header {...defaultProps} />
          </TestWrapperWithFPIAndRedux>,
        );
      }).not.toThrow();
    });

    it('handles undefined onMenuPress gracefully', () => {
      const propsWithoutMenuPress = {
        ...defaultProps,
        onMenuPress: undefined,
      };

      render(
        <TestWrapperWithFPIAndRedux>
          <Header {...propsWithoutMenuPress} />
        </TestWrapperWithFPIAndRedux>,
      );

      const menuButton = screen.getByTestId('menu-button');
      expect(() => {
        fireEvent.press(menuButton);
      }).not.toThrow();
    });
  });
});
