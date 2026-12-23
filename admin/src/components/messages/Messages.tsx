import { MessageBox } from './MessageBox';
import { Flex } from '@strapi/design-system';
import styled from 'styled-components';

interface MessagesProps {
  messages: {
    content: string;
    messageFrom: 'user' | 'ai';
  }[];
}

const StyledFlex = styled(Flex)`
  margin: 0 auto;
  padding: 40px 16px 200px 16px;
  min-height: 100vh;
`;

export function Messages(props: MessagesProps) {
  return (
    <StyledFlex direction="column" gap="16px" width="70%">
      {props.messages.map((message, index) => (
        <MessageBox content={message.content} messageFrom={message.messageFrom} key={index} />
      ))}
    </StyledFlex>
  );
}
