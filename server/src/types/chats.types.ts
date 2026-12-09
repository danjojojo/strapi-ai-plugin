import type { Message } from './messages.types';

export interface Chat {
  title: string;
}

export interface CreateChatPayload {
  data: {
    chat: Chat;
    message: Message;
  };
}
