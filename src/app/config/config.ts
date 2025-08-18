import {ROUTES} from '../constants/route-keys';
type Keys = keyof typeof ROUTES;
type Route_Type = (typeof ROUTES)[Keys];
const pageType = {
  CUSTOM_PAGE: 'custom_page',
  SECTION_PAGE: 'section_page',
};
export const NATIVE_ROUTE_MAPPING: {
  [key in string]: {
    name: Route_Type;
    clearStack: boolean;
    navigationPath: string[];
    pageType: (typeof pageType)[keyof typeof pageType];
  };
} = {
  'auth/login': {
    name: ROUTES.LOGIN,
    clearStack: true,
    navigationPath: [ROUTES.LOGIN],
    pageType: pageType.CUSTOM_PAGE,
  },
  'sections/test': {
    name: ROUTES.SECTION_PAGE,
    clearStack: false,
    navigationPath: [ROUTES.SECTION_PAGE],
    pageType: pageType.SECTION_PAGE,
  },
};

export const HEADER_CONFIG = {
  showHeader: false,
};

export const FOOTER_CONFIG = {
  showFooter: false,
};
