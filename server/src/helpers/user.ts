import type { Core } from '@strapi/strapi';
import type { AdminUser } from '@strapi/admin/dist/shared/contracts/shared';

export function getUser(strapi: Core.Strapi): AdminUser {
  const context = strapi.requestContext.get();
  return context.state.user;
}
