export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/chats/:chatUid/messages',
      handler: 'messages.getMessages',
      config: {
        policies: [],
      },
    },
    {
      method: 'POST',
      path: '/chats/:chatUid/messages',
      handler: 'messages.sendMessage',
      config: {
        policies: [],
      },
    },
  ],
};
