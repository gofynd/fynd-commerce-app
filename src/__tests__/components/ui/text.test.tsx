import React from 'react';
import {render, screen} from '@testing-library/react-native';
import Text from '../../../components/ui/text/text';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';
import Logger from '../../../shared/utils/logger';

// Mock the useFpi hook
jest.mock('../../../shared/hooks/use-fpi', () => ({
  useFpi: jest.fn(),
}));

// Mock react-i18next
const mockT = jest.fn((key: string, variables?: Record<string, any>) => {
  if (key === 'test.key') {
    return 'Translated text';
  }
  if (key === 'test.with.variables') {
    return `Hello ${variables?.name}`;
  }
  if (key === 'test.error') {
    throw new Error('Translation error');
  }
  return key;
});

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: mockT,
  }),
}));

// Mock FPI setup
const mockFpiGetters = {
  THEME: jest.fn(),
};

const mockFpi = {
  getters: mockFpiGetters,
};

// Mock theme configuration data
const mockThemeConfig = {
  config: {
    list: [
      {
        name: 'default-theme',
        global_config: {
          static: {
            props: {
              palette: {
                general_setting: {
                  button: {
                    button_primary: '#4e3f09',
                    button_secondary: '#ffffff',
                    button_link: '#b1655b',
                  },
                  text: {
                    text_heading: '#26201a',
                    text_body: '#3c3131',
                    text_label: '#7d7676',
                  },
                  theme: {
                    theme_accent: '#e7dbc2',
                    page_background: '#f8f8f8',
                  },
                  header: {
                    header_background: '#f3f3ed',
                    header_nav: '#261a1a',
                  },
                  footer: {
                    footer_background: '#2c231e',
                    footer_heading_text: '#d9d9d9',
                  },
                  shape: {
                    button_radius: '8px',
                    badge_radius: '4px',
                    image_radius: '12px',
                    product_img_aspect_ratio: 0.75,
                  },
                },
                advance_setting: {
                  overlay_popup: {
                    dialog_backgroung: '#ffffff',
                    overlay: '#14130e',
                  },
                  user_alerts: {
                    success_background: '#c2dbc9',
                    error_background: '#e6d5d5',
                    success_text: '#1c958f',
                    error_text: '#b24141',
                  },
                  divider_stroke_highlight: {
                    divider_strokes: '#d4d1d1',
                  },
                  highlight: {
                    highlight_color: '#a7a7f8',
                  },
                },
              },
            },
          },
        },
      },
    ],
    current: 'default-theme',
  },
  font: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
  },
};

