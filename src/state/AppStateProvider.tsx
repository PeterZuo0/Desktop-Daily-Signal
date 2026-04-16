import { createContext, type PropsWithChildren } from 'react';

interface AppStateValue {
  savedTodayCount: number;
}

export const AppStateContext = createContext<AppStateValue>({
  savedTodayCount: 0,
});

export function AppStateProvider({ children }: PropsWithChildren) {
  return (
    <AppStateContext.Provider value={{ savedTodayCount: 0 }}>
      {children}
    </AppStateContext.Provider>
  );
}
