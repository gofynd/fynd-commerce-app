import {TextStyle} from 'react-native';

// All possible color keys for the custom theme
export type CustomColorPallete =
  | 'primaryColor'
  | 'secondaryColor'
  | 'accentColor'
  | 'linkColor'
  | 'bgColor'
  | 'pageBackground'
  | 'themeAccent'
  | 'textHeading'
  | 'textBody'
  | 'textLabel'
  | 'textSecondary'
  | 'buttonPrimary'
  | 'buttonSecondary'
  | 'buttonLink'
  | 'saleBadgeBackground'
  | 'saleBadgeText'
  | 'saleDiscountText'
  | 'saleTimer'
  | 'headerBackground'
  | 'headerNav'
  | 'headerIcon'
  | 'footerBackground'
  | 'footerBottomBackground'
  | 'footerHeadingText'
  | 'footerBodyText'
  | 'footerIcon'
  | 'dialogBackground'
  | 'overlay'
  | 'dividerStokes'
  | 'highlightColor'
  | 'successBackground'
  | 'successText'
  | 'errorBackground'
  | 'errorText'
  | 'informationBackground'
  | 'informationText'
  | 'themeAccentD1'
  | 'themeAccentD2'
  | 'themeAccentD3'
  | 'themeAccentD4'
  | 'themeAccentD5'
  | 'themeAccentL1'
  | 'themeAccentL2'
  | 'themeAccentL3'
  | 'themeAccentL4'
  | 'themeAccentL5'
  | 'buttonPrimaryL1'
  | 'buttonPrimaryL3'
  | 'buttonLinkL1'
  | 'buttonLinkL2'
  | 'buttonSecondary'
  | 'buttonLink'
  | 'white'
  | 'dustyGray'
  | 'gray'
  | 'mako'
  | 'mako2'
  | 'black'
  | 'iron'
  | 'lightGray';

export type FontSize = {
  xs: number;
  sm: number;
  base: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  heading: number;
};

export type FontWeight = {
  regular: TextStyle['fontWeight'];
  medium: TextStyle['fontWeight'];
  bold: TextStyle['fontWeight'];
};

export type LineHeight = {
  xs: number;
  sm: number;
  base: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  heading: number;
};

export type LetterSpacing = {
  xs: number;
  sm: number;
  base: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  heading: number;
};

// The shape of the theme object provided by ThemeProvider

export type ColorPalette = Record<CustomColorPallete, string>;
export type Typography = {
  fontFamily: Record<string, string>;
  fontSize: FontSize;
  fontWeight: FontWeight;
  lineHeight: LineHeight;
  letterSpacing: LetterSpacing;
};

export type Spacing = {
  none: number;
  xs: number;
  sm: number;
  md: number;
  base: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
};

export type Radius = {
  button: number;
  badge: number;
  image: number;
};

export type Layout = {
  productImgAspectRatio: number;
};

// The shape of the theme object provided by ThemeProvider
export type CustomTheme = {
  color: ColorPalette;
  typography: Typography;
  spacing: Spacing;
  radius: Radius;
  layout: Layout;
};

export type ThemeProviderMergedGlobalConfig = {
  palette: {
    general_setting?: {
      button?: {
        button_primary?: string;
        button_link?: string;
        button_primary_l1?: string;
        button_primary_l3?: string;
        button_secondary?: string;
        button_link_l1?: string;
        button_link_l2?: string;
      };
      theme?: {
        theme_accent?: string;
        theme_accent_d1?: string;
        theme_accent_d2?: string;
        theme_accent_d3?: string;
        theme_accent_d4?: string;
        theme_accent_d5?: string;
        theme_accent_l1?: string;
        theme_accent_l2?: string;
        theme_accent_l3?: string;
        theme_accent_l4?: string;
        theme_accent_l5?: string;
        page_background?: string;
      };
      page_background?: string;
      header?: {
        header_background?: string;
        header_nav?: string;
        header_icon?: string;
      };
      footer?: {
        footer_background?: string;
        footer_bottom_background?: string;
        footer_heading_text?: string;
        footer_body_text?: string;
        footer_icon?: string;
      };

      sale_discount?: {
        sale_badge_background?: string;
        sale_badge_text?: string;
        sale_discount_text?: string;
        sale_timer?: string;
      };
      text?: {
        text_heading?: string;
        text_body?: string;
        text_label?: string;
        text_secondary?: string;
      };
      shape?: {product_img_aspect_ratio?: number};

      overlay_popup?: {dialog_backgroung?: string; overlay?: string};
    };
    advance_setting?: {
      overlay_popup?: {
        dialog_backgroung?: string;
        overlay?: string;
      };
      user_alerts?: {
        success_background?: string;
        error_background?: string;
        info_background?: string;
        success_text?: string;
        error_text?: string;
        info_text?: string;
      };
      divider_stroke_highlight?: {divider_strokes?: string};
      highlight?: {highlight_color?: string};
    };
  };
  button_border_radius: string;
  badge_border_radius: string;
  image_border_radius: string;
};
