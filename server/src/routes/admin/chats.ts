export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/chats',
      handler: 'chats.getChats',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/chats/:chatUid',
      handler: 'chats.getChat',
      config: {
        policies: [],
      },
    },
    {
      method: 'POST',
      path: '/chats',
      handler: 'chats.createChat',
      config: {
        policies: [],
      },
    },
  ],
};
