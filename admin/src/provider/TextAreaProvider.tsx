import { createContext, useContext } from 'react';
import { useTextarea } from '../hooks/useTextarea';
import type { ChildrenWrapper } from '../types/ui.types';

const TextareaContext = createContext<ReturnType<typeof useTextarea> | undefined>(undefined);

export function useTextareaContext() {
  const context = useContext(TextareaContext);
  if (!context) {
    throw new Error('useTextareaContext must be used within TextareaProvider!');
  }
  return context;
}

export function TextareaProvider({ children }: ChildrenWrapper) {
  const value = useTextarea();
  return <TextareaContext.Provider value={value}>{children}</TextareaContext.Provider>;
}
