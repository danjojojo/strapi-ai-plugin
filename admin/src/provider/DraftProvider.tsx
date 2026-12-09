import { createContext, useContext } from 'react';
import { useDraft } from '../hooks/useDraft';
import type { ChildrenWrapper } from '../types/ui.types';

const DraftContext = createContext<ReturnType<typeof useDraft> | undefined>(undefined);

export function useDraftContext() {
  const context = useContext(DraftContext);
  if (!context) {
    throw new Error('useDraftContext must be used within DraftProvider!');
  }
  return context;
}

export function DraftProvider({ children }: ChildrenWrapper) {
  const value = useDraft();
  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>;
}
