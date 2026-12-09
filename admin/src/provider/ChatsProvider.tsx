import { createContext, useContext } from 'react';
import { useChats } from '../hooks/useChats';
import type { ChildrenWrapper } from '../types/ui.types';

const ChatsContext = createContext<ReturnType<typeof useChats> | undefined>(undefined);

export function useChatsContext() {
  const context = useContext(ChatsContext);
  if (!context) {
    throw new Error('useChatsContext must be used within ChatsProvider');
  }
  return context;
}

export function ChatsProvider({ children }: ChildrenWrapper) {
  const value = useChats();
  return <ChatsContext.Provider value={value}>{children}</ChatsContext.Provider>;
}
