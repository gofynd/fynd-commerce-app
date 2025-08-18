export interface PlatformNavigation {
  navigation: {
    items: NavigationItem[];
  };
}

export interface NavigationItem {
  id: string;
  archived: boolean;
  name: string;
  navigation: Navigation[];
  orientation: {
    landscape: boolean;
    portrait: boolean;
  };
  platform: string;
  slug: string;
  version: number;
}

export interface Navigation {
  action: NavigationAction;
  active: boolean;
  display: string;
  image: string;
  sort_order: number;
  sub_navigation?: SubNavigation[];
  tags: string[];
  type: string;
}

export interface NavigationAction {
  page?: NavigationTarget;
  popup?: NavigationTarget;
  type: string;
}

export interface NavigationTarget {
  params: Record<string, any>;
  query: Record<string, any>;
  type: string;
  url: string;
}

export interface SubNavigation {
  acl?: string;
  active: boolean;
  display: string;
  image: string;
  sort_order: number;
  tags: string[];
  type: string;
  action: NavigationAction;
  sub_navigation?: SubNavigation[];
}
