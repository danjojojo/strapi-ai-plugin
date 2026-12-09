import { useFetchClient } from '@strapi/strapi/admin';
import { useRouting } from '../hooks/useRouting';
import type { QueryParams } from '../types/fetch.types';
import type { ChatResponse, ChatsResponse } from '../types/service.types';
import { bindToPluginPath } from '../utils/routing';

export function chatsService() {
  const { chatUid } = useRouting();
  const { get } = useFetchClient();

  return {
    async fetchChats(query: QueryParams = {}): Promise<ChatsResponse | undefined> {
      try {
        const res = await get(bindToPluginPath('/chats'), { params: query });
        return res.data as ChatsResponse;
      } catch (error) {
        console.error(error);
      }
    },

    async fetchChat(): Promise<ChatResponse | undefined> {
      try {
        const res = await get(bindToPluginPath(`/chats/${chatUid}`));
        return res.data as ChatResponse;
      } catch (error) {
        console.error(error);
      }
    },
  };
}
