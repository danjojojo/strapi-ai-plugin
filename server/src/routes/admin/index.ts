import chats from './chats';
import messages from './messages';

export default () => ({
  type: 'admin',
  routes: [...chats.routes, ...messages.routes],
});
