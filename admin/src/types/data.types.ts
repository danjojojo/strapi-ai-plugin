import { type ResponseData } from './fetch.types';

export interface Chat extends ResponseData {
  title: string;
}

export interface Message extends ResponseData {
  content: string;
  contentCategory: 'any';
  messageFrom: 'user' | 'ai';
}
