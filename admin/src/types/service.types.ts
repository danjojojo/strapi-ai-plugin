import type { Chat, Message } from './data.types';
import type { PaginatedResponse } from './fetch.types';

export type ChatsResponse = PaginatedResponse<Chat>;
export type MessagesResponse = PaginatedResponse<Message>;

export interface ChatResponse extends Chat {
  messages: Message[];
}
