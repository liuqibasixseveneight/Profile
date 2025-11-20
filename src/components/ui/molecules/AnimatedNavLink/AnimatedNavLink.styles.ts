import { NavLink } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

import type { AnimatedNavLinkVariant } from './types';

type AnimatedLinkWrapperProps = {
  $variant?: AnimatedNavLinkVariant;
};

const slideInFromLeft = keyframes`
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
`;

const slideOutToRight = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
`;

export const AnimatedLinkText = styled.span`
  backface-visibility: hidden;
  display: block;
  line-height: 1.2em;
  position: relative;
  text-rendering: optimizeLegibility;
  transform: translate3d(0, 0, 0);
  transition: none;
  white-space: nowrap;
  will-change: transform;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;

  &:first-child {
    position: relative;
  }

  &:nth-child(2) {
    position: absolute;
    left: 50%;
    top: 100%;
  }
`;

export const Underline = styled.span`
  background-color: var(--highlight);
  bottom: 0;
  height: 2px;
  left: 0.5rem;
  pointer-events: none;
  position: absolute;
  transform: translateX(-100%);
  width: calc(100% - 1rem);
  z-index: 1;
`;

export const AnimatedLinkWrapper = styled(NavLink)<AnimatedLinkWrapperProps>`
  color: var(--base-100);
  display: inline-block;
  height: max-content;
  overflow: hidden;
  padding: 0.2rem 0.5rem;
  position: relative;
  text-decoration: none;
  will-change: transform;

  ${({ $variant }) => {
    if ($variant === 'logo') {
      return `
        background-color: var(--base-300);
        color: var(--base-100);
      `;
    }
    return '';
  }}

  &:hover ${Underline} {
    animation: ${slideInFromLeft} 0.4s ease-out forwards;
  }

  &:not(:hover) ${Underline} {
    animation: ${slideOutToRight} 0.4s ease-out forwards;
  }
`;
