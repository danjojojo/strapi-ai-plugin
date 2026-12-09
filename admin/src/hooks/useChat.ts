import { useNotification } from '@strapi/strapi/admin';
import { useEffect, useState } from 'react';
import { chatsService } from '../services/chats.service';
import { messagesService } from '../services/messages.service';
import type { FetchState } from '../types/fetch.types';
import { useRouting } from './useRouting';
import { useDraftContext } from '../provider/DraftProvider';

export function useChat() {
  const draft = useDraftContext();
  const { chatUid } = useRouting();
  const { fetchChat } = chatsService();
  const { fetchMessages, sendMessage } = messagesService();
  const { toggleNotification } = useNotification();

  const [message, setMessage] = useState<string>(draft.get() ?? "");
  const [sendMessageState, setSendMessageState] = useState<FetchState>({
    loading: false,
    error: undefined,
  });

  const allowedToSend = message.trim().length > 0;

  function resetMessage() {
    setMessage('');
    draft.clear();
  }

  async function stopMessage() {
    setSendMessageState({
      loading: false,
      error: undefined,
    });

    toggleNotification({
      message: 'You stopped the message request.',
      type: 'info',
    });
  }

  async function submitMessage() {
    if (!message) return;

    try {
      setSendMessageState({
        loading: true,
        error: undefined,
      });

      toggleNotification({
        message: `${chatUid ? '[existing chat]:' : '[first chat]:'}  ${message}`,
        type: 'info',
      });

      resetMessage();

      // await sendMessage(message);
    } catch (error) {
      setSendMessageState((prev) => ({
        ...prev,
        error: {
          message: (error as Error)?.message ?? 'Sending error failed. Please try again',
        },
      }));
    } finally {
      setSendMessageState((prev) => ({
        ...prev,
        loading: false,
      }));
    }
  }

  async function getChat() {
    if (!chatUid) return;

    await fetchChat();
    await fetchMessages();
  }

  useEffect(() => {
    getChat();
    setMessage(draft.get());
  }, [chatUid]);

  return {
    message,
    allowedToSend,
    sendMessageState,
    setMessage,
    submitMessage,
    stopMessage,
  };
}
