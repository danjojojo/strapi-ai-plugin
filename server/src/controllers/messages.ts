import type { Core } from '@strapi/strapi';
import type { Context } from 'koa';

const messages = ({ strapi }: { strapi: Core.Strapi }) => ({
  async sendMessage(ctx: Context) {
    const { chatUid } = ctx.params;
    const { data } = ctx.request.body;

    ctx.body = await strapi.plugin('strapi-ai-plugin').service('messages').sendMessage({
      chatUid,
      content: data.content,
    });
  },

  async getMessages(ctx: Context) {
    const { chatUid } = ctx.params;
    const { _q, sort, page, pageSize } = ctx.request.query;
    const safePage = Math.max(Number(page) || 1, 1);
    const safePageSize = Math.min(Number(pageSize) || 10, 100);

    ctx.body = await strapi
      .plugin('strapi-ai-plugin')
      .service('messages')
      .getMessages({
        query: {
          _q,
          sort,
          page: safePage,
          pageSize: safePageSize,
        },
        params: {
          chatUid,
        },
      });
  },
});

export default messages;
