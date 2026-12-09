import { createContext, useContext } from 'react';
import { useChat } from '../hooks/useChat';
import type { ChildrenWrapper } from '../types/ui.types';

const ChatContext = createContext<ReturnType<typeof useChat> | undefined>(undefined);

export function useChatContext() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider');
  }
  return context;
}

export function ChatProvider({ children }: ChildrenWrapper) {
  const value = useChat();
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
