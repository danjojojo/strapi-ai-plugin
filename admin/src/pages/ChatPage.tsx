import { ChatInput } from '../components/chat/ChatInput';
import { ChatLayout } from '../components/chat/ChatLayout';

export function ChatPage() {
  return (
    <ChatLayout>
      <ChatInput align="bottom" />
    </ChatLayout>
  );
}
