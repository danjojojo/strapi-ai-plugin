import { useChatContext } from '../provider/ChatProvider';
import { ChatInput } from '../components/chat/ChatInput';
import { ChatLayout } from '../components/chat/ChatLayout';
import { Messages } from '../components/messages/Messages';

export function ChatPage() {
  const { messages } = useChatContext();
  
  return (
    <ChatLayout>
      <Messages messages={messages} />
      <ChatInput align="bottom" />
    </ChatLayout>
  );
}
