import { createContext, useContext } from 'react';

const PagerGestureContext = createContext<(enabled: boolean) => void>(() => {});

export const PagerGestureProvider = PagerGestureContext.Provider;
export function usePagerGestureLock() {
  return useContext(PagerGestureContext);
}
