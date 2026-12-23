import type { MouseEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { appendToChatsPath, stripPath } from '../utils/routing';
import type { Chat } from '../types/data.types';

export function useRouting() {
  const params = useParams();
  const navigate = useNavigate();

  const path = params['*']?.split('/');
  const chatUid = path?.[1];

  const overrideNavigate = (url: string, e?: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (e) e.preventDefault();
    navigate(stripPath(url));
  };

  const navigateTo = {
    chats: (chat: Chat | undefined) => {
      if (!chat) return;
      overrideNavigate(appendToChatsPath(chat));
    },
  };

  return {
    chatUid,
    overrideNavigate,
    navigateTo,
  };
}
