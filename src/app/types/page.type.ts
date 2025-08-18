export interface Page {
  id: string;
  path: string;
  props: any; // Replace with proper type if known
  sections: Section[];
  sections_meta: {
    attributes: any; // Replace with proper type if known
  };
  seo: {
    description: string;
    title: string;
  };
  text: string;
  theme: string;
  type: string;
  value: string;
}

export interface Section {
  label: string;
  name: string;
  id: string;
  custom_css: string;
  source: {
    type: string;
    id: string;
    bundle_name: string;
  };
  assets: {
    js: string[];
    css: string[];
  };
  blocks: any; // Can be a string, object, or array depending on usage
  predicate: Predicate;
  props: any; // Replace with actual type if known
  preset: {
    blocks: PresetBlock[];
  };
}

export interface Predicate {
  zones: string[];
  route: {
    exact_url: string;
    query: Record<string, string>;
    selected: boolean;
  };
  screen: {
    desktop: boolean;
    mobile: boolean;
    tablet: boolean;
  };
  platform: {
    ios: boolean;
    android: boolean;
    web: boolean;
  };
  user: {
    anonymous: boolean;
    authenticated: boolean;
  };
}

export interface PresetBlock {
  type: string;
  name: string;
  props: any; // Replace with actual props type
}
