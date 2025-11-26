import styled from 'styled-components';

export const TwoLayeredButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TwoLayeredButtonBrandName = styled.div`
  align-items: center;
  background-color: var(--base-100);
  display: flex;
  flex: 1;
  justify-content: center;
  padding: 0.75rem 2.5rem;
  width: 100%;
`;

export const TwoLayeredButtonLinkContainer = styled.div`
  align-items: center;
  background-color: var(--base-300);
  display: flex;
  flex: 1;
  justify-content: center;
  padding: 0.75rem 2.5rem;
  width: 100%;
`;

export const TwoLayeredButtonLink = styled.a`
  color: var(--base-100);
  display: inline-block;
  height: 1.2em;
  overflow: hidden;
  position: relative;
  text-decoration: none;
  will-change: transform;
`;

export const TwoLayeredButtonText = styled.span`
  backface-visibility: hidden;
  display: block;
  line-height: 1.2em;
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
    left: 50%;
    position: absolute;
    top: 100%;
  }
`;

