import React from 'react';
import {View, Text} from 'react-native';
import {ThemeContext} from '../../shared/providers/theme-provider';
import {customRender, mockFPIClient, mockThemeConfig} from '../test-utils';
import Logger from '../../shared/utils/logger';

// Create a test component to access context
const TestComponent = () => {
  const theme = React.useContext(ThemeContext);
  return (
    <View testID="theme-context">
      <Text testID="primary-color">{theme.color.primaryColor}</Text>
      <Text testID="text-heading">{theme.color.textHeading}</Text>
      <Text testID="button-radius">{theme.radius.button}</Text>
    </View>
  );
};

describe('ThemeProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderThemeProvider = (config?: any) => {
    // Import useSelector from the mocked module
    const {useSelector} = require('react-redux');

    // Mock useSelector to return our theme config
    useSelector.mockImplementation((selector: any) => {
      if (selector === mockFPIClient.getters.THEME) {
        return config || mockThemeConfig;
      }
      return undefined;
    });

    return customRender(<TestComponent />, {
      fpiProvider: true,
      reduxProvider: true,
      // themeConfig is not a valid option for customRender, so remove it
    });
  };

  describe('Theme Context Value', () => {
    it('should provide default theme when no config is available', () => {
      const {getByTestId} = renderThemeProvider({});

      expect(getByTestId('theme-context')).toBeTruthy();
      expect(Logger.info).toHaveBeenCalledWith(
        'Extracting global configuration from theme config',
        expect.objectContaining({
          hasConfig: false,
          configListLength: 0,
          currentConfig: undefined,
        }),
      );
    });

    it('should map theme configuration correctly', async () => {
      const {getByText, getByTestId} = renderThemeProvider();

      expect(getByText('#4e3f09')).toBeTruthy();
      expect(getByText('#26201a')).toBeTruthy();
      // Button radius should be a valid number after scaling
      const buttonRadius = getByTestId('button-radius');
      expect(typeof Number(buttonRadius.props.children)).toBe('number');
      expect(Number.isNaN(Number(buttonRadius.props.children))).toBe(false);
      expect(Logger.info).toHaveBeenCalledWith(
        'Creating theme mapping',
        expect.objectContaining({
          hasColors: true,
          hasFonts: true,
        }),
      );
    });

    it('should use fallback values when theme properties are missing', () => {
      const incompleteThemeConfig = {
        config: {
          list: [
            {
              name: 'incomplete-theme',
              global_config: {
                static: {
                  props: {
                    palette: {
                      general_setting: {
                        // Missing most properties
                        button: {
                          button_primary: '#123456',
                        },
                      },
                    },
                  },
                },
              },
            },
          ],
          current: 'incomplete-theme',
        },
        font: {},
      };

      const {getByText} = renderThemeProvider(incompleteThemeConfig);

      // Should use fallback values
      expect(getByText('#123456')).toBeTruthy();
      expect(getByText('#26201a')).toBeTruthy(); // fallback
    });
  });

  describe('Theme Mapping', () => {
    it('should map all color properties correctly', () => {
      renderThemeProvider();

      // Test that the theme object has the expected structure
      expect(Logger.info).toHaveBeenCalledWith(
        'Theme mapping completed successfully',
        expect.objectContaining({
          colorKeysCount: expect.any(Number),
          hasTypography: true,
          hasSpacing: true,
          hasRadius: true,
          hasLayout: true,
        }),
      );
    });

    it('should handle missing global config gracefully', () => {
      const themeConfigWithoutGlobalConfig = {
        config: {
          list: [
            {
              name: 'different-theme', // Different name so gSettings won't be found
              global_config: {
                static: {
                  props: {
                    palette: {},
                  },
                },
              },
            },
          ],
          current: 'no-config-theme', // This name doesn't match any in the list
        },
        font: {},
      };

      // Mock the useSelector to return our theme config without global_config

      renderThemeProvider(themeConfigWithoutGlobalConfig);

      expect(Logger.warn).toHaveBeenCalledWith(
        'No global settings found for current config',
        expect.objectContaining({
          currentConfig: 'no-config-theme',
          availableConfigs: ['different-theme'],
        }),
      );
    });
  });

  describe('Performance Optimization', () => {
    it('should memoize theme context value', () => {
      renderThemeProvider();

      expect(Logger.debug).toHaveBeenCalledWith(
        'Memoizing theme context value',
        expect.objectContaining({
          themeKeys: expect.any(Array),
          hasColors: true,
          hasTypography: true,
        }),
      );
    });

    it('should update theme when config changes', () => {
      // Initial render with default config
      renderThemeProvider();

      // Clear previous logs to focus on the change
      jest.clearAllMocks();

      // Change the theme config by updating the mock

      renderThemeProvider({
        ...mockThemeConfig,
        config: {
          ...mockThemeConfig.config,
          current: 'new-theme',
        },
      });

      expect(Logger.debug).toHaveBeenCalledWith(
        'Theme config changed, updating theme',
        expect.objectContaining({
          hasThemeConfig: true,
          configName: 'new-theme',
        }),
      );
    });
  });

  describe('Logging', () => {
    it('should log theme processing steps', () => {
      renderThemeProvider();

      // Verify that all expected log calls were made
      expect(Logger.info).toHaveBeenCalledWith(
        'Extracting global configuration from theme config',
        expect.any(Object),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'Creating theme mapping',
        expect.any(Object),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'Processing theme configuration',
        expect.any(Object),
      );

      expect(Logger.info).toHaveBeenCalledWith(
        'Updating theme state',
        expect.any(Object),
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Global configuration extracted',
        expect.any(Object),
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Processing fonts configuration',
        expect.any(Object),
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Theme object created',
        expect.any(Object),
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Theme state updated',
        expect.any(Object),
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Theme config changed, updating theme',
        expect.any(Object),
      );

      expect(Logger.debug).toHaveBeenCalledWith(
        'Memoizing theme context value',
        expect.any(Object),
      );
    });
  });

  describe('Theme Structure', () => {
    it('should have correct theme object structure', () => {
      let capturedTheme: any;
      const TestThemeCapture = () => {
        capturedTheme = React.useContext(ThemeContext);
        return null;
      };

      customRender(<TestThemeCapture />, {
        fpiProvider: true,
        fpiClient: true,
        reduxProvider: true,
      });

      expect(capturedTheme).toBeDefined();
      expect(capturedTheme).toHaveProperty('color');
      expect(capturedTheme).toHaveProperty('typography');
      expect(capturedTheme).toHaveProperty('spacing');
      expect(capturedTheme).toHaveProperty('radius');
      expect(capturedTheme).toHaveProperty('layout');

      // Check color structure
      expect(capturedTheme?.color).toHaveProperty('primaryColor');
      expect(capturedTheme?.color).toHaveProperty('textHeading');
      expect(capturedTheme?.color).toHaveProperty('bgColor');

      // Check typography structure
      expect(capturedTheme?.typography).toHaveProperty('fontFamily');
      expect(capturedTheme?.typography).toHaveProperty('fontSize');
      expect(capturedTheme?.typography).toHaveProperty('fontWeight');
      expect(capturedTheme?.typography).toHaveProperty('lineHeight');
      expect(capturedTheme?.typography).toHaveProperty('letterSpacing');

      // Check spacing structure
      expect(capturedTheme?.spacing).toHaveProperty('xs');
      expect(capturedTheme?.spacing).toHaveProperty('sm');
      expect(capturedTheme?.spacing).toHaveProperty('md');
      expect(capturedTheme?.spacing).toHaveProperty('base');
      expect(capturedTheme?.spacing).toHaveProperty('lg');
      expect(capturedTheme?.spacing).toHaveProperty('xl');
      expect(capturedTheme?.spacing).toHaveProperty('xxl');
      expect(capturedTheme?.spacing).toHaveProperty('xxxl');

      // Check radius structure
      expect(capturedTheme?.radius).toHaveProperty('button');
      expect(capturedTheme?.radius).toHaveProperty('badge');
      expect(capturedTheme?.radius).toHaveProperty('image');

      // Check layout structure
      expect(capturedTheme?.layout).toHaveProperty('productImgAspectRatio');
    });
  });
});
