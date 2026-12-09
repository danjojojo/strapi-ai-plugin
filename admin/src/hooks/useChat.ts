import { useNotification } from '@strapi/strapi/admin';
import { useEffect, useState } from 'react';
import { chatsService } from '../services/chats.service';
import { messagesService } from '../services/messages.service';
import { useRouting } from './useRouting';

export function useChat() {
  const [message, setMessage] = useState<string>('');

  const { chatUid } = useRouting();
  const { fetchChat } = chatsService();
  const { fetchMessages, sendMessage } = messagesService();
  const { toggleNotification } = useNotification();

  const allowedToSend = message.trim().length > 0;

  function resetMessage() {
    setMessage('');
  }

  async function submitMessage() {
    if (!message) return;

    toggleNotification({
      message: `${chatUid ? '[existing chat]:' : '[first chat]:'}  ${message}`,
      type: 'info',
    });

    resetMessage();

    await sendMessage(message);
  }

  async function getChat() {
    if (!chatUid) return;

    await fetchChat();
    await fetchMessages();
  }

  useEffect(() => {
    getChat();
  }, [chatUid]);

  return {
    message,
    allowedToSend,
    setMessage,
    submitMessage,
  };
}