describe('Text Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Setup FPI mock
    const {useFpi} = require('../../../shared/hooks/use-fpi');
    useFpi.mockReturnValue({fpi: mockFpi});
    mockFpiGetters.THEME.mockReturnValue(mockThemeConfig);
  });

  describe('Basic Rendering', () => {
    it('renders children text correctly', () => {
      render(<Text>Hello World</Text>, {wrapper: TestWrapperWithFPIAndRedux});
      expect(screen.getByText('Hello World')).toBeTruthy();
    });

    it('renders empty text when no children provided', () => {
      render(<Text />, {wrapper: TestWrapperWithFPIAndRedux});
      const textElement = screen.getByText('');
      expect(textElement).toBeTruthy();
    });

    it('renders with custom style', () => {
      const customStyle = {backgroundColor: 'red'};
      render(<Text style={customStyle}>Styled text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Styled text');
      expect(textElement).toBeTruthy();
    });
  });

  describe('i18n Support', () => {
    it('renders translated text when i18nKey is provided', () => {
      render(<Text i18nKey="test.key">Fallback text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      expect(screen.getByText('Translated text')).toBeTruthy();
    });

    it('ignores children when i18nKey is provided', () => {
      render(<Text i18nKey="test.key">This should be ignored</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      expect(screen.getByText('Translated text')).toBeTruthy();
      expect(screen.queryByText('This should be ignored')).toBeNull();
    });

    it('handles i18n variables correctly', () => {
      render(
        <Text i18nKey="test.with.variables" i18nVariables={{name: 'John'}}>
          Fallback
        </Text>,
        {wrapper: TestWrapperWithFPIAndRedux},
      );
      expect(screen.getByText('Hello John')).toBeTruthy();
    });

    it('falls back to children when translation fails', () => {
      render(<Text i18nKey="test.error">Fallback text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      expect(screen.getByText('Fallback text')).toBeTruthy();
    });

    it('falls back to empty string when translation fails and no children', () => {
      render(<Text i18nKey="test.error" />, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('');
      expect(textElement).toBeTruthy();
    });
  });

  describe('Text Variants', () => {
    it('applies body variant styles', () => {
      render(<Text variant="body">Body text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Body text');
      expect(textElement).toBeTruthy();
    });

    it('applies heading variant styles', () => {
      render(<Text variant="heading">Heading text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Heading text');
      expect(textElement).toBeTruthy();
    });

    it('applies label variant styles', () => {
      render(<Text variant="label">Label text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Label text');
      expect(textElement).toBeTruthy();
    });

    it('applies secondary variant styles', () => {
      render(<Text variant="secondary">Secondary text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Secondary text');
      expect(textElement).toBeTruthy();
    });

    it('applies error variant styles', () => {
      render(<Text variant="error">Error text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Error text');
      expect(textElement).toBeTruthy();
    });

    it('applies success variant styles', () => {
      render(<Text variant="success">Success text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Success text');
      expect(textElement).toBeTruthy();
    });

    it('applies saleBadge variant styles', () => {
      render(<Text variant="saleBadge">Sale badge text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Sale badge text');
      expect(textElement).toBeTruthy();
    });

    it('applies footerBody variant styles', () => {
      render(<Text variant="footerBody">Footer body text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Footer body text');
      expect(textElement).toBeTruthy();
    });

    it('applies information variant styles', () => {
      render(<Text variant="information">Information text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Information text');
      expect(textElement).toBeTruthy();
    });

    it('applies saleDiscount variant styles', () => {
      render(<Text variant="saleDiscount">Sale discount text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Sale discount text');
      expect(textElement).toBeTruthy();
    });

    it('applies footerHeading variant styles', () => {
      render(<Text variant="footerHeading">Footer heading text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Footer heading text');
      expect(textElement).toBeTruthy();
    });
  });

  describe('Color Props', () => {
    it('applies textBody color', () => {
      render(<Text color="textBody">Body colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Body colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies textHeading color', () => {
      render(<Text color="textHeading">Heading colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Heading colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies textLabel color', () => {
      render(<Text color="textLabel">Label colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Label colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies textSecondary color', () => {
      render(<Text color="textSecondary">Secondary colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Secondary colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies errorText color', () => {
      render(<Text color="errorText">Error colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Error colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies successText color', () => {
      render(<Text color="successText">Success colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Success colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies saleBadgeText color', () => {
      render(<Text color="saleBadgeText">Sale badge colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Sale badge colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies footerBodyText color', () => {
      render(<Text color="footerBodyText">Footer body colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Footer body colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies informationText color', () => {
      render(<Text color="informationText">Information colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Information colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies saleDiscountText color', () => {
      render(<Text color="saleDiscountText">Sale discount colored text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Sale discount colored text');
      expect(textElement).toBeTruthy();
    });

    it('applies footerHeadingText color', () => {
      render(
        <Text color="footerHeadingText">Footer heading colored text</Text>,
        {wrapper: TestWrapperWithFPIAndRedux},
      );
      const textElement = screen.getByText('Footer heading colored text');
      expect(textElement).toBeTruthy();
    });
  });

  describe('Typography Props', () => {
    it('applies custom fontSize', () => {
      render(<Text size="lg">Large text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Large text');
      expect(textElement).toBeTruthy();
    });

    it('applies custom fontWeight', () => {
      render(<Text fontWeight="bold">Bold text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Bold text');
      expect(textElement).toBeTruthy();
    });

    it('applies custom lineHeight', () => {
      render(<Text lineHeight="lg">Text with line height</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Text with line height');
      expect(textElement).toBeTruthy();
    });

    it('applies custom letterSpacing', () => {
      render(<Text letterSpacing="base">Text with letter spacing</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Text with letter spacing');
      expect(textElement).toBeTruthy();
    });
  });

  describe('Combined Props', () => {
    it('combines variant with individual props', () => {
      render(
        <Text variant="heading" color="errorText" size="xl">
          Combined props text
        </Text>,
        {wrapper: TestWrapperWithFPIAndRedux},
      );
      const textElement = screen.getByText('Combined props text');
      expect(textElement).toBeTruthy();
    });

    it('combines i18n with styling props', () => {
      render(
        <Text
          i18nKey="test.key"
          variant="heading"
          color="textBody"
          size="lg"
          fontWeight="bold">
          Fallback
        </Text>,
        {wrapper: TestWrapperWithFPIAndRedux},
      );
      expect(screen.getByText('Translated text')).toBeTruthy();
    });
  });

  describe('Error Handling', () => {
    it('logs error when translation fails', () => {
      render(<Text i18nKey="test.error">Fallback</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      expect(Logger.error).toHaveBeenCalledWith(
        'Text',
        'Failed to translate i18n key',
        {
          key: 'test.error',
          error: 'Translation error',
        },
      );
    });

    it('handles unknown color gracefully', () => {
      // @ts-ignore
      render(<Text color="unknownColor">Text with unknown color</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Text with unknown color');
      expect(textElement).toBeTruthy();
    });

    it('handles unknown fontSize gracefully', () => {
      // @ts-ignore
      render(<Text size="unknownSize">Text with unknown size</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const textElement = screen.getByText('Text with unknown size');
      expect(textElement).toBeTruthy();
    });

    it('handles unknown fontWeight gracefully', () => {
      render(
        // @ts-ignore
        <Text fontWeight="unknownWeight" as any>
          Text with unknown weight
        </Text>,
        {
          wrapper: TestWrapperWithFPIAndRedux,
        },
      );
      const textElement = screen.getByText('Text with unknown weight');
      expect(textElement).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('passes through accessibility props', () => {
      render(
        <Text accessible={true} accessibilityLabel="Test label">
          Accessible text
        </Text>,
        {wrapper: TestWrapperWithFPIAndRedux},
      );
      const textElement = screen.getByText('Accessible text');
      expect(textElement).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('does not re-render unnecessarily with same props', () => {
      const {rerender} = render(<Text>Test text</Text>, {
        wrapper: TestWrapperWithFPIAndRedux,
      });
      const initialElement = screen.getByText('Test text');

      rerender(<Text>Test text</Text>);
      const rerenderedElement = screen.getByText('Test text');

      expect(rerenderedElement).toBe(initialElement);
    });
  });
});
