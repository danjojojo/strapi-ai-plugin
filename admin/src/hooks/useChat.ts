import { useEffect, useState } from 'react';
import { chatsService } from '../services/chats.service';
import { messagesService } from '../services/messages.service';
import type { Message } from '../types/data.types';
import { useRouting } from './useRouting';

export function useChat() {
  const { chatUid } = useRouting();
  const { fetchChat } = chatsService();
  const { fetchMessages } = messagesService();
  const [firstMessage, setFirstMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);

  async function getChat() {
    if (!chatUid) return;

    await fetchChat();
    const messages = await fetchMessages();

    if (messages) {
      setMessages(messages.data);
    }
  }

  useEffect(() => {
    getChat();
  }, [chatUid]);

  return {
    setFirstMessage,
    firstMessage,
    messages,
  };
}
