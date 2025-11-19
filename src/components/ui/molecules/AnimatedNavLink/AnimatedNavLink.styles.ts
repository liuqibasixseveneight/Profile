import styled from 'styled-components';

export const AnimatedLinkWrapper = styled.a`
  display: inline-block;
  height: 1.2em;
  overflow: hidden;
  position: relative;
  text-decoration: none;
  will-change: transform;
`;

export const AnimatedLinkText = styled.span`
  backface-visibility: hidden;
  display: block;
  line-height: 1.2em;
  text-rendering: optimizeLegibility;
  transform: translate3d(0, 0, 0);
  transition: none;
  white-space: nowrap;
  will-change: transform;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  &:first-child {
    position: relative;
  }

  &:nth-child(2) {
    left: 50%;
    position: absolute;
    top: 100%;
  }
`;

