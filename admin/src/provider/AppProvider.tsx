import type { ChildrenWrapper } from '../types/ui.types';
import { ChatProvider } from './ChatProvider';
import { ChatsProvider } from './ChatsProvider';
import { DraftProvider } from './DraftProvider';
import { MessageProvider } from './MessageProvider';
import { TextareaProvider } from './TextAreaProvider';

export function AppProvider({ children }: ChildrenWrapper) {
  return (
    <DraftProvider>
      <ChatsProvider>
        <ChatProvider>
          <MessageProvider>
            <TextareaProvider>
              {children}
            </TextareaProvider>
          </MessageProvider>
        </ChatProvider>
      </ChatsProvider>
    </DraftProvider>
  );
}
