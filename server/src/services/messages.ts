import { Core } from '@strapi/strapi';
import { MESSAGES_API_UID } from '../constants';
import { getUser } from '../helpers/user';
import type { RequestParams } from '../types/fetch.types';
import type { SaveMessageParams } from '../types/messages.types';
import { LLM } from './llms';

const llm = new LLM('openrouter');

const messages = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getMessages({ query, params }: RequestParams) {
    try {
      const user = getUser(strapi);

      const data = await strapi.documents(MESSAGES_API_UID).findMany({
        _q: query._q,
        sort: query.sort ?? 'createdAt:DESC',
        start: (query.page - 1) * query.pageSize,
        limit: query.pageSize,
        filters: {
          chat: {
            documentId: {
              $eqi: params.chatUid,
            },
            user: {
              email: {
                $eqi: user.email,
              },
            },
          },
        },
        fields: ['content', 'contentCategory', 'messageFrom'],
      });

      const total = await strapi.documents(MESSAGES_API_UID).count({
        _q: query._q,
        filters: {
          chat: {
            documentId: {
              $eqi: params.chatUid,
            },
            user: {
              email: {
                $eqi: user.email,
              },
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

  async sendMessage({ chatUid, content }: SaveMessageParams) {
    try {
      await strapi.documents(MESSAGES_API_UID).create({
        data: {
          content,
          contentCategory: 'any',
          messageFrom: 'user',
          chat: chatUid,
        },
      });

      const llmMessage = await llm.sendMessage(content);

      await strapi.documents(MESSAGES_API_UID).create({
        data: {
          content: llmMessage.content,
          contentCategory: 'any',
          messageFrom: 'ai',
          chat: chatUid,
        },
      });

      return llmMessage;
    } catch (error) {
      console.error(error);
    }
  },
});

export default messages;
