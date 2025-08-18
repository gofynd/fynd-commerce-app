import {PlatformConfig} from './flatform-config.type';
import {NavigationItem} from './platform-navigation.type';

export interface ApplicationConfiguration {
  platformConfig: PlatformConfig | null;
  applicationConfiguration: ApplicationConfigurationType | null;
  applicationContent: ApplicationContent | null;
}

export interface ApplicationConfigurationType {
  app_currencies: {
    default_currency: {
      code: string;
    };
  };

  integration_tokens: IntegrationToken[];

  contact_info: ContactInfo;

  app_details: AppDetails;

  features: Features;
}

export interface IntegrationToken {
  id: string;
  application: string;
  created_at: string;
  updated_at: string;
  tokens: {
    fynd_rewards?: {
      credentials: {
        public_key: string;
      };
    };
    google_map?: {
      credentials: {
        api_key: string;
      };
    };
  };
}

export interface ContactInfo {
  id: string;
  application: string;
  address: {
    address_line: string;
    city: string;
    country: string;
    loc: {
      coordinates: number[];
      type: string;
    };
    phone: {
      code: string;
      number: string;
    };
    pincode: string;
  };
  business_highlights: BusinessHighlight[];
  support: {
    email: {
      key: string;
      value: string;
    };
    phone: {
      code: string;
      key: string;
      number: string;
    };
    timing: string;
  };
  social_links: SocialLinks;
  links: {
    link: string;
    title: string;
  }[];
  copyright_text: string;
  created_at: string;
  updated_at: string;
  version: number;
}

export interface BusinessHighlight {
  id: string;
  icon: string;
  sub_title: string;
  title: string;
}

export interface SocialLinks {
  [key: string]: {
    icon: string;
    link: string;
    title: string;
  };
}
export interface AppDetails {
  id: string;
  name: string;
  app_type: string;
  description: string;
  banner: Image;
  favicon: Image;
  logo: Image;
  mobile_logo: Image;
  domains: Domain[];
  auth: {
    enabled: boolean;
  };
  cache_ttl: number;
  channel_type: string;
  company_id: string;
  cors: {
    domains: string[];
  };
  is_active: boolean;
  is_internal: boolean;
  token: string;
  website: {
    basepath: string;
    enabled: boolean;
  };
}

export interface Image {
  secure_url: string;
}

export interface Domain {
  id: string;
  is_predefined: boolean;
  is_primary: boolean;
  is_shortlink: boolean;
  name: string;
  verified: boolean;
}

export interface Features {
  id: string;
  app: string;
  buybox: {
    show_name: boolean;
    enable_selection: boolean;
    is_seller_buybox_enabled: boolean;
  };
  common: {
    listing_price: {
      sort: boolean;
      value: string;
    };
    international_shipping: {
      enabled: boolean;
    };
  };
  landing_page: {
    continue_as_guest: boolean;
    launch_page: {
      page_type: string;
      params: Record<string, any>;
      query: Record<string, any>;
    };
    login_btn_text: string;
    show_domain_textbox: boolean;
    show_register_btn: boolean;
  };
  product_detail: {
    request_product: boolean;
    seller_selection: boolean;
    similar: boolean;
    update_product_meta: boolean;
  };
  cart: {
    google_map: boolean;
    gst_input: boolean;
    placing_for_customer: boolean;
    revenue_engine_coupon: boolean;
    staff_selection: boolean;
  };
}
export interface ApplicationContent {
  seo_configuration: SEOConfiguration;
  legal_information: LegalInformation;
  support_information: SupportInformation;
  tags: ContentTag[];
  navigations: {
    items: NavigationItem[];
  };
}
export interface SEOConfiguration {
  id: string;
  cannonical_enabled: boolean;
  robots_txt: string;
  sitemap_enabled: boolean;
  additonal_sitemap: string;
  custom_meta_tags: {
    content: string;
    name: string;
  }[];
  details: {
    description: string;
    image_url: string;
    title: string;
  };
}
export interface LegalInformation {
  id: string;
  application: string;
  policy: string;
  returns: string;
  shipping: string;
  tnc: string;
}
export interface SupportInformation {
  id: string;
  application: string;
  created: string;
  created_at: string;
  updated_at: string;
  contact: {
    email: {
      active: boolean;
      email: {
        key: string;
        value: string;
      };
    };
    phone: {
      active: boolean;
      phone: {
        code: string;
        key: string;
        number: string;
        phone_type: string;
      };
    };
  };
}
export interface ContentTag {
  id: string;
  attributes: any;
  content: string;
  name: string;
  pages: string[];
  position: string;
  sub_type: string;
  type: string;
  url: string;
  compatible_engines: string[];
}
