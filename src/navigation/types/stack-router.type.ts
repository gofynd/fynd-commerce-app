import {ROUTES} from '../../app/constants/route-keys';

export type StackParamList = {
  [ROUTES.WEB_VIEW]: {
    initialUrl?: string;
  };
  [ROUTES.SECTION_PAGE]: undefined;
};
