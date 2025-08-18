import ApplicationStore from 'fdk-store/lib/store';
import {ReactNode} from 'react';

export interface FpiProviderProps {
  fpiClient: ApplicationStore | null;
  children: ReactNode;
}

export interface FpiContextType {
  fpi: ApplicationStore | null;
}
