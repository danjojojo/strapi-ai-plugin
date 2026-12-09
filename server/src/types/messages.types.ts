import type { Data } from '@strapi/strapi';

export interface Message {
  content: string;
  contentCategory: string;
  messageFrom: 'user' | 'ai';
  chat: Data.ID;
}

export interface SaveMessageParams {
  chatUid: Data.ID;
  content: string
}