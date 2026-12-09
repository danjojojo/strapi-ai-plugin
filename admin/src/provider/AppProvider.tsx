import type { ChildrenWrapper } from '../types/ui.types';
import { ChatProvider } from './ChatProvider';
import { ChatsProvider } from './ChatsProvider';
import { DraftProvider } from './DraftProvider';
import { TextareaProvider } from './TextAreaProvider';

export function AppProvider({ children }: ChildrenWrapper) {
  return (
    <DraftProvider>
      <ChatsProvider>
        <ChatProvider>
          <TextareaProvider>{children}</TextareaProvider>
        </ChatProvider>
      </ChatsProvider>
    </DraftProvider>
  );
}
