import ApplicationStore from 'fdk-store/lib/store';
import {createStore} from '@gofynd/fdk-store-gql/lib/store/store';
export interface ApplicationContextResult {
  fpi: ApplicationStore | null;
  store: ReturnType<typeof createStore> | null;
  isLoading: boolean;
  error: string | null;
}

export interface ApplicationContextProps {
  applicationID: string;
  applicationToken: string;
  domain: string;
}

export type RootState = ReturnType<ReturnType<typeof createStore>['getState']>;
