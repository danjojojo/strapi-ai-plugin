import { useNotification } from '@strapi/strapi/admin';
import { useEffect, useState } from 'react';
import { useChatContext } from '../provider/ChatProvider';
import { useDraftContext } from '../provider/DraftProvider';
import { messagesService } from '../services/messages.service';
import type { FetchState } from '../types/fetch.types';
import { useRouting } from './useRouting';
import { chatsService } from '../services/chats.service';

export function useMessage() {
  const draft = useDraftContext();
  const { createChat } = chatsService();
  const { sendMessage } = messagesService();
  const { setFirstMessage } = useChatContext();
  const { toggleNotification } = useNotification();
  const { chatUid, navigateTo } = useRouting();

  const [message, setMessage] = useState<string>(draft.get() ?? '');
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

      if (!chatUid) {
        setFirstMessage(message);

        const newChat = await createChat(message);

        navigateTo.chats(newChat);

      } else {
        toggleNotification({
          message: `[existing chat]: ${message}`,
          type: 'info',
        });
      }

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

  useEffect(() => {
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
