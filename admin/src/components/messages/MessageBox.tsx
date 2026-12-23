import { Box } from '@strapi/design-system';
import { renderTextSafely } from '../../utils/string';
import styled from 'styled-components';

interface MessageBoxProps {
  content: string;
  messageFrom: 'user' | 'ai';
}

const StyledBox = styled(Box)<{ messageFrom: 'user' | 'ai' }>`
  max-width: 95%;
  border-radius: 4px;
  background-color: ${({ theme, messageFrom }) => (messageFrom === 'user' ? theme.colors.neutral150 : undefined)};
  padding: ${({ messageFrom }) => (messageFrom === 'user' ? '16px' : '0px')} 16px;
  margin-left: ${({ messageFrom }) => (messageFrom === 'user' ? 'auto' : undefined)};
  margin-right: ${({ messageFrom }) => (messageFrom === 'ai' ? 'auto' : undefined)};
`;

const StyledDiv = styled.div`
  font-size: 14px;
  line-height: 1.6;

  h2,
  h3 {
    margin: 1em 0 0.5em;
  }

  p {
    margin: 0 0 0.75em;
  }

  ul,
  ol {
    margin: 0 0 0.75em;
    padding-left: 1.5em;
  }

  ul {
    list-style: disc;
  }

  ol {
    list-style: decimal;
  }

  > :first-child {
    margin-top: 0;
  }

  > :last-child {
    margin-bottom: 0;
  }
`;

export function MessageBox(props: MessageBoxProps) {
  const message = renderTextSafely({ value: props.content });
  if (!message) return null;

  return (
    <StyledBox messageFrom={props.messageFrom}>
      <StyledDiv dangerouslySetInnerHTML={{ __html: message }} />
    </StyledBox>
  );
}
