import { createContext, useContext } from 'react';
import { useMessage } from '../hooks/useMessage';
import type { ChildrenWrapper } from '../types/ui.types';

const MessageContext = createContext<ReturnType<typeof useMessage> | undefined>(undefined);

export function useMessageContext() {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessageContext must be used within MessageProvider!');
  }
  return context;
}

export function MessageProvider({ children }: ChildrenWrapper) {
  const value = useMessage();
  return <MessageContext.Provider value={value}>{children}</MessageContext.Provider>;
}
