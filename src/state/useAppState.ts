import { useContext } from 'react';

import { AppStateContext } from './AppStateProvider';

export function useAppState() {
  return useContext(AppStateContext);
}
