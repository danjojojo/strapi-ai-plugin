import { useFetchClient } from '@strapi/strapi/admin';
import { useRouting } from '../hooks/useRouting';
import type { QueryParams } from '../types/fetch.types';
import type { MessagesResponse } from '../types/service.types';
import { bindToPluginPath } from '../utils/routing';

export function messagesService() {
  const { chatUid } = useRouting();
  const { get, post } = useFetchClient();

  return {
    async fetchMessages(query: QueryParams = {}): Promise<MessagesResponse | undefined> {
      const res = await get(bindToPluginPath(`/chats/${chatUid}/messages`), { params: query });
      return res.data as MessagesResponse;
    },
    async sendMessage(content: string) {
      const res = await post(bindToPluginPath(`/chats/${chatUid}/messages`), {
        data: {
          content,
        },
      });
      return res.data;
    },
  };
}
