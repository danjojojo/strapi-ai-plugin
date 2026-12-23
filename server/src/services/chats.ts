import type { Core } from '@strapi/strapi';
import { CHAT_API_UID, MESSAGES_API_UID } from '../constants';
import { getUser } from '../helpers/user';
import type { RequestParams } from '../types/fetch.types';
import { LLM } from './llms';

const llm = new LLM('openrouter');

const chats = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getChats({ query }: RequestParams) {
    try {
      const user = getUser(strapi);

      const data = await strapi.documents(CHAT_API_UID).findMany({
        _q: query._q,
        sort: query.sort ?? 'createdAt:DESC',
        start: (query.page - 1) * query.pageSize,
        limit: query.pageSize,
        filters: {
          user: {
            email: {
              $eqi: user.email,
            },
          },
        },
        fields: ['title'],
      });

      const total = await strapi.documents(CHAT_API_UID).count({
        _q: query._q,
        filters: {
          user: {
            email: {
              $eqi: user.email,
            },
          },
        },
      });

      const payloadToReturn = {
        data,
        meta: {
          page: query.page,
          pageSize: query.pageSize,
          pageCount: Math.max(Math.ceil(total / query.pageSize), 1),
          total,
        },
      };
      return payloadToReturn;
    } catch (error) {
      console.error(error);
    }
  },

  async getChat(chatUid: string) {
    try {
      const user = getUser(strapi);

      return await strapi.documents(CHAT_API_UID).findOne({
        documentId: chatUid,
        filters: {
          user: {
            email: {
              $eqi: user.email,
            },
          },
        },
      });
    } catch (error) {
      console.error(error);
    }
  },

  async createChat(content: string) {
    try {
      const user = getUser(strapi);

      // Get the first message from LLM
      const llmTitle = await llm.sendMessage(
        `Generate a short chat title using the context of this message: "${content}" `
      );

      const chat = await strapi.documents(CHAT_API_UID).create({
        data: {
          title: llmTitle,
          user: user.id,
        },
      });

      if (chat) {
        await strapi.documents(MESSAGES_API_UID).create({
          data: {
            content,
            contentCategory: 'any',
            messageFrom: 'user',
            chat: chat.id,
          },
        });

        const llmMessage = await llm.sendMessage(content);

        await strapi.documents(MESSAGES_API_UID).create({
          data: {
            content: llmMessage,
            contentCategory: 'any',
            messageFrom: 'ai',
            chat: chat.id,
          },
        });
      }

      return await this.getChat(chat.documentId);
    } catch (error) {
      console.error(error);
    }
  },

  async deleteChat(chatUid: string) {
    try {
      await strapi.documents(CHAT_API_UID).delete({ documentId: chatUid });
    } catch (error) {
      console.error(error);
    }
  },
});

export default chats;
