import { Loader } from '@strapi/icons';
import styled, { css, keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const animateSpin = css`
  animation: ${spin} 1s linear infinite;
`;

export const Spinner = styled(Loader)`
  ${animateSpin}
`;
