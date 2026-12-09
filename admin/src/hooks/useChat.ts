import { useEffect } from 'react';
import { chatsService } from '../services/chats.service';
import { messagesService } from '../services/messages.service';
import { useRouting } from './useRouting';

export function useChat() {
  const { chatUid } = useRouting();
  const { fetchChat } = chatsService();
  const { fetchMessages } = messagesService();

  async function getChat() {
    if (!chatUid) return;

    await fetchChat();
    await fetchMessages();
  }

  useEffect(() => {
    getChat();
  }, [chatUid]);
}
